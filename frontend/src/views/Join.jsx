"use client";

import { motion } from "framer-motion";
import {
  Globe,
  BookOpen,
  ExternalLink,
  Mail,
  Award,
  Layers,
  Zap,
} from "lucide-react";
import Pop, { PopGroup, PopItem } from "../components/Pop";
import PeekCard from "../components/PeekCard";
import ScrollDepth3D from "../components/ScrollDepth3D";
import LiquidSurface from "../components/LiquidSurface";
import MagneticWrap from "../components/MagneticWrap";

const IEEE_BENEFITS = [
  {
    icon: BookOpen,
    title: "IEEE Xplore Digital Library & Research",
    description:
      "Access over 5 million peer-reviewed technical documents, IEEE standards, transactions, and conference proceedings with substantial member discounts.",
    color: "from-blue-600 to-cyan-500",
    badge: "5M+ Documents",
  },
  {
    icon: Globe,
    title: "Global Professional Network",
    description:
      "Connect with 420,000+ technology leaders, researchers, and peers across 160+ countries, collaborate on IEEE Collabratec, and participate in IEEE Bangalore Section programs.",
    color: "from-sky-600 to-indigo-600",
    badge: "160+ Countries",
  },
  {
    icon: Mail,
    title: "Exclusive @ieee.org Email Alias",
    description:
      "Receive an official Google Workspace @ieee.org email alias, adding recognized professional credibility to your resumes, academic profiles, and published papers.",
    color: "from-blue-600 to-cyan-500",
    badge: "Google Workspace",
  },
  {
    icon: Award,
    title: "Competitions, Hackathons & Scholarships",
    description:
      "Compete exclusively in IEEEXtreme — the world-renowned 24-hour virtual competitive programming challenge — with eligibility for IEEE Foundation travel grants and student awards.",
    color: "from-[#00629B] to-[#29A9E0]",
    badge: "Global Competitions",
  },
  {
    icon: Layers,
    title: "39+ Specialized Technical Societies",
    description:
      "Join specialized societies like IEEE Computer Society, Robotics and Automation (RAS), Communications Society (ComSoc), and Women in Engineering (WIE) at subsidized student rates.",
    color: "from-cyan-600 to-blue-600",
    badge: "Specialized Chapters",
  },
  {
    icon: Zap,
    title: "Conferences & Educational Discounts",
    description:
      "Enjoy up to 80% discounts on registrations for IEEE international conferences, technical workshops, and IEEE Blended Learning certification programs.",
    color: "from-indigo-600 to-violet-600",
    badge: "Up to 80% Off",
  },
];

