"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Pop, { PopGroup, PopItem } from "../components/Pop";
import CountUp from "../components/CountUp";
import PeekCard from "../components/PeekCard";
import ScrollDepth3D from "../components/ScrollDepth3D";
import LiquidSurface from "../components/LiquidSurface";
import MagneticWrap from "../components/MagneticWrap";
import {
  ArrowRight,
  Users,
  Trophy,
  GraduationCap,
  CalendarDays,
  BookOpen,
  Network,
  Rocket,
  ShieldCheck,
  ChevronRight,
  ExternalLink,
  Layers,
  TrendingUp,
  Clock,
} from "lucide-react";
const statistics = [
  {
    value: "1000+",
    label: "Active SB Members",
    subtext: "Largest in IEEE Bangalore Section",
    icon: Users,
    gradient: "from-blue-600 to-cyan-500",
    shadow: "shadow-blue-500/20",
    borderHover: "group-hover:border-blue-400/50",
    accentHover: "from-blue-500 to-cyan-400",
    textHover: "group-hover:text-[#00629B]",
  },
  {
    value: "16+",
    label: "Years of Journey",
    subtext: "Established in 2010",
    icon: Clock,
    gradient: "from-blue-600 to-sky-500",
    shadow: "shadow-blue-500/20",
    borderHover: "group-hover:border-blue-400/50",
    accentHover: "from-blue-500 to-sky-400",
    textHover: "group-hover:text-blue-600",
  },
  {
    value: "17+",
    label: "Active Societies & Chapters",
    subtext: "Across diverse disciplines",
    icon: Layers,
    gradient: "from-[#00629B] to-[#29A9E0]",
    shadow: "shadow-blue-500/20",
    borderHover: "group-hover:border-blue-400/50",
    accentHover: "from-[#00629B] to-[#29A9E0]",
    textHover: "group-hover:text-[#00629B]",
  },
  {
    value: "30+",
    label: "Events & Workshops",
    subtext: "Symposiums, hackathons & talks",
    icon: CalendarDays,
    gradient: "from-blue-600 to-cyan-500",
    shadow: "shadow-blue-500/20",
    borderHover: "group-hover:border-blue-400/50",
    accentHover: "from-blue-500 to-cyan-400",
    textHover: "group-hover:text-blue-600",
  },
];

const journeySteps = [
  {
    number: "01",
    title: "Learn",
    description:
      "Build skills through workshops, technical webinars, IEEE Xplore, and faculty guidance.",
    icon: BookOpen,
    accent: "text-blue-600 bg-blue-50 border-blue-200",
    pill: "Knowledge & Skills",
  },
  {
    number: "02",
    title: "Connect",
    description:
      "Meet mentors, researchers, industry leaders, and peers across Karnataka.",
    icon: Network,
    accent: "text-cyan-600 bg-cyan-50 border-cyan-200",
    pill: "Global Community",
  },
  {
    number: "03",
    title: "Lead",
    description:
      "Volunteer, organize events, manage teams, and grow through leadership roles.",
    icon: Rocket,
    accent: "text-blue-600 bg-blue-50 border-blue-200",
    pill: "Initiative & Teamwork",
  },
  {
    number: "04",
    title: "Grow",
    description:
      "Turn your experience into research, scholarships, competitions, and career opportunities.",
    icon: TrendingUp,
    accent: "text-blue-600 bg-blue-50 border-blue-200",
    pill: "Impact & Career",
  },
];

