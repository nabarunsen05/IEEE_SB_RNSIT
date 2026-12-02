"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";

/**
 * Executive IEEE Luminous Tech-Blueprint Background
 * Softened blue atmosphere with identical architectural design and exact palette:
 * #00629B, #0284C7, #29A9E0, #38BDF8, #B9E2F5, #E6F4FB, #F0F9FF.
 */
export default function SiteBackground() {
  const containerRef = useRef(null);
  const rafRef = useRef(null);
  const shouldReduce = useReducedMotion();
  const [enablePointerAura, setEnablePointerAura] = useState(false);

  const { scrollYProgress } = useScroll();
  const arcTopY = useTransform(scrollYProgress, [0, 1], [0, -85]);
  const arcBottomY = useTransform(scrollYProgress, [0, 1], [0, 85]);
  const blueprintY = useTransform(scrollYProgress, [0, 1], [0, -55]);

  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine) and (min-width: 769px)");
    const update = () => setEnablePointerAura(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!enablePointerAura || shouldReduce) return;

    const handlePointerMove = (e) => {
      if (rafRef.current) return;
      const x = `${e.clientX}px`;
      const y = `${e.clientY}px`;
      rafRef.current = requestAnimationFrame(() => {
        if (containerRef.current) {
          containerRef.current.style.setProperty("--bg-x", x);
          containerRef.current.style.setProperty("--bg-y", y);
        }
        rafRef.current = null;
      });
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [enablePointerAura, shouldReduce]);

  return (
    <div
      ref={containerRef}
      className="site-atmosphere fixed inset-0 pointer-events-none z-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* Layer 1: Airy studio wash & softened aurora mesh ribbons */}
      <div className="absolute inset-0 bg-gradient-to-b from-white/70 via-[#F0F9FF]/45 to-white/60" />
      <div className="site-aurora-ribbon site-aurora-ribbon--primary" />
      <div className="site-aurora-ribbon site-aurora-ribbon--secondary" />

      {/* Layer 2: Softened ambient blue blooms (same design & exact color codes, reduced intensity) */}
      <div className="flair-blob -top-[10%] -left-[10%] h-[640px] w-[640px] bg-[radial-gradient(circle,rgba(56,189,248,0.19)_0%,rgba(2,132,199,0.11)_40%,transparent_72%)]" />
      <div className="flair-blob top-[15%] -right-[10%] h-[600px] w-[600px] bg-[radial-gradient(circle,rgba(41,169,224,0.15)_0%,rgba(0,98,155,0.08)_40%,transparent_72%)]" />
      <div className="flair-blob top-[46%] -left-[8%] h-[560px] w-[560px] bg-[radial-gradient(circle,rgba(41,169,224,0.13)_0%,rgba(0,98,155,0.07)_40%,transparent_72%)]" />
      <div className="flair-blob top-[66%] -right-[8%] h-[580px] w-[580px] bg-[radial-gradient(circle,rgba(14,165,233,0.16)_0%,rgba(56,189,248,0.09)_40%,transparent_72%)]" />
      <div className="flair-blob -bottom-[12%] left-[25%] h-[620px] w-[620px] bg-[radial-gradient(circle,rgba(56,189,248,0.14)_0%,rgba(41,169,224,0.07)_40%,transparent_72%)]" />

      {/* Layer 3: Precision architectural grid + micro dot-matrix intersections */}
      <div className="site-arch-grid absolute inset-0" />
      <div className="absolute inset-0 bg-[radial-gradient(#00629B_1.2px,transparent_1.2px)] [background-size:32px_32px] opacity-[0.04]" />

      {/* Layer 4: Scroll-linked IEEE circuit blueprint & luminous signal pulses */}
      <motion.svg
        style={shouldReduce ? undefined : { y: blueprintY }}
        className="site-blueprint-svg absolute inset-0 h-full w-full will-change-transform"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        {/* Left margin precision circuit traces */}
        <g className="site-circuit-group">
          <path
            className="site-circuit-line"
            d="M0 150 H96 L146 200 V340 L106 380 H0"
          />
          <path
            className="site-circuit-pulse"
            d="M0 150 H96 L146 200 V340 L106 380 H0"
          />
          <circle className="site-circuit-node" cx="96" cy="150" r="3.5" />
          <circle className="site-circuit-node" cx="146" cy="200" r="4" />
          <circle className="site-circuit-node" cx="106" cy="380" r="3.5" />

          <path
            className="site-circuit-line"
            d="M0 620 H82 L128 666 V784 L174 830 H280"
          />
          <path
            className="site-circuit-pulse site-circuit-pulse--delayed"
            d="M0 620 H82 L128 666 V784 L174 830 H280"
          />
          <circle className="site-circuit-node" cx="128" cy="666" r="3.5" />
          <circle className="site-circuit-node" cx="280" cy="830" r="4" />
        </g>

        {/* Right margin precision circuit traces */}
        <g className="site-circuit-group">
          <path
            className="site-circuit-line"
            d="M1440 195 H1336 L1284 247 V405 L1334 455 H1440"
          />
          <path
            className="site-circuit-pulse site-circuit-pulse--slow"
            d="M1440 195 H1336 L1284 247 V405 L1334 455 H1440"
          />
          <circle className="site-circuit-node" cx="1336" cy="195" r="3.5" />
          <circle className="site-circuit-node" cx="1284" cy="247" r="4" />
          <circle className="site-circuit-node" cx="1334" cy="455" r="3.5" />

          <path
            className="site-circuit-line"
            d="M1440 680 H1348 L1300 728 V816 L1254 862 H1140"
          />
          <path
            className="site-circuit-pulse site-circuit-pulse--delayed"
            d="M1440 680 H1348 L1300 728 V816 L1254 862 H1140"
          />
          <circle className="site-circuit-node" cx="1300" cy="728" r="3.5" />
          <circle className="site-circuit-node" cx="1140" cy="862" r="4" />
        </g>

        {/* Geometric calibration arcs */}
        <circle className="site-calibration-arc" cx="110" cy="110" r="260" />
        <circle className="site-calibration-arc site-calibration-arc--dashed" cx="1340" cy="790" r="310" />
      </motion.svg>

      {/* Layer 5: Scroll-driven optical parallax rings with soft rotating light sweep */}
      <motion.div
        style={shouldReduce ? undefined : { y: arcTopY }}
        className="site-depth-ring site-depth-ring--top will-change-transform"
      />
      <motion.div
        style={shouldReduce ? undefined : { y: arcBottomY }}
        className="site-depth-ring site-depth-ring--bottom will-change-transform"
      />

      {/* Layer 6: Interactive liquid pointer-tracking light aura */}
      {enablePointerAura && !shouldReduce && (
        <div className="site-cursor-aura absolute inset-0" />
      )}
    </div>
  );
}