function Join() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-transparent px-6 pt-28 pb-20 sm:px-8 sm:pt-32 lg:px-12">
      {/* Subtle blue background glows */}
      <div className="pointer-events-none absolute -left-40 top-20 h-[480px] w-[480px] rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.15)_0%,rgba(2,132,199,0.08)_40%,transparent_70%)] blur-[75px]" />
      <div className="pointer-events-none absolute -right-40 bottom-20 h-[460px] w-[460px] rounded-full bg-[radial-gradient(circle,rgba(41,169,224,0.12)_0%,rgba(0,98,155,0.06)_40%,transparent_70%)] blur-[75px]" />

      <div className="relative mx-auto max-w-7xl">
        {/* =========================
            HEADER
        ========================== */}
        <div className="mx-auto max-w-3xl text-center">
          <Pop delay={0}>
          <h1 className="text-4xl font-bold tracking-tight text-[#10243A] sm:text-5xl lg:text-6xl">
            Join the IEEE{" "}
            <span className="text-liquid-shimmer bg-gradient-to-r from-[#00629B] via-[#0284C7] to-[#29A9E0] bg-clip-text text-transparent">
              Global Community
            </span>
          </h1>
          </Pop>

          <Pop delay={0.1}>
          <p className="mt-5 text-lg leading-8 text-[#526477]">
            Step into the world&apos;s largest technical professional organization. Gain access to
            IEEE Xplore, distinguished lecture series, flagship student hackathons, international
            scholarships, and career networks.
          </p>
          </Pop>
        </div>

        {/* =========================
            OFFICIAL PORTALS ACTION CARD
        ========================== */}
        <ScrollDepth3D className="mt-12" intensity={0.85}>
        <LiquidSurface lift={false} className="rounded-3xl">
        <Pop delay={0.15} className="overflow-hidden rounded-3xl border border-[#00629B]/25 bg-gradient-to-br from-[#10243A] via-[#0B3A60] to-[#00629B] p-6 text-white shadow-xl sm:p-10">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold backdrop-blur-md">
                <span>Official Global IEEE Registration</span>
              </span>
              <h2 className="mt-3 text-2xl font-extrabold sm:text-3xl">
                Ready to Become an IEEE Member?
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-blue-100 sm:text-base">
                Register directly on the official IEEE global portal to receive your unique{" "}
                <strong>IEEE Member Number</strong>, get your <strong>@ieee.org</strong> email
                address, and access worldwide member privileges.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row shrink-0">
              <MagneticWrap>
              <a
                href="https://www.ieee.org/membership/join/index.html"
                target="_blank"
                rel="noopener noreferrer"
                className="ui-btn-liquid inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#00629B] via-[#0284C7] to-[#29A9E0] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-500/30 hover:brightness-110"
              >
                <span>Join IEEE (ieee.org)</span>
                <ExternalLink size={16} />
              </a>
              </MagneticWrap>

              <MagneticWrap>
              <a
                href="https://ieeebangalore.org/"
                target="_blank"
                rel="noopener noreferrer"
                className="ui-btn-secondary inline-flex items-center justify-center gap-2 rounded-2xl border border-white/30 bg-white/10 px-5 py-3.5 text-sm font-semibold text-white backdrop-blur-md hover:bg-white/20"
              >
                <span>IEEE Bangalore Section</span>
                <ExternalLink size={15} />
              </a>
              </MagneticWrap>
            </div>
          </div>
        </Pop>
        </LiquidSurface>
        </ScrollDepth3D>

        {/* =========================
            BENEFITS GRID
        ========================== */}
        <div className="mt-16">
          <Pop className="text-center">
            <span className="text-xs font-bold uppercase tracking-wider text-[#00629B]">
              Member Privileges
            </span>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#10243A] sm:text-3xl">
              Benefits of IEEE Membership
            </h2>
            <p className="mx-auto mt-2 max-w-2xl text-sm text-[#526477]">
              From research papers to worldwide competitions and industry recognition, explore what
              IEEE membership offers you.
            </p>
          </Pop>

          <ScrollDepth3D intensity={0.55}>
          <PopGroup className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {IEEE_BENEFITS.map((benefit) => {
              const Icon = benefit.icon;
              return (
                <PopItem key={benefit.title}>
                <PeekCard
                  className="h-full rounded-2xl"
                  peekData={{
                    type: "IEEE Membership Benefit",
                    badge: benefit.badge,
                    title: benefit.title,
                    subtitle: "Global IEEE Privilege",
                    description: benefit.description,
                    meta: [
                      { icon: "shield", label: "Benefit Category", value: benefit.badge },
                      { icon: "globe", label: "Scope", value: "Worldwide IEEE Membership" },
                    ],
                    links: [
                      { label: "Join IEEE Portal", href: "https://www.ieee.org/membership/join/index.html", external: true },
                    ],
                  }}
                >
                <LiquidSurface className="h-full rounded-2xl">
                <div
                  className="frosted-block flex h-full flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs transition-colors duration-300 group-hover:border-[#00629B]/40"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <div
                        className={`ui-icon-lift flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${benefit.color} text-white shadow-md`}
                      >
                        <Icon size={22} />
                      </div>
                      <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-slate-600">
                        {benefit.badge}
                      </span>
                    </div>

                    <h3 className="mt-4 text-base font-bold text-[#10243A] transition-colors group-hover:text-[#00629B]">
                      {benefit.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#526477]">
                      {benefit.description}
                    </p>
                  </div>

                  <div className="mt-5 border-t border-slate-100 pt-3">
                    <span className="text-[11px] font-semibold text-[#00629B]">
                      Official IEEE Benefit
                    </span>
                  </div>
                </div>
                </LiquidSurface>
                </PeekCard>
                </PopItem>
              );
            })}
          </PopGroup>
          </ScrollDepth3D>
        </div>

        {/* =========================
            QUESTIONS / CONTACT FOOTER
        ========================== */}
        <Pop className="mt-16 text-center">
          <p className="text-sm text-[#526477]">
            Have questions about joining or getting involved with IEEE SB RNSIT?{" "}
            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=ieeestudentbranchrnsit@gmail.com"
              target="_blank"
              rel="noreferrer"
              className="ui-link-underline font-semibold text-[#00629B]"
            >
              Email us at ieeestudentbranchrnsit@gmail.com
            </a>
          </p>
        </Pop>
      </div>
    </section>
  );
}

export default Join;
