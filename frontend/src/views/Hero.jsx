"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Award, ChevronRight, Globe, Zap } from "lucide-react";
import Link from "next/link";
import Parallax from "../components/Parallax";
import Pop, { PopGroup, PopItem } from "../components/Pop";
import ScrollDepth3D from "../components/ScrollDepth3D";
import LiquidSurface from "../components/LiquidSurface";
import MagneticWrap from "../components/MagneticWrap";

function Hero() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="home"
      className="relative min-h-screen w-full overflow-hidden bg-transparent pt-24"
    >
      <div className="hero-atmosphere" aria-hidden="true">
        <Parallax speed={0.3} className="pointer-events-none absolute inset-0">
          <div className="hero-glow-blob hero-glow-blob--blue" />
          <div className="hero-glow-blob hero-glow-blob--cyan" />
          <div className="hero-orb hero-orb--primary" />
          <div className="hero-orb hero-orb--secondary" />
        </Parallax>
        <div className="hero-grid" />
        <svg
          className="hero-blueprint"
          viewBox="0 0 640 560"
          fill="none"
          aria-hidden="true"
        >
          <circle className="hero-blueprint-ring" cx="320" cy="280" r="248" />
          <circle
            className="hero-blueprint-ring hero-blueprint-ring--dashed"
            cx="320"
            cy="280"
            r="218"
          />
          <ellipse
            className="hero-blueprint-ring"
            cx="320"
            cy="280"
            rx="286"
            ry="152"
            transform="rotate(-28 320 280)"
          />
          <ellipse
            className="hero-blueprint-ring hero-blueprint-ring--dashed"
            cx="320"
            cy="280"
            rx="276"
            ry="142"
            transform="rotate(28 320 280)"
          />
          <g className="hero-blueprint-globe">
            <circle cx="320" cy="280" r="188" />
            <ellipse cx="320" cy="280" rx="188" ry="62" />
            <ellipse cx="320" cy="280" rx="82" ry="188" />
            <ellipse
              cx="320"
              cy="280"
              rx="82"
              ry="188"
              transform="rotate(45 320 280)"
            />
            <path d="M132 280h376M320 92v376" />
          </g>
          <path
            className="hero-blueprint-trace"
            d="M52 136h76l40 40h58m356-54h-70l-40 40h-60M54 424h74l40-40h64m354 48h-72l-40-40h-58"
          />
          <g className="hero-blueprint-orbit">
            <circle cx="320" cy="32" r="4" />
            <circle cx="320" cy="32" r="10" className="hero-blueprint-halo" />
          </g>
          <g className="hero-blueprint-orbit hero-blueprint-orbit--reverse">
            <circle cx="320" cy="62" r="3" />
          </g>
          <circle className="hero-blueprint-node" cx="128" cy="136" r="4" />
          <circle className="hero-blueprint-node" cx="512" cy="122" r="4" />
          <circle className="hero-blueprint-node" cx="128" cy="424" r="4" />
          <circle className="hero-blueprint-node" cx="508" cy="432" r="4" />
        </svg>
      </div>

      <div className="relative z-10 mx-auto flex min-h-[calc(100vh-96px)] w-full max-w-7xl flex-col items-stretch px-6 py-12 sm:px-8 sm:py-16 lg:grid lg:grid-cols-2 lg:items-center lg:gap-12 lg:px-12">
        <div className="relative z-10 contents lg:block">
          <Pop>
            <h1 className="max-w-3xl text-4xl font-bold leading-[1.08] tracking-tight text-[#10243A] sm:text-6xl lg:text-7xl">
              Innovate.<br />
              <span className="text-liquid-shimmer bg-gradient-to-r from-[#00629B] via-[#0284C7] to-[#29A9E0] bg-clip-text text-transparent">
                Connect.
              </span>
              <br />
              Create.
            </h1>
          </Pop>

          <Pop delay={0.08}>
            <p className="mt-5 max-w-xl text-base leading-7 text-[#526477] sm:mt-6 sm:text-lg sm:leading-8">
              A vibrant community of students passionate about technology,
              cutting-edge research, hands-on engineering and building solutions
              for a better tomorrow.
            </p>
          </Pop>

          <Pop delay={0.16}>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <MagneticWrap>
                <motion.div
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.95 }}
                  className="inline-flex"
                >
                  <Link
                    href="/events"
                    className="ui-btn-liquid group inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#00629B] via-[#0074B5] to-[#0086CE] px-6 py-3 text-sm font-semibold text-white shadow-md shadow-[#00629B]/25 hover:from-[#004F7D] hover:to-[#0074B5] sm:px-7 sm:py-3.5 sm:text-base"
                  >
                    <span>Explore Events</span>
                    <ArrowRight
                      size={18}
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </Link>
                </motion.div>
              </MagneticWrap>

              <MagneticWrap>
                <motion.div
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.95 }}
                  className="inline-flex"
                >
                  <Link
                    href="/about"
                    className="ui-btn-secondary group inline-flex items-center gap-2 rounded-full border border-[#DCE5EC] bg-white/95 px-6 py-3 text-sm font-semibold text-[#10243A] shadow-xs hover:border-[#00629B]/35 hover:bg-[#E6F4FB] hover:text-[#00629B] sm:px-7 sm:py-3.5 sm:text-base"
                  >
                    <span>Discover IEEE</span>
                    <ChevronRight
                      size={16}
                      className="text-[#00629B] transition-transform duration-300 group-hover:translate-x-0.5"
                    />
                  </Link>
                </motion.div>
              </MagneticWrap>
            </div>
          </Pop>

          <PopGroup className="order-4 mt-10 flex flex-wrap gap-2.5 border-t border-[#10243A]/10 pt-5 sm:mt-12 sm:gap-3 sm:pt-6 lg:order-none">
            <PopItem>
              <div className="inline-flex items-center gap-2 rounded-full border border-blue-200/70 bg-gradient-to-r from-blue-50 to-sky-100/70 px-3 py-1.5 text-[11px] font-semibold text-blue-900 shadow-xs sm:px-3.5 sm:py-2 sm:text-xs">
                <Zap size={14} className="text-[#00629B]" />
                <span>Technical Workshops</span>
              </div>
            </PopItem>
            <PopItem>
              <div className="inline-flex items-center gap-2 rounded-full border border-blue-200/70 bg-gradient-to-r from-blue-50 to-sky-100/70 px-3 py-1.5 text-[11px] font-semibold text-blue-900 shadow-xs sm:px-3.5 sm:py-2 sm:text-xs">
                <Award size={14} className="text-[#00629B]" />
                <span>Project Mentorship</span>
              </div>
            </PopItem>
            <PopItem>
              <div className="inline-flex items-center gap-2 rounded-full border border-blue-200/70 bg-gradient-to-r from-blue-50 to-sky-100/70 px-3 py-1.5 text-[11px] font-semibold text-blue-900 shadow-xs sm:px-3.5 sm:py-2 sm:text-xs">
                <Globe size={14} className="text-[#00629B]" />
                <span>Global Community</span>
              </div>
            </PopItem>
          </PopGroup>
        </div>

        <Pop delay={0.2} className="relative order-3 mt-4 sm:mt-8 lg:order-none lg:mt-0">
          <ScrollDepth3D mode="hero" intensity={1}>
            <motion.div
              animate={
                shouldReduceMotion
                  ? undefined
                  : { scale: [1, 1.04, 1], opacity: [0.55, 0.8, 0.55] }
              }
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
              className="pointer-events-none absolute -inset-6 rounded-full bg-gradient-to-tr from-[#00629B]/15 via-[#29A9E0]/15 to-[#B9E2F5]/30 blur-3xl"
              aria-hidden="true"
            />

            <div className="relative flex h-[340px] items-center justify-center sm:h-[440px] lg:h-[520px]">
              <motion.div
                animate={shouldReduceMotion ? undefined : { y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                drag={!shouldReduceMotion}
                dragConstraints={{ top: 0, left: 0, right: 0, bottom: 0 }}
                dragElastic={0.18}
                dragSnapToOrigin
                whileDrag={{ scale: 1.05 }}
                className="frosted-block group absolute -left-2 top-4 z-20 flex cursor-grab items-center gap-2.5 rounded-xl border border-blue-100 bg-white/90 px-3 py-2 shadow-[0_12px_28px_rgba(16,36,58,0.08)] backdrop-blur-md active:cursor-grabbing sm:-left-6 sm:top-8 sm:gap-3 sm:rounded-2xl sm:px-4 sm:py-3"
              >
                <div className="ui-icon-lift flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-[#00629B] to-[#29A9E0] text-white shadow-sm shadow-blue-500/25 sm:h-10 sm:w-10 sm:rounded-xl">
                  <Zap size={16} className="sm:h-5 sm:w-5" />
                </div>
                <div>
                  <p className="text-[10px] font-medium text-[#526477] sm:text-xs">
                    Student Community
                  </p>
                  <p className="text-xs font-bold text-[#10243A] sm:text-sm">
                    1000+ Members
                  </p>
                </div>
              </motion.div>

              <LiquidSurface draggable className="z-10 w-full max-w-xs rounded-2xl sm:max-w-md sm:rounded-3xl lg:max-w-lg">
                <div className="hero-conic-frame rounded-2xl sm:rounded-3xl shadow-[0_24px_60px_rgba(0,98,155,0.14)]">
                  <div className="frosted-block glass-card-interactive relative z-10 w-full rounded-[inherit] p-5 sm:p-8">
                    <div className="ui-accent-bar absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#00629B] via-[#29A9E0] to-[#B9E2F5]" />
                    <div className="img-zoom-wrap flex min-h-[190px] items-center justify-center rounded-xl border border-[#DCE5EC] bg-gradient-to-b from-[#F8FCFF] to-[#E6F4FB] p-4 shadow-inner sm:min-h-[250px] sm:rounded-2xl sm:p-6 lg:min-h-[290px]">
                      <img
                        src="/assets/ieee-rnsit-sb-logo-featured.png"
                        alt="IEEE RNSIT Student Branch"
                        draggable={false}
                        className="img-zoom pointer-events-none select-none h-auto max-h-44 w-full object-contain filter drop-shadow-[0_4px_12px_rgba(0,98,155,0.08)] sm:max-h-56 lg:max-h-64"
                      />
                    </div>
                  </div>
                </div>
              </LiquidSurface>

              <motion.div
                animate={shouldReduceMotion ? undefined : { y: [0, 8, 0] }}
                transition={{
                  duration: 4.4,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.5,
                }}
                drag={!shouldReduceMotion}
                dragConstraints={{ top: 0, left: 0, right: 0, bottom: 0 }}
                dragElastic={0.18}
                dragSnapToOrigin
                whileDrag={{ scale: 1.05 }}
                className="frosted-block group absolute -right-2 bottom-4 z-20 flex cursor-grab items-center gap-2.5 rounded-xl border border-blue-100 bg-white/90 px-3 py-2 shadow-[0_12px_28px_rgba(16,36,58,0.08)] backdrop-blur-md active:cursor-grabbing sm:-right-4 sm:bottom-10 sm:gap-3 sm:rounded-2xl sm:px-4 sm:py-3"
              >
                <div className="ui-icon-lift flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-[#00629B] to-[#29A9E0] text-white shadow-sm shadow-blue-500/25 sm:h-10 sm:w-10 sm:rounded-xl">
                  <Award size={16} className="sm:h-5 sm:w-5" />
                </div>
                <div>
                  <p className="text-[10px] font-medium text-[#526477] sm:text-xs">
                    Annual Activities
                  </p>
                  <p className="text-xs font-bold text-[#10243A] sm:text-sm">
                    30+ Events &amp; Talks
                  </p>
                </div>
              </motion.div>
            </div>
          </ScrollDepth3D>
        </Pop>

      </div>
    </section>
  );
}

export default Hero;