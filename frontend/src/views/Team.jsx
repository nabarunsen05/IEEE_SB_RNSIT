"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ExternalLink, Mail, UserRound } from "lucide-react";
import { useAdmin } from "../context/AdminContext";
import Pop, { PopGroup, PopItem } from "../components/Pop";
import PeekCard from "../components/PeekCard";
import ScrollDepth3D from "../components/ScrollDepth3D";
import LiquidSurface from "../components/LiquidSurface";

function SectionHeading({ children }) {
  return (
    <div className="mb-10 flex items-center gap-4">
      <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#00629B]/25 to-[#10243A]/15" />
      <h3 className="whitespace-nowrap text-center text-xs font-bold tracking-[0.2em] text-[#00629B]">
        {children}
      </h3>
      <div className="h-px flex-1 bg-gradient-to-l from-transparent via-[#00629B]/25 to-[#10243A]/15" />
    </div>
  );
}

function normalizeTeamImage(image) {
  if (typeof image !== "string") return image;
  return image
    .replace("/assets/team/poorvika-nagraj.png", "/assets/team/poorvika-nagraj.webp")
    .replace("/assets/team/nikhil-nayak.png", "/assets/team/nikhil-nayak.webp")
    .replace("/assets/team/nirmalkumar-benni.png", "/assets/team/nirmalkumar-benni.webp")
    .replace("/assets/team/suhan-ganesh.jpeg", "/assets/team/suhan-ganesh.webp")
    .replace("/assets/team/bhadrinath-g-r.jpeg", "/assets/team/bhadrinath-g-r.webp");
}