function About() {
  return (
    <section
      id="about"
      className="relative min-h-screen overflow-hidden bg-transparent pb-10 pt-24 sm:pb-14 sm:pt-32"
    >
      {/* Background radial accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 top-20 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.14)_0%,rgba(2,132,199,0.07)_40%,transparent_70%)] blur-[80px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-[40%] h-[500px] w-[500px] rounded-full bg-[radial-gradient(circle,rgba(41,169,224,0.11)_0%,rgba(0,98,155,0.06)_40%,transparent_70%)] blur-[80px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-10 bottom-20 h-[460px] w-[460px] rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.09)_0%,rgba(0,98,155,0.04)_40%,transparent_70%)] blur-[80px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-8 lg:px-12">
        {/* SECTION 1: HERO / MAIN INTRODUCTION */}
        <div className="grid gap-8 lg:grid-cols-2 lg:items-center lg:gap-14">
          {/* Left Column */}
          <div>
            <Pop delay={0}>
            <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-[#10243A] sm:text-4xl lg:text-5xl">
              More than just a membership:{" "}
              <span className="text-liquid-shimmer bg-gradient-to-r from-[#00629B] via-[#0284C7] to-[#29A9E0] bg-clip-text text-transparent">
                your gateway to endless possibilities.
              </span>
            </h1>
            </Pop>

            <Pop delay={0.1}>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#526477] sm:mt-6 sm:text-base sm:leading-8">
              The <strong className="font-semibold text-[#10243A]">IEEE Student Branch at RNSIT</strong>,
              established in 2010, is one of the largest in the IEEE Bangalore Section, with{" "}
              <strong className="font-semibold text-[#00629B]">1,000+ active student members</strong>.
              Guided by IEEE&apos;s mission to advance technology for humanity, we support students through
              membership reimbursement, faculty mentorship, and{" "}
              <strong className="font-semibold text-[#00629B]">17+ technical societies</strong>.
            </p>
            </Pop>

            <Pop delay={0.2}>
            <div className="mt-6 flex flex-wrap items-center gap-3 sm:mt-8 sm:gap-4">
              <MagneticWrap>
              <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }} style={{ display: "inline-flex" }}>
              <Link
                href="/societies"
                className="ui-btn-liquid group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#00629B] via-[#0074B5] to-[#0086CE] px-5 py-2.5 text-xs font-semibold text-white shadow-md shadow-[#00629B]/20 hover:from-[#004F7D] hover:to-[#0074B5] sm:px-6 sm:py-3 sm:text-sm"
              >
                <span>Explore 17+ Societies</span>
                <ArrowRight
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>
              </motion.div>
              </MagneticWrap>

              <MagneticWrap>
              <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }} style={{ display: "inline-flex" }}>
              <Link
                href="/events"
                className="ui-btn-secondary inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-2.5 text-xs font-semibold text-[#10243A] shadow-xs hover:border-slate-400 hover:bg-slate-50 sm:px-6 sm:py-3 sm:text-sm"
              >
                <span>Browse Events</span>
              </Link>
              </motion.div>
              </MagneticWrap>
            </div>
            </Pop>
          </div>

          {/* Right Column: Mission Card */}
          <ScrollDepth3D className="relative" intensity={0.85}>
            <LiquidSurface lift={false} className="rounded-2xl sm:rounded-3xl">
            <div className="frosted-block relative overflow-hidden rounded-2xl border border-[#DCE5EC] bg-white p-5 shadow-[0_16px_45px_rgba(16,36,58,0.08)] sm:rounded-3xl sm:p-8">
              {/* Blue top gradient border */}
              <div
                aria-hidden="true"
                className="ui-accent-bar absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#00629B] via-[#29A9E0] to-[#8DD7F5]"
              />

              <Pop className="mb-4 sm:mb-6">
                <h3 className="mt-1 text-xl font-bold text-[#10243A] sm:text-2xl lg:text-3xl">
                  Advancing Technology for Humanity
                </h3>

                <p className="mt-2 text-xs leading-relaxed text-[#526477] sm:mt-3 sm:text-sm sm:leading-7">
                  IEEE is the world&apos;s largest technical professional organization with over{" "}
                  <strong className="text-[#10243A]">450,000+ members</strong> across more than{" "}
                  <strong className="text-[#10243A]">190+ countries</strong>. At RNSIT, our branch provides
                  unparalleled institutional backing to ensure every student excels.
                </p>
              </Pop>

              {/* Sub-cards */}
              <PopGroup className="grid gap-3 sm:grid-cols-2">
                <PopItem>
                <div className="group h-full rounded-xl border border-blue-100 bg-gradient-to-br from-white via-sky-50/40 to-blue-50/30 p-3.5 transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md sm:rounded-2xl sm:p-5">
                  <div className="ui-icon-lift flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-blue-600 to-cyan-500 text-white shadow-xs sm:h-11 sm:w-11 sm:rounded-xl">
                    <ShieldCheck size={18} className="sm:w-5 sm:h-5" />
                  </div>
                  <h4 className="mt-2.5 text-xs font-semibold text-[#10243A] sm:mt-4 sm:text-sm">
                    Reimbursement Initiative
                  </h4>
                  <p className="mt-1 text-[11px] leading-relaxed text-[#526477] sm:text-xs">
                    Institutional support providing student membership reimbursement to promote technical excellence.
                  </p>
                </div>
                </PopItem>

                <PopItem>
                <div className="group h-full rounded-xl border border-orange-100 bg-gradient-to-br from-white via-amber-50/30 to-orange-50/30 p-3.5 transition-all duration-300 hover:-translate-y-0.5 hover:border-orange-300 hover:shadow-md sm:rounded-2xl sm:p-5">
                  <div className="ui-icon-lift flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-[#00629B] to-[#29A9E0] text-white shadow-xs sm:h-11 sm:w-11 sm:rounded-xl">
                    <Users size={18} className="sm:w-5 sm:h-5" />
                  </div>
                  <h4 className="mt-2.5 text-xs font-semibold text-[#10243A] sm:mt-4 sm:text-sm">
                    Faculty & Peer Mentorship
                  </h4>
                  <p className="mt-1 text-[11px] leading-relaxed text-[#526477] sm:text-xs">
                    Dedicated faculty advisors and experienced student volunteers mentoring next-generation innovators.
                  </p>
                </div>
                </PopItem>
              </PopGroup>

              {/* Student membership inclusions */}
              <Pop className="mt-4 sm:mt-6 overflow-hidden rounded-xl sm:rounded-2xl border border-[#CFE3F2] bg-gradient-to-br from-[#F4FAFE] via-white to-[#FFF8F3] p-4 sm:p-6">
                <div className="min-w-0">
                  <p className="text-[10px] sm:text-xs font-bold uppercase tracking-[0.16em] text-[#00629B]">
                    Your student membership
                  </p>
                  <h4 className="mt-0.5 text-sm sm:text-base lg:text-lg font-bold leading-snug text-[#10243A]">
                    A world of technical communities and opportunities
                  </h4>
                </div>

                <div className="mt-3.5 grid grid-cols-3 gap-2 sm:mt-5 sm:gap-3">
                  <div className="flex min-w-0 flex-col items-center justify-center rounded-lg sm:rounded-xl border border-blue-100 bg-white/95 p-2 sm:p-3.5 text-center shadow-2xs">
                    <div className="flex h-8 w-8 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#00629B]">
                      <Layers size={16} className="sm:w-5 sm:h-5" />
                    </div>
                    <div className="w-full min-w-0 mt-1">
                      <p className="text-lg sm:text-2xl font-extrabold leading-none text-[#10243A]">
                        <CountUp value={152} />
                      </p>
                      <p className="mt-1 text-[10px] sm:text-xs font-medium text-[#526477] line-clamp-1">Communities</p>
                    </div>
                  </div>

                  <div className="flex min-w-0 flex-col items-center justify-center rounded-lg sm:rounded-xl border border-cyan-100 bg-white/95 p-2 sm:p-3.5 text-center shadow-2xs">
                    <div className="flex h-8 w-8 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-lg bg-cyan-50 text-cyan-700">
                      <Network size={16} className="sm:w-5 sm:h-5" />
                    </div>
                    <div className="w-full min-w-0 mt-1">
                      <p className="text-lg sm:text-2xl font-extrabold leading-none text-[#10243A]">
                        <CountUp value={7} />
                      </p>
                      <p className="mt-1 text-[10px] sm:text-xs font-medium text-[#526477] line-clamp-1">Councils</p>
                    </div>
                  </div>

                  <div className="flex min-w-0 flex-col items-center justify-center rounded-lg sm:rounded-xl border border-orange-100 bg-white/95 p-2 sm:p-3.5 text-center shadow-2xs">
                    <div className="flex h-8 w-8 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#00629B]">
                      <Users size={16} className="sm:w-5 sm:h-5" />
                    </div>
                    <div className="w-full min-w-0 mt-1">
                      <p className="text-sm sm:text-base font-extrabold leading-tight text-[#10243A]">WIE/SIGHT</p>
                      <p className="mt-1 text-[10px] sm:text-xs font-medium text-[#526477] line-clamp-1">Initiatives</p>
                    </div>
                  </div>
                </div>
              </Pop>
            </div>
            </LiquidSurface>
          </ScrollDepth3D>
        </div>

        {/* SECTION 2: STATISTICS BANNER */}
        <ScrollDepth3D intensity={0.6}>
        <PopGroup className="mt-10 sm:mt-16 grid auto-rows-fr grid-cols-2 items-stretch gap-2.5 sm:gap-4 lg:mt-20 lg:grid-cols-4">
          {statistics.map((stat) => {
            const Icon = stat.icon;

            return (
              <PopItem key={stat.label} className="h-full min-w-0">
              <PeekCard
                className="h-full rounded-2xl sm:rounded-3xl"
                peekData={{
                  type: "IEEE SB Metric",
                  badge: "RNSIT Achievement",
                  title: `${stat.value} ${stat.label}`,
                  subtitle: stat.subtext,
                  counts: [{ label: stat.label, value: stat.value }],
                  description: `${stat.label} represents a cornerstone of IEEE Student Branch RNSIT's legacy: ${stat.subtext}.`,
                }}
              >
              <LiquidSurface className="h-full rounded-2xl sm:rounded-3xl">
              <div
                className={`frosted-block relative h-full min-w-0 overflow-hidden rounded-2xl sm:rounded-3xl border border-[#DCE5EC] bg-white p-3.5 sm:p-6 text-center shadow-[0_8px_24px_rgba(16,36,58,0.05)] transition-colors duration-300 ${stat.borderHover}`}
              >
                <div
                  className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r opacity-0 transition-opacity duration-300 group-hover:opacity-100 ${stat.accentHover}`}
                />

                <div
                  className={`ui-icon-lift mx-auto flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-xl sm:rounded-2xl bg-gradient-to-br text-white shadow-xs ${stat.gradient} ${stat.shadow}`}
                >
                  <Icon size={18} className="sm:w-5 sm:h-5" />
                </div>

                <p className="mt-2.5 text-xl font-extrabold tracking-tight text-[#10243A] sm:mt-4 sm:text-3xl lg:text-4xl">
                  <CountUp value={stat.value} />
                </p>

                <p
                  className={`mt-1 text-[10px] sm:text-xs font-bold uppercase tracking-wider text-[#10243A] transition-colors ${stat.textHover}`}
                >
                  {stat.label}
                </p>

                <p className="mt-1 text-[11px] leading-snug text-[#647588] line-clamp-1 sm:line-clamp-none">
                  {stat.subtext}
                </p>
              </div>
              </LiquidSurface>
              </PeekCard>
              </PopItem>
            );
          })}
        </PopGroup>
        </ScrollDepth3D>

        {/* SECTION 3: THE IEEE JOURNEY CYCLE */}
        <div className="mt-10 sm:mt-16">
          <Pop className="mx-auto max-w-3xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50/80 px-3 py-1 text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-[#00629B]">
              <span>Continuous Growth Framework</span>
            </div>

            <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-[#10243A] sm:text-3xl lg:text-4xl">
              The IEEE Journey Cycle
            </h2>

            <p className="mt-2 text-xs sm:text-sm italic text-[#526477]">
              &ldquo;A continuous journey of learning, connecting, leading, and growing together.&rdquo;
            </p>
          </Pop>

          <PopGroup className="mt-8 sm:mt-12 grid auto-rows-fr grid-cols-2 items-stretch gap-3 sm:gap-5 lg:grid-cols-4">
            {journeySteps.map((step) => {
              const Icon = step.icon;
              return (
                <PopItem key={step.title} className="h-full min-w-0">
                <PeekCard
                  className="h-full rounded-2xl sm:rounded-3xl"
                  peekData={{
                    type: "Journey Step",
                    badge: `Step ${step.number}`,
                    title: `${step.number}. ${step.title}`,
                    subtitle: step.pill,
                    description: step.description,
                  }}
                >
                <LiquidSurface className="h-full rounded-2xl sm:rounded-3xl">
                <div
                  className="frosted-block relative flex h-full min-w-0 flex-col justify-between overflow-hidden rounded-2xl sm:rounded-3xl border border-[#DCE5EC] bg-white p-4 sm:p-6 shadow-xs transition-colors duration-300 group-hover:border-[#00629B]/40"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div
                        className={`ui-icon-lift inline-flex h-9 w-9 sm:h-11 sm:w-11 items-center justify-center rounded-xl sm:rounded-2xl border ${step.accent} shadow-2xs`}
                      >
                        <Icon size={18} className="sm:w-5 sm:h-5" />
                      </div>
                      <span className="text-xl font-black text-slate-200 transition-colors group-hover:text-blue-100 sm:text-2xl lg:text-3xl">
                        {step.number}
                      </span>
                    </div>

                    <div className="mt-3 sm:mt-4 inline-block rounded-full bg-slate-100 px-2.5 py-0.5 text-[10px] sm:text-[11px] font-semibold text-slate-600">
                      {step.pill}
                    </div>

                    <h3 className="mt-1.5 sm:mt-2 text-base sm:text-lg lg:text-xl font-bold text-[#10243A]">
                      {step.title}
                    </h3>

                    <p className="mt-1.5 sm:mt-2 text-xs sm:text-sm leading-relaxed text-[#526477]">
                      {step.description}
                    </p>
                  </div>
                </div>
                </LiquidSurface>
                </PeekCard>
                </PopItem>
              );
            })}
          </PopGroup>
        </div>

        {/* SECTION 4: GLOBAL OPPORTUNITIES — condensed into one panel */}
        <Pop className="mt-10 sm:mt-16">
          <div className="frosted-block rounded-2xl sm:rounded-3xl border border-[#DCE5EC] bg-white p-5 sm:p-7 shadow-xs">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="mt-0 text-xl font-extrabold tracking-tight text-[#10243A] sm:text-2xl lg:text-3xl">
                From RNSIT to the World
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-[#526477] sm:text-sm">
                Start at RNSIT, connect with IEEE members worldwide, and turn your interests into real opportunities.
              </p>
            </div>

            <div className="mt-5 grid gap-2 sm:grid-cols-3 sm:gap-3">
              <div className="rounded-xl border border-blue-100 bg-blue-50/60 p-3 text-center">
                <Network className="mx-auto h-5 w-5 text-[#00629B]" />
                <p className="mt-2 text-xs font-bold text-[#10243A] sm:text-sm">Global Network</p>
                <p className="mt-1 text-[11px] leading-relaxed text-[#647588]">Meet students, researchers, and engineers across 190+ countries.</p>
              </div>
              <div className="rounded-xl border border-cyan-100 bg-cyan-50/60 p-3 text-center">
                <GraduationCap className="mx-auto h-5 w-5 text-[#00629B]" />
                <p className="mt-2 text-xs font-bold text-[#10243A] sm:text-sm">Scholarships & Grants</p>
                <p className="mt-1 text-[11px] leading-relaxed text-[#647588]">Find support for study, research, and conference travel.</p>
              </div>
              <div className="rounded-xl border border-blue-100 bg-blue-50/60 p-3 text-center">
                <Trophy className="mx-auto h-5 w-5 text-[#00629B]" />
                <p className="mt-2 text-xs font-bold text-[#10243A] sm:text-sm">Competitions</p>
                <p className="mt-1 text-[11px] leading-relaxed text-[#647588]">Join IEEEXtreme and other global technical challenges.</p>
              </div>
            </div>

            <p className="mt-3 text-center text-[11px] leading-relaxed text-[#647588] sm:text-xs">
              Explore these opportunities through RNSIT&apos;s 17+ societies, events, and student chapters.
            </p>
          </div>
        </Pop>

        {/* SECTION 5: CLOSING PHILOSOPHY & INVITATION */}
        <ScrollDepth3D className="mt-10 sm:mt-14 text-center" intensity={0.8}>
        <Pop>
          <LiquidSurface lift={false} className="mx-auto max-w-3xl rounded-2xl sm:rounded-3xl">
          <div className="frosted-block rounded-2xl sm:rounded-3xl border border-[#DCE5EC] bg-white p-5 sm:p-8 lg:p-10 shadow-md">
            <h3 className="text-xl font-extrabold tracking-tight text-[#10243A] sm:text-2xl lg:text-3xl">
              &ldquo;The more you put into IEEE, the more you&apos;ll get out of it.&rdquo;
            </h3>

            <p className="mt-2 text-sm sm:text-base font-medium text-[#00629B]">
              Because sometimes... one &ldquo;yes&rdquo; is all it takes to completely change your journey.
            </p>

            <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#526477]">
              Join over 1000+ peers at RNSIT and step onto the global stage. Benefit from technical societies,
              travel grants, prestigious fellowships, and lifelong friendships.
            </p>

            <div className="mt-5 flex flex-wrap justify-center gap-3 sm:mt-6 sm:gap-4">
              <a
                href="https://mail.google.com/mail/?view=cm&fs=1&to=ieeestudentbranchrnsit@gmail.com"
                target="_blank"
                rel="noopener noreferrer"
                className="ui-btn-liquid inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#00629B] via-[#0074B5] to-[#0086CE] px-5 py-2.5 text-xs font-semibold text-white shadow-md shadow-[#00629B]/20 sm:px-7 sm:py-3.5 sm:text-sm"
              >
                <span>Contact Student Branch</span>
                <ExternalLink size={14} className="sm:w-4 sm:h-4" />
              </a>

              <Link
                href="/societies"
                className="ui-btn-secondary inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-2.5 text-xs font-semibold text-[#10243A] shadow-xs hover:bg-slate-50 sm:px-7 sm:py-3.5 sm:text-sm"
              >
                <span>View All Societies</span>
                <ChevronRight size={14} className="sm:w-4 sm:h-4" />
              </Link>
            </div>
          </div>
          </LiquidSurface>
        </Pop>
        </ScrollDepth3D>
      </div>
    </section>
  );
}

export default About;
