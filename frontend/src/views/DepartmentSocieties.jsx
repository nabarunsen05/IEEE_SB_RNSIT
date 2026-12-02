"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  GraduationCap,
  Layers,
  ChevronRight,
  BrainCircuit,
  MonitorSmartphone,
  Binary,
  Bot,
  ShieldCheck,
  Satellite,
  Aperture,
  Radar,
  HeartHandshake,
  Stethoscope,
  Activity,
  CircuitBoard,
  Car,
  Zap,
  Rocket,
  Briefcase,
  Factory,
  Scale,
  Navigation,
  Building2,
} from "lucide-react";
import { departmentsInfo, societies } from "../data/societiesData";
import Pop, { PopGroup, PopItem } from "../components/Pop";
import TiltCard from "../components/TiltCard";
import PeekCard from "../components/PeekCard";
import ScrollDepth3D from "../components/ScrollDepth3D";
import LiquidSurface from "../components/LiquidSurface";

// Map icon string names to actual Lucide components
const iconMap = {
  BrainCircuit,
  MonitorSmartphone,
  Binary,
  Bot,
  ShieldCheck,
  GraduationCap,
  Satellite,
  Aperture,
  Radar,
  HeartHandshake,
  Stethoscope,
  Activity,
  CircuitBoard,
  Car,
  Zap,
  Rocket,
  Briefcase,
  Factory,
  Scale,
  Navigation,
};

