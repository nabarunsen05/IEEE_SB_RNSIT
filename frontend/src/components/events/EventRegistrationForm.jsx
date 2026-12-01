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
      <span className="mb-1.5 block text-xs font-semibold text-[#33485E]">
        {label}
      </span>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required
        className="w-full rounded-xl border border-[#D7E6EF] bg-white/90 px-3.5 py-3 text-sm text-[#10243A] outline-none transition placeholder:text-slate-400 focus:border-[#0086BD] focus:ring-4 focus:ring-[#0086BD]/10"
        {...props}
      />
    </label>
  );
}

function StepIndicator({ step }) {
  return (
    <div className="mb-5 flex items-center gap-3">
      {[1, 2].map((item) => (
        <div key={item} className="flex flex-1 items-center gap-2">
          <div
            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold transition ${
              step >= item
                ? "bg-[#0077AD] text-white shadow-sm"
                : "bg-[#E8F2F8] text-[#668095]"
            }`}
          >
            {item}
          </div>
          <div className="min-w-0">
            <p
              className={`text-xs font-bold ${
                step >= item ? "text-[#10243A]" : "text-slate-400"
              }`}
            >
              {item === 1 ? "Your details" : "Team & review"}
            </p>
            <p className="text-[10px] text-slate-500">
              {item === 1 ? "About you" : "Final step"}
            </p>
          </div>
          {item === 1 && (
            <div
              className={`ml-1 h-px flex-1 ${
                step === 2 ? "bg-[#0086BD]" : "bg-[#D7E6EF]"
              }`}
            />
          )}
        </div>
      ))}
    </div>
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
      setError(`Your team must have ${min}–${max} members, including the leader.`);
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
      <div className="space-y-4">
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50/90 p-5 text-emerald-950">
          <div className="mb-2 flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-600 text-white">
              ✓
            </span>
            <p className="text-lg font-bold">Registration details submitted</p>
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

        <div className="flex flex-wrap justify-end gap-3">
          {success.payment_required && success.payment_portal_url && (
            <button
              type="button"
              onClick={() =>
                window.location.assign(success.payment_portal_url)
              }
              className="rounded-xl bg-[#00629B] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#004F7D]"
            >
              Finish Payment
            </button>
          )}

          {onClose && (
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-[#D7E6EF] bg-white px-5 py-3 text-sm font-semibold text-[#33485E] transition hover:bg-[#F3F9FC]"
            >
              Close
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
      className="space-y-5"
    >
      <div className="rounded-2xl border border-[#D8EAF3] bg-gradient-to-br from-white via-[#F7FBFE] to-[#EAF6FC] p-4 sm:p-5">
        <div className="mb-3 flex flex-wrap items-start justify-between gap-2">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#0077AD]">
              Event registration
            </p>
            <h3 className="mt-1 text-lg font-bold text-[#10243A]">
              {event.title || "Register for this event"}
            </h3>
            <p className="mt-1 text-xs text-slate-500">
              {isTeam
                ? `Team of ${min}–${max}, including the team leader`
                : "Individual registration"}
            </p>
          </div>
        </div>

        <StepIndicator step={step} />

        {step === 1 ? (
          <div className="space-y-4">
            <section className="rounded-xl border border-[#DCEAF1] bg-white/85 p-4">
              <div className="mb-3">
                <h4 className="text-sm font-bold text-[#10243A]">
                  {isTeam ? "Team information" : "Your information"}
                </h4>
                <p className="mt-0.5 text-xs text-slate-500">
                  {isTeam
                    ? "Start with your team and college details."
                    : "Tell us a little about yourself."}
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {isTeam && (
                  <Field
                    label="Team name"
                    value={teamName}
                    onChange={setTeamName}
                    placeholder="e.g. The Innovators"
                  />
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
            </section>

            <section className="rounded-xl border border-[#DCEAF1] bg-white/85 p-4">
              <div className="mb-3">
                <h4 className="text-sm font-bold text-[#10243A]">
                  {isTeam ? "Team leader" : "Your contact details"}
                </h4>
                <p className="mt-0.5 text-xs text-slate-500">
                  {isTeam
                    ? "We’ll use these details to contact your team."
                    : "We’ll use these details for event updates."}
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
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

              <div className="mt-4 rounded-xl bg-[#F2F8FC] p-3">
                <p className="mb-2 text-xs font-semibold text-[#33485E]">
                  Are you an IEEE member?
                </p>
                <div className="flex flex-wrap gap-3">
                  {[true, false].map((value) => (
                    <label
                      key={String(value)}
                      className={`flex cursor-pointer items-center gap-2 rounded-lg border px-4 py-2 text-sm transition ${
                        leader.is_ieee_member === value
                          ? "border-[#0086BD] bg-white text-[#005F8E]"
                          : "border-[#DCEAF1] bg-white/60 text-[#52677A]"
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
            </section>

            {error && (
              <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-700">
                {error}
              </p>
            )}

            <div className="flex justify-end">
              <button
                type="button"
                onClick={continueToStepTwo}
                className="inline-flex items-center gap-2 rounded-xl bg-[#006F9F] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#005780]"
              >
                Continue to team details <span aria-hidden="true">→</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {isTeam ? (
              <section className="rounded-xl border border-[#DCEAF1] bg-white/85 p-4">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h4 className="text-sm font-bold text-[#10243A]">
                      Add your teammates
                    </h4>
                    <p className="mt-0.5 text-xs text-slate-500">
                      Add only their name and USN. You can review everything before submitting.
                    </p>
                  </div>
                  <span className="rounded-full bg-[#EAF5FB] px-3 py-1.5 text-xs font-bold text-[#006B9E]">
                    {teamSize}/{max} members
                  </span>
                </div>

                <div className="mb-3 h-1.5 overflow-hidden rounded-full bg-[#E5EFF5]">
                  <div
                    className="h-full rounded-full bg-[#0086BD] transition-all"
                    style={{ width: `${Math.min(100, (teamSize / max) * 100)}%` }}
                  />
                </div>

                <div className="space-y-3">
                  {members.map((member, index) => (
                    <div
                      key={index}
                      className="rounded-xl border border-[#E1ECF2] bg-[#FAFCFE] p-3"
                    >
                      <div className="mb-3 flex items-center justify-between">
                        <p className="text-xs font-bold text-[#10243A]">
                          Member {index + 2}
                        </p>
                        {teamSize > min && (
                          <button
                            type="button"
                            onClick={() =>
                              setMembers((old) => old.filter((_, i) => i !== index))
                            }
                            className="text-xs font-semibold text-rose-600 hover:text-rose-700"
                          >
                            Remove
                          </button>
                        )}
                      </div>

                      <div className="grid gap-3 sm:grid-cols-2">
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
                    onClick={() => setMembers((old) => [...old, emptyMember()])}
                    className="mt-3 inline-flex items-center gap-2 rounded-lg border border-dashed border-[#83BDD8] px-3 py-2 text-xs font-semibold text-[#006B9E] transition hover:bg-[#F0F8FC]"
                  >
                    <span className="text-base leading-none">+</span> Add another member
                  </button>
                )}
                <p className="mt-3 text-[11px] text-slate-500">
                  Your team must have {min}–{max} members in total, including the leader.
                </p>
              </section>
            ) : (
              <section className="rounded-xl border border-[#DCEAF1] bg-white/85 p-4">
                <h4 className="text-sm font-bold text-[#10243A]">You’re almost done</h4>
                <p className="mt-1 text-sm text-slate-600">
                  Your details are ready. Review them below and submit your registration.
                </p>
              </section>
            )}

            <section className="rounded-xl border border-[#DCEAF1] bg-white/85 p-4">
              <h4 className="mb-3 text-sm font-bold text-[#10243A]">Quick review</h4>
              <div className="grid gap-3 text-xs sm:grid-cols-2">
                <div>
                  <p className="text-slate-500">Team / participant</p>
                  <p className="mt-0.5 font-semibold text-[#20384E]">
                    {isTeam ? teamName || "Team name not entered" : leader.full_name}
                  </p>
                </div>
                <div>
                  <p className="text-slate-500">Team size</p>
                  <p className="mt-0.5 font-semibold text-[#20384E]">
                    {teamSize} {teamSize === 1 ? "participant" : "participants"}
                  </p>
                </div>
                <div>
                  <p className="text-slate-500">Team leader / participant</p>
                  <p className="mt-0.5 font-semibold text-[#20384E]">{leader.full_name}</p>
                </div>
                <div>
                  <p className="text-slate-500">Contact email</p>
                  <p className="mt-0.5 break-all font-semibold text-[#20384E]">{leader.email}</p>
                </div>
              </div>
              {event.payment_required && (
                <p className="mt-3 rounded-lg bg-[#EEF7FC] px-3 py-2 text-xs text-[#24516B]">
                  Payment is required after submitting your registration details.
                </p>
              )}
            </section>

            {error && (
              <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-700">
                {error}
              </p>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => {
                  setError("");
                  setStep(1);
                }}
                disabled={submitting}
                className="rounded-xl border border-[#D7E6EF] bg-white px-4 py-3 text-sm font-semibold text-[#33485E] transition hover:bg-[#F3F9FC] disabled:opacity-50"
              >
                ← Back
              </button>

              <button
                type="submit"
                disabled={submitting || teamSize < min || teamSize > max}
                className="rounded-xl bg-[#006F9F] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#005780] disabled:cursor-not-allowed disabled:opacity-50"
              >
                {submitting
                  ? "Submitting..."
                  : "Submit registration"}
              </button>
            </div>
          </div>
        )}
      </div>

      {onClose && (
        <div className="flex justify-end">
          <button
            type="button"
            onClick={onClose}
            disabled={submitting}
            className="text-xs font-medium text-slate-500 transition hover:text-[#00629B] disabled:opacity-50"
          >
            Cancel registration
          </button>
        </div>
      )}
    </form>
  );
}
