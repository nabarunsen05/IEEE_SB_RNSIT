
"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ExternalLink, Mail, UserRound } from "lucide-react";
import { useAdmin } from "../context/AdminContext";
import Pop, { PopGroup, PopItem } from "../components/Pop";
import PeekCard from "../components/PeekCard";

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
        isSac ? "aspect-[4/5]" : "aspect-[4/5]",
      ].join(" ")}
    >
      {normalizedImage && !imageFailed ? (
        <img
          src={normalizedImage}
          alt={name || "Team member"}
          loading="lazy"
          decoding="async"
          onError={() => setImageFailed(true)}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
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

function MosaicProfileCard({
  name,
  role,
  image,
  featured = false,
  linkedin,
  email,
}) {
  const [imageFailed, setImageFailed] = useState(false);
  const normalizedImage = normalizeTeamImage(image);

  useEffect(() => {
    setImageFailed(false);
  }, [normalizedImage]);

  return (
    <article
      className={[
        "group relative isolate w-full overflow-hidden",
        "border border-white/90 bg-[#CDE5F2]",
        "shadow-[0_14px_34px_rgba(16,36,58,0.10)]",
        "transition-all duration-300",
        "hover:-translate-y-1 hover:shadow-[0_20px_44px_rgba(0,98,155,0.16)]",
        featured
          ? "aspect-[1.65/1] rounded-[999px] sm:aspect-[2.35/1]"
          : "aspect-[1/1.03] rounded-[999px] sm:aspect-[1.55/1]",
      ].join(" ")}
    >
      {normalizedImage && !imageFailed ? (
        <img
          src={normalizedImage}
          alt={name || "Team member"}
          loading="lazy"
          decoding="async"
          onError={() => setImageFailed(true)}
          className="absolute inset-0 h-full w-full object-cover object-[center_18%] transition-transform duration-500 group-hover:scale-[1.025]"
        />
      ) : (
        <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-[#C9DFEA] via-[#EDF6FA] to-[#A8CFE0]">
          <UserRound
            className="text-[#00629B]/55"
            size={featured ? 72 : 56}
            strokeWidth={1.1}
          />
        </div>
      )}

      <div className="absolute inset-x-0 bottom-0 h-[42%] bg-gradient-to-t from-[#071B32]/88 via-[#071B32]/28 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

      <div className="absolute inset-x-0 bottom-0 translate-y-3 px-5 pb-5 text-center opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
        <h4 className="break-words text-sm font-bold leading-tight text-white drop-shadow sm:text-base">
          {name}
        </h4>
        {role && (
          <p className="mt-1 text-[11px] font-medium text-sky-100 sm:text-xs">
            {role}
          </p>
        )}
        {(linkedin || email) && (
          <div className="mt-2 flex justify-center gap-2">
            {linkedin && (
              <a
                href={linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${name} LinkedIn`}
                className="flex h-7 w-7 items-center justify-center rounded-full border border-white/40 bg-white/15 text-white backdrop-blur"
              >
                <ExternalLink size={12} />
              </a>
            )}
            {email && (
              <a
                href={`mailto:${email}`}
                aria-label={`${name} email`}
                className="flex h-7 w-7 items-center justify-center rounded-full border border-white/40 bg-white/15 text-white backdrop-blur"
              >
                <Mail size={12} />
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}

export default function Team() {
  const {
    executiveCommittee = [],
    branchCounsellor,
    studentCommittees = [],
  } = useAdmin();

  return (
    <section
      id="team"
      className="relative min-h-screen overflow-hidden bg-transparent pt-28 pb-24 sm:pt-32 sm:pb-28"
    >
      {/* Background accents */}
      <div className="pointer-events-none absolute -left-40 top-40 h-[480px] w-[480px] rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.25)_0%,rgba(2,132,199,0.14)_40%,transparent_70%)] blur-[75px]" />

      <div className="pointer-events-none absolute -right-40 bottom-40 h-[460px] w-[460px] rounded-full bg-[radial-gradient(circle,rgba(41,169,224,0.2)_0%,rgba(0,98,155,0.12)_40%,transparent_70%)] blur-[75px]" />

      <div className="relative mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        {/* Page heading */}
        <header className="mx-auto max-w-none text-center">
          <Pop delay={0}>
          <h2 className="text-4xl font-bold leading-tight tracking-tight text-[#10243A] sm:text-5xl lg:text-[clamp(3rem,4.6vw,4.25rem)]">
            Meet our{" "}
            <span className="bg-gradient-to-r from-[#00629B] via-[#0284C7] to-[#29A9E0] bg-clip-text text-transparent">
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
                  <PhotoProfileCard
                    name={branchCounsellor.name}
                    role="Branch Counsellor"
                    image={branchCounsellor.image}
                    size="office"
                  />
                </PeekCard>
              </div>
            </Pop>
          </section>
        )}

        {/* Office Bearers mosaic */}
        {(() => {
          const featured = executiveCommittee[0];
          const remaining = executiveCommittee.slice(1);

          if (!featured) {
            return (
              <section className="mt-16">
                <Pop><SectionHeading>OFFICE BEARERS</SectionHeading></Pop>
                <Pop>
                  <p className="rounded-2xl border border-dashed border-[#DCE5EC] bg-white/80 p-8 text-center text-sm text-slate-500">
                    Office Bearers will be announced soon.
                  </p>
                </Pop>
              </section>
            );
          }

          return (
            <section className="mx-auto mt-16 max-w-[820px] sm:mt-20">
              <Pop><SectionHeading>OFFICE BEARERS</SectionHeading></Pop>

              <Pop className="mx-auto flex w-full justify-center">
                <div className="w-full max-w-[720px]">
                  <PeekCard
                    className="rounded-[999px]"
                    peekData={{
                      type: "Executive Committee (ExeCom)",
                      badge: featured.role || "Office Bearer",
                      title: featured.name,
                      subtitle: featured.role || "Executive Leader",
                      image: featured.image || undefined,
                      meta: [
                        { icon: "shield", label: "Designation", value: featured.role || "ExeCom Member" },
                        ...(featured.email ? [{ icon: "user", label: "Email", value: featured.email }] : []),
                      ],
                    }}
                  >
                    <MosaicProfileCard
                      name={featured.name}
                      role={featured.role}
                      image={featured.image}
                      featured
                      linkedin={featured.linkedin}
                      email={featured.email}
                    />
                  </PeekCard>
                </div>
              </Pop>

              {remaining.length > 0 && (
                <PopGroup className="mt-4 grid grid-cols-2 gap-3 sm:mt-5 sm:gap-5">
                  {remaining.map((member, index) => (
                    <PopItem
                      key={member.id || member.role || member.name}
                      className={[
                        "w-full",
                        remaining.length % 2 !== 0 && index === remaining.length - 1
                          ? "col-span-2 mx-auto w-[calc(50%-6px)] sm:w-[calc(50%-10px)]"
                          : "",
                      ].join(" ")}
                    >
                      <PeekCard
                        className="h-full rounded-[999px]"
                        peekData={{
                          type: "Executive Committee (ExeCom)",
                          badge: member.role || "Office Bearer",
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
                        <motion.div whileHover={{ y: -4 }} transition={{ duration: 0.3, ease: "easeOut" }}>
                          <MosaicProfileCard
                            name={member.name}
                            role={member.role}
                            image={member.image}
                            linkedin={member.linkedin}
                            email={member.email}
                          />
                        </motion.div>
                      </PeekCard>
                    </PopItem>
                  ))}
                </PopGroup>
              )}
            </section>
          );
        })()}

        {/* Student Activities Committee */}
        <section className="mt-24">
          <Pop><SectionHeading>STUDENT ACTIVITIES COMMITTEE (SAC)</SectionHeading></Pop>

          <div className="space-y-14">
            {studentCommittees.map((committee) => (
                <section
                  key={committee.id || committee.name}
                  className="border-b border-[#DCE5EC]/90 pb-12 last:border-b-0"
                >
                  {/* Committee heading */}
                  <Pop className="mb-7 text-center">
                    <h4 className="text-lg font-bold tracking-wide text-[#10243A] sm:text-xl">
                      {committee.name}
                    </h4>

                    <div className="mx-auto mt-3 h-1 w-12 rounded-full bg-[#00629B]/70" />
                  </Pop>

                  {/* Committee members */}
                  {(committee.members || []).length > 0 ? (
                    <PopGroup
                      className="
                        -mx-6 flex flex-nowrap gap-4 overflow-x-auto
                        px-6 pb-5
                        snap-x snap-mandatory
                        [scrollbar-width:none]
                        [&::-webkit-scrollbar]:hidden
                        sm:mx-0 sm:flex-wrap sm:justify-center sm:gap-5
                        sm:overflow-visible sm:px-0 sm:pb-0
                      "
                    >
                      {committee.members.map((member) => (
                        <PopItem
                          key={member.id || member.name}
                          className="
                            w-[145px] shrink-0 snap-start
                            sm:w-[calc(33.333%-14px)]
                            md:w-[calc(25%-15px)]
                            lg:w-[calc(20%-16px)]
                            xl:w-[calc(16.666%-17px)]
                            sm:shrink
                          "
                        >
                          <PeekCard
                            className="h-full rounded-[24px]"
                            peekData={{
                              type: "SAC Member",
                              badge: committee.name || "Student Activities",
                              title: member.name,
                              subtitle: `${committee.name} Team`,
                              image: member.image || undefined,
                              meta: [
                                { icon: "user", label: "Team", value: committee.name },
                                { icon: "shield", label: "Committee", value: "Student Activities Committee (SAC)" },
                              ],
                            }}
                          >
                          <motion.div whileHover={{ y: -4, boxShadow: "0 16px 32px rgba(0,98,155,0.16)" }} transition={{ duration: 0.3, ease: "easeOut" }} className="rounded-[24px]">
                          <PhotoProfileCard
                            name={member.name}
                            image={member.image}
                            size="sac"
                          />
                          </motion.div>
                          </PeekCard>
                        </PopItem>
                      ))}
                    </PopGroup>
                  ) : (
                    <p className="text-center text-sm text-slate-400">
                      Members will be announced soon.
                    </p>
                  )}
                </section>
            ))}
          </div>
        </section>

      </div>
    </section>
  );
}