export default function DepartmentSocieties({ deptCode }) {
  const normalizedCode = (deptCode || "").toUpperCase();
  const department = departmentsInfo[normalizedCode];

  // Get all societies for this specific department
  const deptSocieties = societies.filter((s) => s.department === normalizedCode);

  if (!department) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center px-4 text-center">
        <h1 className="text-2xl font-bold text-[#10243A]">Department Not Found</h1>
        <p className="mt-2 text-sm text-slate-500">
          The requested department &ldquo;{deptCode}&rdquo; could not be found.
        </p>
        <Link
          href="/societies"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#00629B] px-6 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-[#004F7D] transition"
        >
          <ArrowLeft size={16} />
          <span>Back to All Departments</span>
        </Link>
      </div>
    );
  }

  return (
    <section className="relative min-h-screen overflow-hidden bg-transparent px-4 pb-24 pt-32 sm:px-6 sm:pt-36 lg:px-12">
      {/* Background ambient glow */}
      <div className="pointer-events-none absolute -right-32 top-10 h-[480px] w-[480px] rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.14)_0%,rgba(2,132,199,0.07)_40%,transparent_70%)] blur-[75px]" />
      <div className="pointer-events-none absolute -left-40 bottom-10 h-[460px] w-[460px] rounded-full bg-[radial-gradient(circle,rgba(41,169,224,0.11)_0%,rgba(0,98,155,0.06)_40%,transparent_70%)] blur-[75px]" />

      <div className="relative mx-auto max-w-7xl">
        {/* =========================================
            BREADCRUMB & BACK BUTTON
        ========================================== */}
        <Pop className="mb-8 flex items-center justify-between">
          <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }} style={{ display: "inline-flex" }}>
          <Link
            href="/societies"
            className="group inline-flex items-center gap-2 rounded-full border border-slate-200/90 bg-white/90 px-4 py-2 text-xs font-semibold text-slate-700 shadow-2xs backdrop-blur-sm transition-all hover:border-[#00629B]/40 hover:bg-[#E6F4FB] hover:text-[#00629B]"
          >
            <ArrowLeft size={14} className="transition-transform group-hover:-translate-x-1" />
            <span>Back to All Departments</span>
          </Link>
          </motion.div>

          <div className="hidden items-center gap-2 text-xs font-medium text-slate-400 sm:flex">
            <Link href="/societies" className="hover:text-[#00629B] transition-colors">
              Societies
            </Link>
            <ChevronRight size={13} />
            <span className="font-semibold text-[#00629B]">{department.code}</span>
          </div>
        </Pop>

        {/* =========================================
            DEPARTMENT HEADER BANNER
        ========================================== */}
        <ScrollDepth3D intensity={0.75}>
        <LiquidSurface lift={false} className="rounded-3xl">
        <Pop className="frosted-block overflow-hidden rounded-3xl border border-[#DCE5EC] bg-white shadow-[0_12px_40px_rgba(16,36,58,0.07)]">
          <div className="ui-accent-bar h-1.5 w-full bg-gradient-to-r from-[#00629B] via-[#0284C7] to-[#29A9E0]" />

          <div className="bg-gradient-to-r from-slate-50/90 via-white to-sky-50/50 p-6 sm:p-10">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex items-start gap-5">
                {/* Department Code Badge */}
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#00629B] to-[#0284C7] font-bold text-white shadow-md shadow-[#00629B]/30">
                  <span className="text-xl font-extrabold tracking-wide">{department.code}</span>
                </div>

                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-slate-700">
                      <Layers size={13} className="text-[#00629B]" />
                      <span>
                        {deptSocieties.length} {deptSocieties.length === 1 ? "Chapter" : "Chapters"}
                      </span>
                    </span>
                  </div>

                  <h1 className="mt-3 text-2xl font-bold leading-tight tracking-tight text-[#10243A] sm:text-3xl lg:text-4xl">
                    {department.name}
                  </h1>

                  <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#526477] sm:text-base">
                    {department.description}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Pop>
        </LiquidSurface>
        </ScrollDepth3D>

        {/* =========================================
            SOCIETY CHAPTERS LIST
        ========================================== */}
        <div className="mt-10">
          <Pop className="mb-6 flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold text-[#10243A]">
                Active IEEE Chapters in {department.code}
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                Specialized student chapters guided by departmental faculty mentors
              </p>
            </div>
            <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
              {deptSocieties.length} Total
            </span>
          </Pop>

          <PopGroup className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {deptSocieties.map((society) => {
              const IconComponent = iconMap[society.icon] || Building2;
              return (
                <PopItem key={society.name}>
                <PeekCard
                  className="h-full rounded-2xl"
                  peekData={{
                    type: "IEEE Society Chapter",
                    badge: department.code,
                    title: society.name,
                    subtitle: department.name,
                    image: society.logo || undefined,
                    isLogo: Boolean(society.logo),
                    description: society.about,
                    meta: [
                      { icon: "graduation", label: "Faculty Advisor", value: society.advisor },
                      { icon: "layers", label: "Department", value: department.shortName },
                    ],
                    tagsLabel: "Focus Areas",
                    tags: society.focusAreas,
                    href: `/societies/${normalizedCode.toLowerCase()}/${society.slug}`,
                    openLabel: "Open full page",
                  }}
                >
                <TiltCard className="h-full rounded-2xl">
                <Link
                  href={`/societies/${normalizedCode.toLowerCase()}/${society.slug}`}
                  className="frosted-block flex h-full flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs transition-[border-color] duration-300 group-hover:border-[#00629B]/40"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <div className="society-icon-wrap flex h-12 w-12 items-center justify-center rounded-xl border border-sky-200/70 bg-gradient-to-br from-[#E6F4FB] to-sky-100 text-[#00629B]">
                        {society.logo ? (
                          <Image
                            src={society.logo}
                            alt={`${society.name} logo`}
                            width={500}
                            height={213}
                            className="h-8 w-12 object-contain"
                          />
                        ) : (
                          <IconComponent size={22} className="text-[#00629B]" />
                        )}
                      </div>
                    </div>

                    <h3 className="mt-5 text-lg font-bold leading-snug text-[#10243A] transition-colors duration-200 group-hover:text-[#00629B]">
                      {society.name}
                    </h3>
                  </div>

                  <div className="mt-6 border-t border-slate-100 pt-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-slate-50 text-[#00629B]">
                        <GraduationCap size={16} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <span className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                          Faculty Advisor
                        </span>
                        <span className="block truncate text-sm font-semibold text-[#10243A]">
                          {society.advisor}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Click affordance arrow */}
                  <div className="mt-4 flex items-center gap-1.5 text-xs font-semibold text-[#00629B] opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <span>View Details</span>
                    <ChevronRight size={14} />
                  </div>
                </Link>
                </TiltCard>
                </PeekCard>
                </PopItem>
              );
            })}
          </PopGroup>
        </div>

        {/* Back to All Societies */}
        <Pop className="mt-14 flex items-center justify-center">
          <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }} style={{ display: "inline-flex" }}>
          <Link
            href="/societies"
            className="group inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-700 shadow-sm transition-all hover:border-[#00629B]/40 hover:bg-[#E6F4FB] hover:text-[#00629B]"
          >
            <ArrowLeft size={16} className="transition-transform group-hover:-translate-x-1" />
            <span>Back to All Societies</span>
          </Link>
          </motion.div>
        </Pop>
      </div>
    </section>
  );
}
