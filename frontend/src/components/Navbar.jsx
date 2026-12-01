"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useScroll,
  useMotionValueEvent,
  useReducedMotion,
  useAnimationControls,
} from "framer-motion";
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
  const navControls = useAnimationControls();

  const menuOpenRef = useRef(false);
  const hiddenRef = useRef(false);

  useEffect(() => {
    menuOpenRef.current = menuOpen;

    // Keep the navigation visible while the mobile drawer is open.
    if (menuOpen) {
      hiddenRef.current = false;
      setHidden(false);
      navControls.start({
        y: 0,
        opacity: 1,
        transition: {
          duration: shouldReduce ? 0.12 : 0.28,
          ease: [0.22, 1, 0.36, 1],
        },
      });
    }
  }, [menuOpen, navControls, shouldReduce]);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    const delta = latest - previous;

    setScrolled((current) => {
      const next = latest > 24;
      return current === next ? current : next;
    });

    if (menuOpenRef.current) return;

    const showNavbar = () => {
      if (!hiddenRef.current) return;

      hiddenRef.current = false;
      setHidden(false);
      navControls.start({
        y: 0,
        opacity: 1,
        transition: {
          duration: shouldReduce ? 0.12 : 0.34,
          ease: [0.16, 1, 0.3, 1],
        },
      });
    };

    const hideNavbar = () => {
      if (hiddenRef.current) return;

      hiddenRef.current = true;
      setHidden(true);
      navControls.start({
        y: "-110%",
        opacity: 0,
        transition: {
          duration: shouldReduce ? 0.12 : 0.3,
          ease: [0.4, 0, 1, 1],
        },
      });
    };

    // Hide as soon as downward scrolling begins. A tiny 0.5px dead
    // zone filters sub-pixel noise without adding a noticeable delay.
    if (latest <= 8) {
      showNavbar();
    } else if (delta > 0.5) {
      hideNavbar();
    } else if (delta < -0.5) {
      showNavbar();
    }
  });

  useEffect(() => {
    setMenuOpen(false);
    menuOpenRef.current = false;
    hiddenRef.current = false;
    setHidden(false);
    navControls.set({ y: 0, opacity: 1 });
  }, [pathname, navControls]);

  return (
    <header
      className="pointer-events-none fixed top-0 left-0 right-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4"
    >
      {/* Floating frosted-glass navigation dock */}
      <motion.div
        initial={false}
        animate={navControls}
        style={{
          transformOrigin: "center top",
          pointerEvents: hidden ? "none" : "auto",
          willChange: "transform, opacity",
        }}
        className={`nav-floating-dock relative mx-auto max-w-6xl overflow-hidden rounded-full border will-change-transform transition-[background-color,border-color,box-shadow,backdrop-filter] duration-500 ease-out ${
          scrolled
            ? "border-[#B9E2F5]/80 bg-white/90 shadow-[0_18px_48px_-12px_rgba(0,98,155,0.18),0_4px_16px_-4px_rgba(16,36,58,0.08)] backdrop-blur-2xl"
            : "border-white/85 bg-white/74 shadow-[0_12px_36px_-10px_rgba(16,36,58,0.11),0_2px_10px_-2px_rgba(0,98,155,0.06)] backdrop-blur-xl"
        }`}
      >
        <div
          aria-hidden="true"
          className="ui-accent-bar pointer-events-none absolute inset-x-10 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#29A9E0]/55 to-transparent"
        />

        <nav className="relative flex h-[56px] items-center justify-between gap-3 px-4 sm:h-[62px] sm:px-5 lg:h-[66px] lg:px-6">
          {/* IEEE + RNSIT branding */}
          <Link
            href="/"
            onClick={() => setMenuOpen(false)}
            className="group flex min-w-0 shrink items-center gap-2 transition-opacity duration-200 hover:opacity-90 sm:gap-2.5 lg:gap-3"
          >
            <img
              src="/assets/ieee-rnsit-sb-logo-black.png"
              alt="IEEE RNSIT Student Branch"
              className="h-auto w-[108px] object-contain sm:w-[128px] lg:w-[148px] xl:w-[162px]"
            />

            <div className="h-5 w-px shrink-0 bg-[#DCE5EC] sm:h-6" />

            <img
              src="/assets/rnsit-logo.png"
              alt="RNS Institute of Technology"
              className="h-auto w-[74px] object-contain transition-transform duration-200 group-hover:scale-[1.02] sm:w-[88px] lg:w-[100px] xl:w-[110px]"
            />
          </Link>

          {/* Desktop navigation */}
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

          {/* Join IEEE CTA */}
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

          {/* Mobile menu toggle */}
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

      {/* Mobile navigation drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-navigation"
            initial={shouldReduce ? { opacity: 0 } : { opacity: 0, y: -10, scale: 0.98 }}
            animate={shouldReduce ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
            exit={shouldReduce ? { opacity: 0 } : { opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="nav-floating-dock pointer-events-auto mx-auto mt-2.5 max-w-6xl overflow-hidden rounded-3xl border border-white/85 bg-white/90 px-4 py-4 shadow-[0_24px_60px_-12px_rgba(16,36,58,0.18)] backdrop-blur-2xl xl:hidden"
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