function PhotoProfileCard({
  name,
  role,
  image,
  linkedin,
  email,
  size = "office",
}) {
  const isSac = size === "sac";
  const [imageFailed, setImageFailed] = useState(false);
  const normalizedImage = normalizeTeamImage(image);

  useEffect(() => {
    setImageFailed(false);
  }, [normalizedImage]);

  return (
    <article
      className={[
        "group relative isolate w-full overflow-hidden rounded-[24px]",
        "border border-white/80 bg-[#DCEAF2]",
        "shadow-[0_8px_24px_rgba(16,36,58,0.09)]",
        "transition-all duration-300",
        "hover:-translate-y-1 hover:shadow-[0_18px_38px_rgba(0,98,155,0.18)]",
        "aspect-[4/5]",
      ].join(" ")}
    >
      {normalizedImage && !imageFailed ? (
        <img
          src={normalizedImage}
          alt={name || "Team member"}
          loading="lazy"
          decoding="async"
          onError={() => setImageFailed(true)}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.04]"
        />
      ) : (
        <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-[#B9DCEC] via-[#DCEEF6] to-[#8CBFD9]">
          <UserRound
            className="text-[#00629B]/60"
            size={isSac ? 48 : 68}
            strokeWidth={1.1}
          />
        </div>
      )}

      <div className="absolute inset-0 bg-gradient-to-t from-[#071B32] via-[#071B32]/15 to-transparent opacity-95" />

      <div className="absolute inset-x-0 bottom-0 p-4">
        <h4
          className={[
            "break-words font-bold leading-tight text-white drop-shadow",
            isSac ? "text-sm sm:text-base" : "text-lg",
          ].join(" ")}
        >
          {name}
        </h4>

        {role && (
          <p className="mt-1.5 text-xs font-medium text-sky-100">
            {role}
          </p>
        )}

        {!isSac && (linkedin || email) && (
          <div className="mt-3 flex gap-2">
            {linkedin && (
              <a
                href={linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${name} LinkedIn`}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-white/40 bg-white/15 text-white backdrop-blur transition hover:bg-white hover:text-[#00629B]"
              >
                <ExternalLink size={14} />
              </a>
            )}

            {email && (
              <a
                href={`mailto:${email}`}
                aria-label={`${name} email`}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-white/40 bg-white/15 text-white backdrop-blur transition hover:bg-white hover:text-[#00629B]"
              >
                <Mail size={14} />
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}

function OfficeBearerProfile({ member }) {
  return (
    <PeekCard
      className="h-full rounded-[24px]"
      peekData={{
        type: "Executive Committee (ExeCom)",
        badge: "Office Bearer",
        title: member.name,
        subtitle: member.role || "Executive Leader",
        image: member.image || undefined,
        meta: [
          { icon: "shield", label: "Designation", value: member.role || "ExeCom Member" },
          ...(member.email ? [{ icon: "user", label: "Email", value: member.email }] : []),
        ],
        links: [
          ...(member.linkedin ? [{ label: "LinkedIn Profile", href: member.linkedin, external: true }] : []),
          ...(member.email ? [{ label: "Send Email", href: `mailto:${member.email}`, external: true }] : []),
        ],
      }}
    >
      <LiquidSurface className="h-full rounded-[24px]">
        <PhotoProfileCard
          name={member.name}
          role={member.role}
          image={member.image}
          linkedin={member.linkedin}
          email={member.email}
        />
      </LiquidSurface>
    </PeekCard>
  );
}

export default function Team() {
  const [activeCommitteeId, setActiveCommitteeId] = useState(null);
  const shouldReduce = useReducedMotion();
  const {
    executiveCommittee = [],
    branchCounsellor,
    studentCommittees = [],
  } = useAdmin();

  const activeCommittee =
    studentCommittees.find(
      (committee, index) => String(committee.id ?? index) === activeCommitteeId
    ) || studentCommittees[0];
  const chairMember = executiveCommittee.find(
    (member) => member.role?.trim().toLowerCase() === "student chair"
  );
  const otherOfficeBearers = executiveCommittee.filter(
    (member) => member !== chairMember
  );

  return (
    <section
      id="team"
      className="relative min-h-screen overflow-hidden bg-transparent pt-28 pb-24 sm:pt-32 sm:pb-28"
    >
      {/* Background accents */}
      <div className="pointer-events-none absolute -left-40 top-40 h-[480px] w-[480px] rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.11)_0%,rgba(2,132,199,0.06)_40%,transparent_70%)] blur-[75px]" />

      <div className="pointer-events-none absolute -right-40 bottom-40 h-[460px] w-[460px] rounded-full bg-[radial-gradient(circle,rgba(41,169,224,0.09)_0%,rgba(0,98,155,0.05)_40%,transparent_70%)] blur-[75px]" />

      <div className="relative mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        {/* Page heading */}
        <header className="mx-auto max-w-none text-center">
          <Pop delay={0}>
            <h2 className="text-4xl font-bold leading-tight tracking-tight text-[#10243A] sm:text-5xl lg:text-[clamp(3rem,4.6vw,4.25rem)]">
              Meet our{" "}
              <span className="text-liquid-shimmer bg-gradient-to-r from-[#00629B] via-[#0284C7] to-[#29A9E0] bg-clip-text text-transparent">
                Team
              </span>
            </h2>
          </Pop>

          <Pop delay={0.1}>
            <p className="mx-auto mt-4 max-w-3xl text-base leading-8 text-[#526477] sm:text-lg">
              A diverse team of passionate professionals driving innovation and excellence in every project.
            </p>
          </Pop>
        </header>

        {/* Branch Counsellor */}
        {branchCounsellor && (
          <section className="mt-16">
            <Pop><SectionHeading>BRANCH COUNSELLOR</SectionHeading></Pop>

            <ScrollDepth3D intensity={0.75}>
              <Pop delay={0.1} className="flex justify-center">
                <div className="w-full max-w-[230px]">
                  <PeekCard
                    className="w-full rounded-[24px]"
                    peekData={{
                      type: "Faculty Leadership",
                      badge: "IEEE RNSIT SB",
                      title: branchCounsellor.name,
                      subtitle: "Branch Counsellor",
                      image: branchCounsellor.image || undefined,
                      description: "Guiding the IEEE Student Branch at RNSIT, providing institutional mentorship, academic direction, and executive support across all chapters and societies.",
                      meta: [
                        { icon: "shield", label: "Position", value: "Branch Counsellor" },
                        { icon: "graduation", label: "Institution", value: "RNS Institute of Technology" },
                      ],
                    }}
                  >
                    <LiquidSurface className="w-full rounded-[24px]">
                      <PhotoProfileCard
                        name={branchCounsellor.name}
                        role="Branch Counsellor"
                        image={branchCounsellor.image}
                        size="counsellor"
                      />
                    </LiquidSurface>
                  </PeekCard>
                </div>
              </Pop>
            </ScrollDepth3D>
          </section>
        )}

        {/* Office Bearers */}
        <section className="mt-16 sm:mt-20">
          <Pop><SectionHeading>OFFICE BEARERS</SectionHeading></Pop>

          {executiveCommittee.length > 0 ? (
            <>
              {chairMember && (
                <PopGroup className="mb-4 flex justify-center sm:mb-5">
                  <PopItem className="w-full max-w-[230px]">
                    <OfficeBearerProfile member={chairMember} />
                  </PopItem>
                </PopGroup>
              )}
              <PopGroup className="grid grid-cols-2 justify-center gap-4 sm:grid-cols-[repeat(auto-fit,minmax(230px,230px))] sm:gap-5">
                {otherOfficeBearers.map((member) => (
                  <PopItem
                    key={member.id || member.role || member.name}
                    className="mx-auto w-full max-w-[230px]"
                  >
                    <OfficeBearerProfile member={member} />
                  </PopItem>
                ))}
              </PopGroup>
            </>
          ) : (
            <Pop>
              <p className="frosted-block rounded-2xl border border-dashed border-[#DCE5EC] bg-white/80 p-8 text-center text-sm text-slate-500">
                Office Bearers will be announced soon.
              </p>
            </Pop>
          )}
        </section>

        {/* Student Activities Committee */}
        <section className="mt-24">
          <Pop><SectionHeading>STUDENT ACTIVITIES COMMITTEE (SAC)</SectionHeading></Pop>

          {studentCommittees.length > 0 ? (
            <>
              <Pop className="mb-8 flex justify-center">
                <div
                  role="group"
                  aria-label="Choose an SAC committee"
                  className="frosted-block flex max-w-full gap-1.5 overflow-x-auto rounded-2xl border border-[#DCE5EC] bg-[#EDF3F7] p-1.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                >
                  {studentCommittees.map((committee, index) => {
                    const committeeKey = String(committee.id ?? index);
                    const isActive =
                      String(activeCommittee?.id ?? studentCommittees.indexOf(activeCommittee)) === committeeKey;

                    return (
                      <button
                        key={committee.id || committee.name}
                        type="button"
                        aria-pressed={isActive}
                        onClick={() => setActiveCommitteeId(committeeKey)}
                        className={[
                          "relative shrink-0 rounded-xl px-5 py-3 text-sm font-semibold transition-colors",
                          isActive
                            ? "text-white"
                            : "text-[#526477] hover:bg-white/70 hover:text-[#00629B]",
                        ].join(" ")}
                      >
                        {isActive && (
                          <motion.span
                            layoutId={shouldReduce ? undefined : "sac-committee-liquid-pill"}
                            transition={{ type: "spring", stiffness: 360, damping: 28 }}
                            className="pointer-events-none absolute inset-0 rounded-xl bg-[#10243A] shadow-sm"
                            aria-hidden="true"
                          />
                        )}
                        <span className="relative z-10">{committee.name}</span>
                      </button>
                    );
                  })}
                </div>
              </Pop>

              {activeCommittee && (() => {
                const members = activeCommittee.members || [];

                return (
                  <section key={activeCommittee.id || activeCommittee.name}>
                    <Pop className="mb-7 text-center">
                      <h4 className="text-xl font-bold tracking-wide text-[#10243A] sm:text-2xl">
                        {activeCommittee.name}
                      </h4>
                      <p className="mt-2 text-sm text-[#526477]">
                        {members.length} {members.length === 1 ? "member" : "members"}
                      </p>
                      <div className="mx-auto mt-3 h-1 w-12 rounded-full bg-[#00629B]/70" />
                    </Pop>

                    {members.length > 0 ? (
                      <PopGroup
                        className="grid grid-cols-2 justify-center gap-4 sm:grid-cols-[repeat(auto-fit,minmax(190px,190px))] sm:gap-5"
                      >
                        {members.map((member) => (
                          <PopItem
                            key={member.id || member.name}
                            className="mx-auto w-full max-w-[190px]"
                          >
                            <PeekCard
                              className="h-full rounded-[24px]"
                              peekData={{
                                type: "SAC Member",
                                badge: activeCommittee.name || "Student Activities",
                                title: member.name,
                                subtitle: `${activeCommittee.name} Team`,
                                image: member.image || undefined,
                                meta: [
                                  { icon: "user", label: "Team", value: activeCommittee.name },
                                  { icon: "shield", label: "Committee", value: "Student Activities Committee (SAC)" },
                                ],
                              }}
                            >
                              <LiquidSurface className="h-full rounded-[24px]">
                                <PhotoProfileCard
                                  name={member.name}
                                  image={member.image}
                                  size="sac"
                                />
                              </LiquidSurface>
                            </PeekCard>
                          </PopItem>
                        ))}
                      </PopGroup>
                    ) : (
                      <p className="frosted-block rounded-2xl border border-dashed border-[#DCE5EC] bg-white/80 p-8 text-center text-sm text-slate-500">
                        Members will be announced soon.
                      </p>
                    )}
                  </section>
                );
              })()}
            </>
          ) : (
            <p className="frosted-block rounded-2xl border border-dashed border-[#DCE5EC] bg-white/80 p-8 text-center text-sm text-slate-500">
              SAC committees will be announced soon.
            </p>
          )}
        </section>

      </div>
    </section>
  );
}