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
  useMotionValue,
  useSpring,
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

const menuContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.075,
      delayChildren: 0.12,
    },
  },
};

const menuItem = {
  hidden: { opacity: 0, y: 8 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [pillVisible, setPillVisible] = useState(false);

  const pathname = usePathname();
  const { scrollY } = useScroll();
  const shouldReduce = useReducedMotion();

  // Pointer movement updates MotionValues directly, avoiding React re-renders.
  const navContainerRef = useRef(null);
  const linkRefs = useRef({});
  const pillX = useMotionValue(0);
  const pillY = useMotionValue(0);
  const pillWidth = useMotionValue(0);
  const pillHeight = useMotionValue(0);

  // Fast, controlled spring: fluid movement without a noticeable trailing delay.
  const springConfig = { stiffness: 620, damping: 42, mass: 0.48 };
  const smoothX = useSpring(pillX, springConfig);
  const smoothY = useSpring(pillY, springConfig);
  const smoothWidth = useSpring(pillWidth, springConfig);
  const smoothHeight = useSpring(pillHeight, springConfig);

  const movePillTo = (href) => {
    const container = navContainerRef.current;
    const target = linkRefs.current[href];
    if (!container || !target) return;

    const containerRect = container.getBoundingClientRect();
    const targetRect = target.getBoundingClientRect();

    // Convert viewport measurements back into the navbar's unscaled local
    // coordinate space so the pill remains aligned while the dock shrinks.
    const scale = scrolled ? 0.975 : 1;
    pillX.set((targetRect.left - containerRect.left) / scale);
    pillY.set((targetRect.top - containerRect.top) / scale);
    pillWidth.set(targetRect.width / scale);
    pillHeight.set(targetRect.height / scale);
    setPillVisible(true);
  };

  const returnPillToActive = () => {
    const activeLink = navLinks.find((link) => isLinkActive(pathname, link.href));
    if (activeLink) movePillTo(activeLink.href);
  };

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled((current) => {
      const next = latest > 24;
      return current === next ? current : next;
    });
  });

  useEffect(() => {
    setMenuOpen(false);
    const frame = requestAnimationFrame(() => returnPillToActive());
    return () => cancelAnimationFrame(frame);
  }, [pathname]);

  const entranceTransition = shouldReduce
    ? { duration: 0.01 }
    : { duration: 0.7, ease: [0.22, 1, 0.36, 1] };

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
      <motion.div
        initial={shouldReduce ? false : { y: -22, opacity: 0, scale: 0.985 }}
        animate={{
          y: 0,
          opacity: 1,
          scale: scrolled ? 0.975 : 1,
        }}
        transition={entranceTransition}
        style={{ transformOrigin: "center top", pointerEvents: "auto" }}
        className={`nav-floating-dock relative mx-auto max-w-6xl overflow-hidden rounded-full border transition-[background-color,border-color,box-shadow,backdrop-filter] duration-500 ease-out ${
          scrolled
            ? "border-[#B9E2F5]/90 bg-white/95 shadow-[0_22px_58px_-14px_rgba(0,98,155,0.22),0_6px_18px_-5px_rgba(16,36,58,0.10),inset_0_1px_0_rgba(255,255,255,0.95)] backdrop-blur-2xl"
            : "border-white/90 bg-white/76 shadow-[0_16px_42px_-12px_rgba(16,36,58,0.14),0_4px_14px_-4px_rgba(0,98,155,0.09),inset_0_1px_0_rgba(255,255,255,0.98)] backdrop-blur-xl"
        }`}
      >
        <div
          aria-hidden="true"
          className="ui-accent-bar pointer-events-none absolute inset-x-10 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#29A9E0]/55 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-5 top-px h-1/2 rounded-t-full bg-gradient-to-b from-white/45 to-transparent"
        />

        <nav
          className={`relative flex items-center justify-between gap-3 px-4 transition-[height] duration-500 sm:px-5 lg:px-6 ${
            scrolled
              ? "h-[52px] sm:h-[57px] lg:h-[60px]"
              : "h-[56px] sm:h-[62px] lg:h-[66px]"
          }`}
        >
          <Link
            href="/"
            onClick={() => setMenuOpen(false)}
            className="group flex min-w-0 shrink items-center gap-2 transition-opacity duration-200 hover:opacity-90 sm:gap-2.5 lg:gap-3"
            aria-label="IEEE RNSIT Student Branch home"
          >
            <motion.img
              initial={shouldReduce ? false : { opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ ...entranceTransition, delay: shouldReduce ? 0 : 0.18 }}
              src="/assets/ieee-rnsit-sb-logo-black.png"
              alt="IEEE RNSIT Student Branch"
              className="h-auto w-[108px] object-contain sm:w-[128px] lg:w-[148px] xl:w-[162px]"
            />

            <motion.div
              initial={shouldReduce ? false : { opacity: 0, scaleY: 0.5 }}
              animate={{ opacity: 1, scaleY: 1 }}
              transition={{ ...entranceTransition, delay: shouldReduce ? 0 : 0.28 }}
              className="h-5 w-px shrink-0 bg-[#DCE5EC] sm:h-6"
            />

            <motion.img
              initial={shouldReduce ? false : { opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ ...entranceTransition, delay: shouldReduce ? 0 : 0.34 }}
              src="/assets/rnsit-logo.png"
              alt="RNS Institute of Technology"
              className="h-auto w-[74px] object-contain transition-transform duration-200 group-hover:scale-[1.02] sm:w-[88px] lg:w-[100px] xl:w-[110px]"
            />
          </Link>

          {/* Desktop navigation: one spring-driven pill follows hover without React state updates. */}
          <motion.div
            initial={shouldReduce ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...entranceTransition, delay: shouldReduce ? 0 : 0.3 }}
            className="hidden items-center xl:flex"
          >
            <div
              ref={navContainerRef}
              className="relative flex items-center gap-1 rounded-full border border-[#DCE5EC]/85 bg-[#F0F9FF]/75 p-1 shadow-[inset_0_1px_2px_rgba(16,36,58,0.04)] backdrop-blur-md"
              onMouseLeave={returnPillToActive}
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) {
                  returnPillToActive();
                }
              }}
            >
              {pillVisible && (
                <motion.span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-0 top-0 z-0 rounded-full border border-white bg-gradient-to-b from-white via-white to-[#F3FAFF] shadow-[0_5px_14px_-3px_rgba(0,98,155,0.22),0_2px_5px_-2px_rgba(16,36,58,0.12),inset_0_1px_0_rgba(255,255,255,1),inset_0_-1px_0_rgba(185,226,245,0.55)]"
                  style={{
                    x: shouldReduce ? pillX : smoothX,
                    y: shouldReduce ? pillY : smoothY,
                    width: shouldReduce ? pillWidth : smoothWidth,
                    height: shouldReduce ? pillHeight : smoothHeight,
                  }}
                />
              )}

              {navLinks.map((link) => {
                const active = isLinkActive(pathname, link.href);

                return (
                  <Link
                    key={link.name}
                    ref={(node) => {
                      if (node) linkRefs.current[link.href] = node;
                      else delete linkRefs.current[link.href];
                    }}
                    href={link.href}
                    onMouseEnter={() => movePillTo(link.href)}
                    onFocus={() => movePillTo(link.href)}
                    className={`relative z-10 whitespace-nowrap rounded-full px-3.5 py-1.5 text-[13px] font-semibold tracking-tight transition-colors duration-200 ${
                      active ? "text-[#00629B]" : "text-[#526477] hover:text-[#00629B]"
                    }`}
                    aria-current={active ? "page" : undefined}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </div>
          </motion.div>

          <motion.div
            initial={shouldReduce ? false : { opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ ...entranceTransition, delay: shouldReduce ? 0 : 0.42 }}
            className="hidden items-center xl:flex"
          >
            <MagneticWrap strength={0.14}>
              <Link
                href="/join"
                className="ui-btn-liquid group flex shrink-0 items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-[#00629B] via-[#0074B5] to-[#0086CE] px-4.5 py-2 text-[13px] font-semibold text-white shadow-[0_6px_20px_-4px_rgba(0,98,155,0.4)] transition-[transform,box-shadow,filter] duration-250 hover:-translate-y-0.5 hover:from-[#004F7D] hover:to-[#0074B5] hover:shadow-[0_10px_24px_-5px_rgba(0,98,155,0.46)] active:translate-y-0"
              >
                <span>Join IEEE</span>
                <ArrowUpRight
                  size={15}
                  className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>
            </MagneticWrap>
          </motion.div>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            className="relative z-[60] inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#DCE5EC]/80 bg-white/80 text-[#10243A] shadow-2xs transition duration-200 hover:-translate-y-0.5 hover:border-[#B9E2F5] hover:bg-[#E6F4FB]/70 hover:text-[#00629B] active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00629B] xl:hidden"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={menuOpen ? "close" : "open"}
                initial={shouldReduce ? false : { opacity: 0, rotate: -45, scale: 0.8 }}
                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                exit={shouldReduce ? { opacity: 0 } : { opacity: 0, rotate: 45, scale: 0.8 }}
                transition={{ duration: shouldReduce ? 0.01 : 0.18 }}
                className="flex"
              >
                {menuOpen ? <X size={18} /> : <Menu size={18} />}
              </motion.span>
            </AnimatePresence>
          </button>
        </nav>
      </motion.div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-navigation"
            initial={shouldReduce ? { opacity: 0 } : { opacity: 0, y: -10, scale: 0.98 }}
            animate={shouldReduce ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
            exit={shouldReduce ? { opacity: 0 } : { opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: shouldReduce ? 0.01 : 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="nav-floating-dock pointer-events-auto mx-auto mt-2.5 max-w-6xl overflow-hidden rounded-3xl border border-white/85 bg-white/90 px-4 py-4 shadow-[0_24px_60px_-12px_rgba(16,36,58,0.18)] backdrop-blur-2xl xl:hidden"
          >
            <motion.div
              variants={menuContainer}
              initial="hidden"
              animate="visible"
              className="flex flex-col gap-1.5"
            >
              {navLinks.map((link) => {
                const active = isLinkActive(pathname, link.href);

                return (
                  <motion.div key={link.name} variants={menuItem}>
                    <Link
                      href={link.href}
                      onClick={() => setMenuOpen(false)}
                      className={`block rounded-2xl px-4 py-2.5 text-sm font-semibold transition-colors ${
                        active
                          ? "border border-[#B9E2F5] bg-[#E6F4FB]/85 text-[#00629B] shadow-2xs"
                          : "text-[#526477] hover:bg-[#F0F9FF] hover:text-[#00629B]"
                      }`}
                    >
                      {link.name}
                    </Link>
                  </motion.div>
                );
              })}

              <motion.div variants={menuItem}>
                <Link
                  href="/join"
                  onClick={() => setMenuOpen(false)}
                  className="ui-btn-liquid mt-2 flex items-center justify-center gap-1.5 rounded-2xl bg-gradient-to-r from-[#00629B] via-[#0074B5] to-[#0086CE] px-4 py-3 text-sm font-semibold text-white shadow-md transition duration-200 hover:-translate-y-0.5 hover:from-[#004F7D] hover:to-[#0074B5] active:translate-y-0"
                >
                  <span>Join IEEE</span>
                  <ArrowUpRight size={16} />
                </Link>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
