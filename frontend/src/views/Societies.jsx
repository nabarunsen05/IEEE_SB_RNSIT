"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import {
  Search,
  X,
  ArrowRight,
  BookOpen,
} from "lucide-react";
import { societies, departmentsInfo } from "../data/societiesData";
import Pop, { PopGroup, PopItem } from "../components/Pop";
import TiltCard from "../components/TiltCard";
import PeekCard from "../components/PeekCard";
import ScrollDepth3D from "../components/ScrollDepth3D";

export default function Societies() {
  const [searchQuery, setSearchQuery] = useState("");

  // Group societies into department-specific blocks.
  const departmentGroups = useMemo(() => {
    const deptCodes = Object.keys(departmentsInfo);

    return deptCodes
      .map((code) => {
        const info = departmentsInfo[code];
        const deptSocieties = societies.filter((s) => s.department === code);

        return {
          ...info,
          societies: deptSocieties,
        };
      })
      .filter((dept) => dept.societies.length > 0);
  }, []);

  // Filter department blocks based on search query.
  const filteredDepartments = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return departmentGroups;

    return departmentGroups
      .map((dept) => {
        const matchingSocieties = dept.societies.filter(
          (s) =>
            s.name.toLowerCase().includes(q) ||
            s.advisor.toLowerCase().includes(q) ||
            s.department.toLowerCase().includes(q) ||
            dept.name.toLowerCase().includes(q) ||
            dept.shortName.toLowerCase().includes(q)
        );

        const matchesDepartment =
          dept.name.toLowerCase().includes(q) ||
          dept.shortName.toLowerCase().includes(q) ||
          dept.code.toLowerCase().includes(q);

        return {
          ...dept,
          societies: matchesDepartment ? dept.societies : matchingSocieties,
          matchCount: matchingSocieties.length,
        };
      })
      .filter((dept) => dept.societies.length > 0);
  }, [departmentGroups, searchQuery]);

  return (
    <section className="relative min-h-screen overflow-hidden bg-transparent px-4 pb-24 pt-32 sm:px-6 sm:pt-36 lg:px-12">
      {/* Background ambient glow */}
      <div className="pointer-events-none absolute -right-32 top-10 h-[480px] w-[480px] rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.14)_0%,rgba(2,132,199,0.07)_40%,transparent_70%)] blur-[75px]" />
      <div className="pointer-events-none absolute -left-40 bottom-10 h-[460px] w-[460px] rounded-full bg-[radial-gradient(circle,rgba(41,169,224,0.11)_0%,rgba(0,98,155,0.06)_40%,transparent_70%)] blur-[75px]" />

      <div className="relative mx-auto max-w-7xl">
        {/* Header and hero description */}
        <div className="max-w-3xl">
          <Pop delay={0}>
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#00629B]/20 bg-gradient-to-r from-[#E6F4FB] via-white to-[#FFF4EC] px-3.5 py-1.5 text-xs font-semibold text-[#00629B] shadow-2xs">
            <span>{societies.length} Chapters Across {departmentGroups.length} Departments</span>
          </div>
          <h1 className="text-4xl font-bold leading-tight tracking-tight text-[#10243A] sm:text-5xl lg:text-6xl">
            IEEE Societies at{" "}
            <span className="text-liquid-shimmer bg-gradient-to-r from-[#00629B] via-[#0284C7] to-[#29A9E0] bg-clip-text text-transparent">
              RNSIT
            </span>
          </h1>
          </Pop>

          <Pop delay={0.1}>
          <p className="mt-4 text-base leading-7 text-[#526477] sm:text-lg sm:leading-8">
            Select any department block below to open its dedicated page and view all active
            society chapters, specialized domains, and faculty advisors for that department.
          </p>
          </Pop>
        </div>

        {/* Search controls */}
        <ScrollDepth3D intensity={0.65}>
        <Pop delay={0.15} className="frosted-block mt-8 rounded-2xl border border-[#DCE5EC] bg-white/90 p-4 shadow-2xs backdrop-blur-sm sm:p-5">
          <div className="relative">
            <Search
              size={18}
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by society name, faculty advisor, or department..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-2.5 pl-10 pr-10 text-sm text-[#10243A] placeholder-slate-400 transition focus:border-[#00629B] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#00629B]/20"
              aria-label="Search societies"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
                aria-label="Clear search"
              >
                <X size={15} />
              </button>
            )}
          </div>
        </Pop>
        </ScrollDepth3D>

        {/* Department blocks */}
        <div className="mt-10">
          <Pop className="mb-6">
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500">
              Societies by Department
            </h2>
          </Pop>

          {filteredDepartments.length === 0 ? (
            <Pop className="rounded-3xl border border-dashed border-slate-300 bg-white/70 p-12 text-center">
              <BookOpen size={40} className="mx-auto text-slate-400" />
              <h3 className="mt-4 text-lg font-bold text-[#10243A]">
                No departments or societies found
              </h3>
              <p className="mt-2 text-sm text-slate-500">
                No results matched your search &ldquo;{searchQuery}&rdquo;.
              </p>
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="ui-btn-liquid mt-5 rounded-full bg-[#00629B] px-5 py-2 text-xs font-semibold text-white shadow-sm hover:bg-[#004F7D]"
              >
                Reset Search
              </button>
            </Pop>
          ) : (
            <PopGroup className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {filteredDepartments.map((dept) => (
                <PopItem key={dept.code}>
                <PeekCard
                  className="h-full rounded-3xl"
                  peekData={{
                    type: "Academic Department",
                    badge: dept.code,
                    status: `${dept.societies.length} ${dept.societies.length === 1 ? "Chapter" : "Chapters"}`,
                    statusTone: "blue",
                    title: dept.name,
                    subtitle: dept.shortName,
                    description: dept.description,
                    counts: [{ label: "Active Chapters", value: dept.societies.length }],
                    tagsLabel: "Active IEEE Societies",
                    tags: dept.societies.map((s) => s.name),
                    href: `/societies/${dept.code.toLowerCase()}`,
                    openLabel: `Open ${dept.code} Societies`,
                  }}
                >
                <TiltCard className="h-full rounded-3xl">
                <Link
                  href={`/societies/${dept.code.toLowerCase()}`}
                  className="frosted-block relative flex h-full flex-col justify-between rounded-3xl border border-[#DCE5EC] bg-white p-6 shadow-xs transition-[border-color] duration-300 group-hover:border-[#00629B]/40"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <div className="ui-icon-lift flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#00629B] to-[#0284C7] font-bold text-white shadow-sm shadow-[#00629B]/30">
                        <span className="text-base font-extrabold tracking-wide">
                          {dept.code}
                        </span>
                      </div>
                    </div>

                    <h3 className="mt-5 text-xl font-bold leading-snug text-[#10243A] transition-colors duration-200 group-hover:text-[#00629B]">
                      {dept.name}
                    </h3>

                    <p className="mt-2.5 text-xs leading-relaxed text-[#526477]">
                      {dept.description}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-3.5 text-xs font-semibold text-[#00629B]">
                    <span>View {dept.code} Societies</span>
                    <div className="flex h-7 w-7 items-center justify-center rounded-full bg-sky-50 text-[#00629B] transition-transform duration-300 group-hover:translate-x-1 group-hover:bg-[#00629B] group-hover:text-white">
                      <ArrowRight size={13} />
                    </div>
                  </div>
                </Link>
                </TiltCard>
                </PeekCard>
                </PopItem>
              ))}
            </PopGroup>
          )}
        </div>
      </div>
    </section>
  );
}
