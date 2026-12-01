-- IEEE RNSIT: administrator access request workflow
BEGIN;

CREATE TABLE IF NOT EXISTS public.admin_access_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL UNIQUE REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
  requested_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  reviewed_at TIMESTAMPTZ,
  reviewed_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  assigned_role TEXT CHECK (assigned_role IS NULL OR assigned_role IN ('super_admin', 'admin', 'editor'))
);

CREATE INDEX IF NOT EXISTS idx_admin_access_requests_status_requested
  ON public.admin_access_requests(status, requested_at);

ALTER TABLE public.admin_access_requests ENABLE ROW LEVEL SECURITY;
-- Authenticated users may submit their own pending request. Super Admins may
-- review all requests. The server routes still enforce authorization as a second layer.
REVOKE ALL ON TABLE public.admin_access_requests FROM PUBLIC, anon, authenticated;
GRANT SELECT, INSERT, UPDATE ON TABLE public.admin_access_requests TO authenticated;

DROP POLICY IF EXISTS "Users can view own access request" ON public.admin_access_requests;
CREATE POLICY "Users can view own access request"
  ON public.admin_access_requests FOR SELECT TO authenticated
  USING (user_id = (SELECT auth.uid()) OR public.is_super_admin());

DROP POLICY IF EXISTS "Users can submit own pending request" ON public.admin_access_requests;
CREATE POLICY "Users can submit own pending request"
  ON public.admin_access_requests FOR INSERT TO authenticated
  WITH CHECK (user_id = (SELECT auth.uid()) AND status = 'pending');

DROP POLICY IF EXISTS "Users can resubmit own pending request" ON public.admin_access_requests;
CREATE POLICY "Users can resubmit own pending request"
  ON public.admin_access_requests FOR UPDATE TO authenticated
  USING (user_id = (SELECT auth.uid()) OR public.is_super_admin())
  WITH CHECK ((user_id = (SELECT auth.uid()) AND status = 'pending') OR public.is_super_admin());

COMMIT;
NOTIFY pgrst, 'reload schema';
