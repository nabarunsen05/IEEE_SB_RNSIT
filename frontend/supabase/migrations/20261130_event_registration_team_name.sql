BEGIN;

-- Add team_name column to event_registrations if missing.
ALTER TABLE public.event_registrations
  ADD COLUMN IF NOT EXISTS team_name TEXT;

CREATE OR REPLACE FUNCTION public.submit_event_registration(p_event_id TEXT, p_payload JSONB)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_event public.events%ROWTYPE;
  v_leader JSONB;
  v_members JSONB;
  v_member JSONB;
  v_reg_mode TEXT;
  v_department TEXT;
  v_college TEXT;
  v_year TEXT;
  v_team_name TEXT;
  v_is_ieee_member BOOLEAN;
  v_ieee_number TEXT;
  v_team_size INTEGER;
  v_registration_id UUID;
  v_code TEXT;
  v_payment_status TEXT;
  v_payment_portal TEXT;
BEGIN
  SELECT * INTO v_event FROM public.events WHERE id = p_event_id FOR UPDATE;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'Event not found';
  END IF;

  IF NOT COALESCE(v_event.registration_enabled, FALSE) THEN
    RAISE EXCEPTION 'Registration is not open for this event';
  END IF;

  IF v_event.status = 'completed' THEN
    RAISE EXCEPTION 'Registration is closed for this event';
  END IF;

  IF v_event.registration_deadline IS NOT NULL AND NOW() > v_event.registration_deadline THEN
    RAISE EXCEPTION 'The registration deadline has passed';
  END IF;

  v_payment_portal := NULLIF(BTRIM(COALESCE(v_event.payment_portal_url, v_event.payment_url, '')), '');
  IF COALESCE(v_event.payment_required, FALSE) AND v_payment_portal IS NULL THEN
    RAISE EXCEPTION 'Payment portal is not configured for this event';
  END IF;

  IF v_event.registration_capacity IS NOT NULL AND (
    SELECT COUNT(*)
    FROM public.event_registrations r
    WHERE r.event_id = p_event_id
      AND COALESCE(r.registration_status, '') <> 'cancelled'
  ) >= v_event.registration_capacity THEN
    RAISE EXCEPTION 'Registration capacity has been reached';
  END IF;

  v_leader := p_payload->'leader';
  v_members := COALESCE(p_payload->'members', '[]'::JSONB);

  IF v_leader IS NULL OR jsonb_typeof(v_members) <> 'array' THEN
    RAISE EXCEPTION 'Invalid registration payload';
  END IF;

  v_reg_mode := COALESCE(
    NULLIF(BTRIM(v_event.registration_type), ''),
    NULLIF(BTRIM(v_event.registration_mode), ''),
    'individual'
  );

  v_department := COALESCE(
    NULLIF(BTRIM(p_payload->>'department'), ''),
    NULLIF(BTRIM(p_payload->'group'->>'department'), ''),
    NULLIF(BTRIM(v_leader->>'department'), '')
  );
  v_college := COALESCE(
    NULLIF(BTRIM(p_payload->>'college'), ''),
    NULLIF(BTRIM(p_payload->'group'->>'college'), ''),
    NULLIF(BTRIM(v_leader->>'college'), '')
  );
  v_year := COALESCE(
    NULLIF(BTRIM(p_payload->>'year'), ''),
    NULLIF(BTRIM(p_payload->'group'->>'year'), ''),
    NULLIF(BTRIM(v_leader->>'year'), '')
  );
  v_team_name := NULLIF(
    BTRIM(COALESCE(p_payload->>'team_name', p_payload->>'teamName', v_leader->>'team_name', '')),
    ''
  );

  IF v_reg_mode = 'team' AND v_team_name IS NULL THEN
    RAISE EXCEPTION 'Please enter a team name';
  END IF;

  v_team_size := 1 + jsonb_array_length(v_members);
  IF v_reg_mode = 'individual' AND v_team_size <> 1 THEN
    RAISE EXCEPTION 'This event accepts individual registrations only';
  END IF;

  IF v_team_size < COALESCE(v_event.min_team_size, 1) OR v_team_size > COALESCE(v_event.max_team_size, 1) THEN
    RAISE EXCEPTION 'Team size must be between % and %',
      COALESCE(v_event.min_team_size, 1),
      COALESCE(v_event.max_team_size, 1);
  END IF;

  IF v_department IS NULL OR v_college IS NULL OR v_year IS NULL THEN
    RAISE EXCEPTION 'Please complete department, college and year';
  END IF;

  IF NULLIF(BTRIM(v_leader->>'full_name'), '') IS NULL
     OR NULLIF(BTRIM(v_leader->>'usn'), '') IS NULL
     OR NULLIF(BTRIM(v_leader->>'phone'), '') IS NULL
     OR NULLIF(BTRIM(v_leader->>'email'), '') IS NULL THEN
    RAISE EXCEPTION 'Please complete all required team leader details';
  END IF;

  v_is_ieee_member := COALESCE((v_leader->>'is_ieee_member')::BOOLEAN, FALSE);
  v_ieee_number := CASE
    WHEN v_is_ieee_member THEN NULLIF(BTRIM(v_leader->>'ieee_membership_number'), '')
    ELSE NULL
  END;

  IF v_is_ieee_member AND v_ieee_number IS NULL THEN
    RAISE EXCEPTION 'IEEE membership number is required for IEEE members';
  END IF;

  FOR v_member IN SELECT value FROM jsonb_array_elements(v_members)
  LOOP
    IF NULLIF(BTRIM(v_member->>'full_name'), '') IS NULL
       OR NULLIF(BTRIM(v_member->>'usn'), '') IS NULL THEN
      RAISE EXCEPTION 'Please complete the full name and USN for every team member';
    END IF;
  END LOOP;

  v_registration_id := gen_random_uuid();
  v_code := 'IEEE-' || UPPER(SUBSTRING(REPLACE(v_registration_id::TEXT, '-', '') FROM 1 FOR 10));
  v_payment_status := CASE WHEN COALESCE(v_event.payment_required, FALSE) THEN 'pending' ELSE 'not_required' END;

  INSERT INTO public.event_registrations (
    id,
    registration_code,
    registration_number,
    event_id,
    registration_type,
    registration_mode,
    team_name,
    leader_name,
    leader_usn,
    leader_college,
    leader_department,
    leader_year,
    leader_phone,
    leader_email,
    is_ieee_member,
    ieee_membership_number,
    team_size,
    payment_status
  ) VALUES (
    v_registration_id,
    v_code,
    v_code,
    p_event_id,
    v_reg_mode,
    v_reg_mode,
    v_team_name,
    BTRIM(v_leader->>'full_name'),
    UPPER(BTRIM(v_leader->>'usn')),
    v_college,
    v_department,
    v_year,
    BTRIM(v_leader->>'phone'),
    LOWER(BTRIM(v_leader->>'email')),
    v_is_ieee_member,
    v_ieee_number,
    v_team_size,
    v_payment_status
  );

  FOR v_member IN SELECT value FROM jsonb_array_elements(v_members)
  LOOP
    INSERT INTO public.event_registration_members (
      registration_id,
      full_name,
      usn,
      college,
      department,
      academic_year
    ) VALUES (
      v_registration_id,
      BTRIM(v_member->>'full_name'),
      UPPER(BTRIM(v_member->>'usn')),
      v_college,
      v_department,
      v_year
    );
  END LOOP;

  RETURN jsonb_build_object(
    'registration_id', v_registration_id,
    'registration_code', v_code,
    'team_name', v_team_name,
    'payment_required', COALESCE(v_event.payment_required, FALSE),
    'payment_status', v_payment_status,
    'payment_portal_url', v_payment_portal,
    'payment_instructions', v_event.payment_instructions
  );
END;
$$;

REVOKE ALL ON FUNCTION public.submit_event_registration(TEXT, JSONB) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.submit_event_registration(TEXT, JSONB) TO anon, authenticated;

NOTIFY pgrst, 'reload schema';

COMMIT;
