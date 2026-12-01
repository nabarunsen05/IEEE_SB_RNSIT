"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useMotionValueEvent, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import MagneticWrap from "./MagneticWrap";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Events", href: "/events" },
  { name: "Societies", href: "/societies" },
  { name: "Team", href: "/team" },
];

function isLinkActive(pathname, href) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const { scrollY } = useScroll();
  const shouldReduce = useReducedMotion();

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    const isNowScrolled = latest > 24;
    setScrolled((prev) => (prev === isNowScrolled ? prev : isNowScrolled));

    if (menuOpen) {
      setHidden((prev) => (prev ? false : prev));
      return;
    }

    if (latest > previous && latest > 96) {
      setHidden((prev) => (prev ? prev : true));
    } else if (latest < previous) {
      setHidden((prev) => (prev ? false : prev));
    }
  });

  useEffect(() => {
    setMenuOpen(false);
    setHidden(false);
  }, [pathname]);

  return (
    <header
      style={{ perspective: 1000 }}
      className="pointer-events-none fixed top-0 left-0 right-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4"
    >
      {/* Floating Frosted-Glass Pill Dock with kinetic 3D hide/reveal animation */}
      <motion.div
        animate={
          shouldReduce
            ? { opacity: hidden ? 0 : 1 }
            : hidden
            ? {
                y: -92,
                scale: 0.93,
                rotateX: -14,
                opacity: 0,
                transition: { duration: 0.34, ease: [0.32, 0.72, 0, 1] },
              }
            : {
                y: 0,
                scale: 1,
                rotateX: 0,
                opacity: 1,
                transition: { type: "spring", stiffness: 280, damping: 24, mass: 0.75 },
              }
        }
        style={{
          transformOrigin: "center top",
          pointerEvents: hidden ? "none" : "auto",
        }}
        className={`nav-floating-dock relative mx-auto max-w-6xl overflow-hidden rounded-full border will-change-transform transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled
            ? "border-[#B9E2F5]/80 bg-white/84 shadow-[0_18px_48px_-12px_rgba(0,98,155,0.18),0_4px_16px_-4px_rgba(16,36,58,0.08)]"
            : "border-white/85 bg-white/74 shadow-[0_12px_36px_-10px_rgba(16,36,58,0.11),0_2px_10px_-2px_rgba(0,98,155,0.06)]"
        }`}
      >
        {/* Subtle luminous top rim highlight */}
        <div
          aria-hidden="true"
          className="ui-accent-bar pointer-events-none absolute inset-x-10 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#29A9E0]/55 to-transparent"
        />

        <nav className="relative flex h-[56px] sm:h-[62px] lg:h-[66px] items-center justify-between gap-3 px-4 sm:px-5 lg:px-6">
          {/* Left: IEEE + RNSIT Branding */}
          <Link
            href="/"
            onClick={() => setMenuOpen(false)}
            className="group flex min-w-0 shrink items-center gap-2 sm:gap-2.5 lg:gap-3 transition-opacity duration-200 hover:opacity-90"
          >
            <img
              src="/assets/ieee-rnsit-sb-logo-black.png"
              alt="IEEE RNSIT Student Branch"
              className="h-auto w-[108px] sm:w-[128px] lg:w-[148px] xl:w-[162px] object-contain"
            />

            <div className="h-5 sm:h-6 w-px shrink-0 bg-[#DCE5EC]" />

            <img
              src="/assets/rnsit-logo.png"
              alt="RNS Institute of Technology"
              className="h-auto w-[74px] sm:w-[88px] lg:w-[100px] xl:w-[110px] object-contain transition-transform duration-200 group-hover:scale-[1.02]"
            />
          </Link>

          {/* Center: Recessed Frosted Navigation Track */}
          <div className="hidden items-center xl:flex">
            <div className="flex items-center gap-1 rounded-full border border-[#DCE5EC]/85 bg-[#F0F9FF]/75 p-1 shadow-[inset_0_1px_2px_rgba(16,36,58,0.04)] backdrop-blur-md">
              {navLinks.map((link) => {
                const active = isLinkActive(pathname, link.href);

                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    className={`relative whitespace-nowrap rounded-full px-3.5 py-1.5 text-[13px] font-semibold tracking-tight transition-colors duration-200 ${
                      active
                        ? "text-[#00629B]"
                        : "text-[#526477] hover:text-[#10243A]"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId={shouldReduce ? undefined : "navbar-liquid-pill"}
                        transition={{ type: "spring", stiffness: 360, damping: 28 }}
                        className="pointer-events-none absolute inset-0 rounded-full border border-[#B9E2F5]/90 bg-white shadow-[0_3px_12px_-2px_rgba(0,98,155,0.16)]"
                        aria-hidden="true"
                      />
                    )}
                    <span className="relative z-10">{link.name}</span>
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Right: Magnetic Liquid Join IEEE CTA */}
          <div className="hidden items-center xl:flex">
            <MagneticWrap strength={0.14}>
              <Link
                href="/join"
                className="ui-btn-liquid group flex shrink-0 items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-[#00629B] via-[#0074B5] to-[#0086CE] px-4.5 py-2 text-[13px] font-semibold text-white shadow-[0_6px_20px_-4px_rgba(0,98,155,0.4)] hover:from-[#004F7D] hover:to-[#0074B5]"
              >
                <span>Join IEEE</span>
                <ArrowUpRight
                  size={15}
                  className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>
            </MagneticWrap>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            className="relative z-[60] inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#DCE5EC]/80 bg-white/80 text-[#10243A] shadow-2xs transition hover:border-[#B9E2F5] hover:bg-[#E6F4FB]/70 hover:text-[#00629B] active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00629B] xl:hidden"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </nav>
      </motion.div>

      {/* Floating Frosted-Glass Mobile Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-navigation"
            initial={shouldReduce ? { opacity: 0 } : { opacity: 0, y: -10, scale: 0.98 }}
            animate={shouldReduce ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
            exit={shouldReduce ? { opacity: 0 } : { opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="nav-floating-dock pointer-events-auto mx-auto mt-2.5 max-w-6xl overflow-hidden rounded-3xl border border-white/85 bg-white/90 px-4 py-4 shadow-[0_24px_60px_-12px_rgba(16,36,58,0.18)] xl:hidden"
          >
            <div className="flex flex-col gap-1.5">
              {navLinks.map((link) => {
                const active = isLinkActive(pathname, link.href);

                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className={`rounded-2xl px-4 py-2.5 text-sm font-semibold transition-colors ${
                      active
                        ? "border border-[#B9E2F5] bg-[#E6F4FB]/85 text-[#00629B] shadow-2xs"
                        : "text-[#526477] hover:bg-[#F0F9FF] hover:text-[#00629B]"
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}

              <Link
                href="/join"
                onClick={() => setMenuOpen(false)}
                className="ui-btn-liquid mt-2 flex items-center justify-center gap-1.5 rounded-2xl bg-gradient-to-r from-[#00629B] via-[#0074B5] to-[#0086CE] px-4 py-3 text-sm font-semibold text-white shadow-md hover:from-[#004F7D] hover:to-[#0074B5]"
              >
                <span>Join IEEE</span>
                <ArrowUpRight size={16} />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
