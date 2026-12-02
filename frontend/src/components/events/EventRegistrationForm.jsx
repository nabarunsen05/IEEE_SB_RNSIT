"use client";

import { useRef, useState } from "react";

const emptyGroup = { department: "", college: "", year: "" };

const emptyLeader = {
  full_name: "",
  usn: "",
  phone: "",
  email: "",
  is_ieee_member: false,
  ieee_membership_number: "",
};

const emptyMember = () => ({ full_name: "", usn: "" });

function Field({ label, value, onChange, type = "text", ...props }) {
  return (
    <label className="block min-w-0">
      <span className="mb-1 block text-xs font-semibold text-[#33485E]">
        {label}
      </span>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required
        className="h-10 w-full min-w-0 rounded-lg border border-[#D7E6EF] bg-white px-2.5 py-2 text-sm text-[#10243A] outline-none transition placeholder:text-slate-400 focus:border-[#0086BD] focus:ring-2 focus:ring-[#0086BD]/10 sm:h-11 sm:rounded-xl sm:px-3 sm:py-2.5 sm:text-sm"
        {...props}
      />
    </label>
  );
}

function StepIndicator({ step }) {
  return (
    <div className="mb-3 flex items-center gap-2 sm:mb-4 sm:gap-3">
      {[1, 2].map((item) => (
        <div key={item} className="flex min-w-0 flex-1 items-center gap-2">
          <div
            className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold transition sm:h-8 sm:w-8 ${
              step >= item
                ? "bg-[#0077AD] text-white shadow-sm"
                : "bg-[#E8F2F8] text-[#668095]"
            }`}
          >
            {item}
          </div>
          <div className="min-w-0">
            <p
              className={`truncate text-xs font-bold ${
                step >= item ? "text-[#10243A]" : "text-slate-400"
              }`}
            >
              {item === 1 ? "Your details" : "Team & review"}
            </p>
            <p className="hidden text-[10px] text-slate-500 sm:block">
              {item === 1 ? "About you" : "Final step"}
            </p>
          </div>
          {item === 1 && (
            <div
              className={`ml-1 h-px min-w-3 flex-1 ${
                step === 2 ? "bg-[#0086BD]" : "bg-[#D7E6EF]"
              }`}
            />
          )}
        </div>
      ))}
    </div>
  );
}

function Section({ title, description, children }) {
  return (
    <section className="min-w-0 rounded-xl border border-[#DCEAF1] bg-white/90 p-2.5 sm:p-4">
      <div className="mb-2 sm:mb-3">
        <h4 className="text-xs font-bold text-[#10243A] sm:text-sm">{title}</h4>
        {description && (
          <p className="mt-0.5 text-[11px] leading-4 text-slate-500 sm:text-xs sm:leading-5">
            {description}
          </p>
        )}
      </div>
      {children}
    </section>
  );
}

export default function EventRegistrationForm({ event, onClose }) {
  const isTeam =
    (event.registration_type || event.registration_mode) === "team" ||
    Number(event.max_team_size || 1) > 1;

  const min = isTeam ? Number(event.min_team_size || 2) : 1;
  const max = isTeam ? Number(event.max_team_size || 2) : 1;

  const [step, setStep] = useState(1);
  const [group, setGroup] = useState(emptyGroup);
  const [teamName, setTeamName] = useState("");
  const [leader, setLeader] = useState(emptyLeader);
  const [members, setMembers] = useState(() =>
    Array.from({ length: Math.max(0, min - 1) }, emptyMember)
  );
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(null);
  const formRef = useRef(null);

  const teamSize = 1 + members.length;

  const updateGroup = (key, value) =>
    setGroup((old) => ({ ...old, [key]: value }));

  const updateLeader = (key, value) =>
    setLeader((old) => ({ ...old, [key]: value }));

  const updateMember = (index, key, value) =>
    setMembers((old) =>
      old.map((member, i) =>
        i === index ? { ...member, [key]: value } : member
      )
    );

  function continueToStepTwo() {
    setError("");
    if (!formRef.current?.reportValidity()) return;

    if (isTeam && !teamName.trim()) {
      setError("Please enter your team name.");
      return;
    }

    setStep(2);
  }

  async function handleSubmit(e) {
    e.preventDefault();

    if (isTeam && !teamName.trim()) {
      setStep(1);
      setError("Please enter your team name.");
      return;
    }

    if (teamSize < min || teamSize > max) {
      setError(
        `Your team must have ${min}–${max} members, including the leader.`
      );
      return;
    }

    setSubmitting(true);
    setError("");

    try {
      const response = await fetch(
        `/api/events/${encodeURIComponent(event.id)}/register`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            group,
            ...group,
            team_name: isTeam ? teamName.trim() : "",
            leader: {
              ...leader,
              ieee_membership_number: leader.is_ieee_member
                ? leader.ieee_membership_number.trim()
                : null,
            },
            members,
          }),
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Registration failed.");
      }

      setSuccess(result.data);
    } catch (err) {
      setError(err.message || "Unable to submit registration.");
    } finally {
      setSubmitting(false);
    }
  }

  if (success) {
    return (
      <div className="w-full min-w-0 space-y-4">
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-emerald-950 sm:p-5">
          <div className="mb-2 flex items-center gap-2">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-white">
              ✓
            </span>
            <p className="text-base font-bold sm:text-lg">
              Registration details submitted
            </p>
          </div>

          <p className="text-sm text-emerald-800">
            Keep this registration ID for your reference.
          </p>

          <p className="mt-3 break-all rounded-xl border border-emerald-100 bg-white px-3 py-2 font-mono text-sm">
            {success.registration_code}
          </p>

          {success.payment_required ? (
            <p className="mt-3 text-sm">
              Your registration details have been saved. Continue to the
              college payment portal to complete payment.
            </p>
          ) : (
            <p className="mt-3 text-sm">
              No payment is required. Your registration is recorded.
            </p>
          )}

          {success.payment_instructions && (
            <p className="mt-2 whitespace-pre-line text-sm">
              {success.payment_instructions}
            </p>
          )}
        </div>

        <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end sm:gap-3">
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              className="w-full rounded-xl border border-[#D7E6EF] bg-white px-5 py-3 text-sm font-semibold text-[#33485E] transition hover:bg-[#F3F9FC] sm:w-auto"
            >
              Close
            </button>
          )}

          {success.payment_required && success.payment_portal_url && (
            <button
              type="button"
              onClick={() =>
                window.location.assign(success.payment_portal_url)
              }
              className="w-full rounded-xl bg-[#00629B] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#004F7D] sm:w-auto"
            >
              Finish Payment
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      className="w-full min-w-0 space-y-2 sm:space-y-5"
    >
      <div className="w-full min-w-0 rounded-2xl border border-[#D8EAF3] bg-gradient-to-br from-white via-[#F7FBFE] to-[#EAF6FC] p-2.5 sm:p-5">
        <div className="mb-2 min-w-0 sm:mb-3">
          <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#0077AD]">
            Event registration
          </p>
          <h3 className="mt-1 break-words text-sm font-bold leading-5 text-[#10243A] sm:text-lg sm:leading-6">
            {event.title || "Register for this event"}
          </h3>
          <p className="mt-1 text-xs leading-5 text-slate-500">
            {isTeam
              ? `Team of ${min}–${max}, including the team leader`
              : "Individual registration"}
          </p>
        </div>

        <StepIndicator step={step} />

        {step === 1 ? (
          <div className="space-y-2.5 sm:space-y-4">
            <Section
              title={isTeam ? "Team information" : "Your information"}
              description={
                isTeam
                  ? "Start with your team and college details."
                  : "Tell us a little about yourself."
              }
            >
              <div className="grid min-w-0 grid-cols-2 gap-2 max-[380px]:grid-cols-1 sm:gap-3 sm:grid-cols-2">
                {isTeam && (
                  <div className="col-span-2 max-[380px]:col-span-1">
                    <Field
                      label="Team name"
                      value={teamName}
                      onChange={setTeamName}
                      placeholder="e.g. The Innovators"
                    />
                  </div>
                )}

                <Field
                  label="Department"
                  value={group.department}
                  onChange={(v) => updateGroup("department", v)}
                  placeholder="e.g. CSE"
                />

                <Field
                  label="College"
                  value={group.college}
                  onChange={(v) => updateGroup("college", v)}
                  placeholder="Your college name"
                />

                <Field
                  label="Year of study"
                  value={group.year}
                  onChange={(v) => updateGroup("year", v)}
                  placeholder="e.g. 2nd Year"
                />
              </div>
            </Section>

            <Section
              title={isTeam ? "Team leader" : "Your contact details"}
              description={
                isTeam
                  ? "We’ll use these details to contact your team."
                  : "We’ll use these details for event updates."
              }
            >
              <div className="grid min-w-0 grid-cols-2 gap-2 max-[380px]:grid-cols-1 sm:gap-3 sm:grid-cols-2">
                <Field
                  label="Full name"
                  value={leader.full_name}
                  onChange={(v) => updateLeader("full_name", v)}
                  placeholder="Enter full name"
                  autoComplete="name"
                />

                <Field
                  label="USN"
                  value={leader.usn}
                  onChange={(v) => updateLeader("usn", v.toUpperCase())}
                  placeholder="Enter USN"
                />

                <Field
                  label="Phone number"
                  type="tel"
                  value={leader.phone}
                  onChange={(v) => updateLeader("phone", v)}
                  placeholder="10-digit mobile number"
                  autoComplete="tel"
                  inputMode="numeric"
                />

                <Field
                  label="Email address"
                  type="email"
                  value={leader.email}
                  onChange={(v) => updateLeader("email", v)}
                  placeholder="you@example.com"
                  autoComplete="email"
                />
              </div>

              <div className="mt-2 rounded-xl bg-[#F2F8FC] p-2.5 sm:mt-3 sm:p-3">
                <p className="mb-1.5 text-[11px] font-semibold text-[#33485E] sm:mb-2 sm:text-xs">
                  Are you an IEEE member?
                </p>
                <div className="flex flex-wrap gap-1.5 sm:gap-2">
                  {[true, false].map((value) => (
                    <label
                      key={String(value)}
                      className={`flex min-h-9 cursor-pointer items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs transition sm:min-h-10 sm:gap-2 sm:px-4 sm:py-2 sm:text-sm ${
                        leader.is_ieee_member === value
                          ? "border-[#0086BD] bg-white text-[#005F8E]"
                          : "border-[#DCEAF1] bg-white/70 text-[#52677A]"
                      }`}
                    >
                      <input
                        type="radio"
                        name="ieeeMembership"
                        checked={leader.is_ieee_member === value}
                        onChange={() => {
                          updateLeader("is_ieee_member", value);
                          if (!value) updateLeader("ieee_membership_number", "");
                        }}
                        className="accent-[#00629B]"
                      />
                      {value ? "Yes" : "No"}
                    </label>
                  ))}
                </div>

                {leader.is_ieee_member && (
                  <div className="mt-3">
                    <Field
                      label="IEEE membership number"
                      value={leader.ieee_membership_number}
                      onChange={(v) =>
                        updateLeader("ieee_membership_number", v.trimStart())
                      }
                      placeholder="Enter your membership number"
                    />
                  </div>
                )}
              </div>
            </Section>

            {error && (
              <p
                role="alert"
                className="rounded-xl bg-red-50 p-3 text-sm text-red-700"
              >
                {error}
              </p>
            )}

            <div className="flex justify-end pt-0.5">
              <button
                type="button"
                onClick={continueToStepTwo}
                className="inline-flex min-h-10 w-auto items-center justify-center gap-2 rounded-lg bg-[#006F9F] px-4 py-2.5 text-xs font-semibold text-white shadow-sm transition hover:bg-[#005780] sm:min-h-11 sm:rounded-xl sm:px-5 sm:py-3 sm:text-sm"
              >
                Continue <span aria-hidden="true">→</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-2.5 sm:space-y-4">
            {isTeam ? (
              <Section
                title="Add your teammates"
                description="Add only their name and USN. You can review everything before submitting."
              >
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2 sm:mb-3">
                  <span className="rounded-full bg-[#EAF5FB] px-3 py-1.5 text-xs font-bold text-[#006B9E]">
                    {teamSize}/{max} members
                  </span>
                </div>

                <div className="mb-2 h-1 overflow-hidden rounded-full bg-[#E5EFF5] sm:mb-3 sm:h-1.5">
                  <div
                    className="h-full rounded-full bg-[#0086BD] transition-all"
                    style={{
                      width: `${Math.min(100, (teamSize / max) * 100)}%`,
                    }}
                  />
                </div>

                <div className="space-y-2 sm:space-y-3">
                  {members.map((member, index) => (
                    <div
                      key={index}
                      className="rounded-xl border border-[#E1ECF2] bg-[#FAFCFE] p-2.5 sm:p-3"
                    >
                      <div className="mb-2 flex items-center justify-between">
                        <p className="text-xs font-bold text-[#10243A]">
                          Member {index + 2}
                        </p>
                        {teamSize > min && (
                          <button
                            type="button"
                            onClick={() =>
                              setMembers((old) =>
                                old.filter((_, i) => i !== index)
                              )
                            }
                            className="min-h-8 px-2 text-xs font-semibold text-rose-600 hover:text-rose-700"
                          >
                            Remove
                          </button>
                        )}
                      </div>

                      <div className="grid min-w-0 grid-cols-2 gap-2 max-[380px]:grid-cols-1 sm:gap-3 sm:grid-cols-2">
                        <Field
                          label="Full name"
                          value={member.full_name}
                          onChange={(v) => updateMember(index, "full_name", v)}
                          placeholder="Teammate's full name"
                        />
                        <Field
                          label="USN"
                          value={member.usn}
                          onChange={(v) =>
                            updateMember(index, "usn", v.toUpperCase())
                          }
                          placeholder="Teammate's USN"
                        />
                      </div>
                    </div>
                  ))}
                </div>

                {teamSize < max && (
                  <button
                    type="button"
                    onClick={() =>
                      setMembers((old) => [...old, emptyMember()])
                    }
                    className="mt-2 inline-flex min-h-9 items-center gap-2 rounded-lg border border-dashed border-[#83BDD8] px-3 py-1.5 text-xs font-semibold text-[#006B9E] transition hover:bg-[#F0F8FC] sm:mt-3 sm:min-h-10 sm:py-2"
                  >
                    <span className="text-base leading-none">+</span> Add another member
                  </button>
                )}
                <p className="mt-3 text-[11px] leading-5 text-slate-500">
                  Your team must have {min}–{max} members in total, including
                  the leader.
                </p>
              </Section>
            ) : (
              <Section title="You’re almost done">
                <p className="text-sm leading-6 text-slate-600">
                  Your details are ready. Review them below and submit your
                  registration.
                </p>
              </Section>
            )}

            <Section title="Quick review">
              <div className="grid min-w-0 grid-cols-2 gap-2 text-xs max-[380px]:grid-cols-1 sm:gap-3 sm:grid-cols-2">
                <div className="min-w-0">
                  <p className="text-slate-500">Team / participant</p>
                  <p className="mt-0.5 break-words font-semibold text-[#20384E]">
                    {isTeam
                      ? teamName || "Team name not entered"
                      : leader.full_name}
                  </p>
                </div>
                <div>
                  <p className="text-slate-500">Team size</p>
                  <p className="mt-0.5 font-semibold text-[#20384E]">
                    {teamSize} {teamSize === 1 ? "participant" : "participants"}
                  </p>
                </div>
                <div className="min-w-0">
                  <p className="text-slate-500">Team leader / participant</p>
                  <p className="mt-0.5 break-words font-semibold text-[#20384E]">
                    {leader.full_name}
                  </p>
                </div>
                <div className="min-w-0">
                  <p className="text-slate-500">Contact email</p>
                  <p className="mt-0.5 break-all font-semibold text-[#20384E]">
                    {leader.email}
                  </p>
                </div>
              </div>

              {event.payment_required && (
                <p className="mt-3 rounded-lg bg-[#EEF7FC] px-3 py-2 text-xs leading-5 text-[#24516B]">
                  Payment is required after submitting your registration details.
                </p>
              )}
            </Section>

            {error && (
              <p
                role="alert"
                className="rounded-xl bg-red-50 p-3 text-sm text-red-700"
              >
                {error}
              </p>
            )}

            <div className="flex flex-col-reverse gap-2 sm:flex-row sm:items-center sm:justify-between sm:gap-3">
              <button
                type="button"
                onClick={() => {
                  setError("");
                  setStep(1);
                }}
                disabled={submitting}
                className="min-h-10 w-auto rounded-lg border border-[#D7E6EF] bg-white px-4 py-2.5 text-xs font-semibold text-[#33485E] transition hover:bg-[#F3F9FC] disabled:opacity-50 sm:min-h-11 sm:rounded-xl sm:py-3 sm:text-sm"
              >
                ← Back
              </button>

              <button
                type="submit"
                disabled={submitting || teamSize < min || teamSize > max}
                className="min-h-10 w-auto rounded-lg bg-[#006F9F] px-4 py-2.5 text-xs font-semibold text-white shadow-sm transition hover:bg-[#005780] disabled:cursor-not-allowed disabled:opacity-50 sm:min-h-11 sm:rounded-xl sm:px-5 sm:py-3 sm:text-sm"
              >
                {submitting ? "Submitting..." : "Submit registration"}
              </button>
            </div>
          </div>
        )}
      </div>

      {onClose && (
        <div className="flex justify-center sm:justify-end">
          <button
            type="button"
            onClick={onClose}
            disabled={submitting}
            className="min-h-9 px-2 text-xs font-medium text-slate-500 transition hover:text-[#00629B] disabled:opacity-50"
          >
            Cancel registration
          </button>
        </div>
      )}
    </form>
  );
}
