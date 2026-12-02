"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, useSpring, useReducedMotion } from "framer-motion";

const SPRING_CONFIG = { stiffness: 150, damping: 22, mass: 0.38 };

/**
 * Scroll-Driven 3D Pop-Up depth wrapper.
 * - mode="enter" (default): pops up smoothly in 3D perspective (scale + y + rotateX)
 *   as the block scrolls into view, settling flat at 0deg for crisp legibility.
 * - mode="hero": starts flat at 0deg at the top of the page and subtly tilts back
 *   in 3D perspective as the user scrolls past the hero.
 *
 * Strictly animates GPU-composited transform & opacity only.
 */
export default function ScrollDepth3D({
  children,
  className = "",
  mode = "enter",
  intensity = 1,
}) {
  const ref = useRef(null);
  const shouldReduce = useReducedMotion();
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const isHero = mode === "hero";

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: isHero ? ["start start", "end start"] : ["start end", "start 0.68"],
  });

  const smoothProgress = useSpring(scrollYProgress, SPRING_CONFIG);

  const rotateRange = isHero ? [0, -9 * intensity] : [12 * intensity, 0];
  const yRange = isHero ? [0, -24 * intensity] : [42 * intensity, 0];
  const scaleRange = isHero ? [1, 0.955] : [0.92, 1];
  const opacityRange = isHero ? [1, 0.82] : [0.35, 1];

  const rotateX = useTransform(smoothProgress, [0, 1], rotateRange);
  const y = useTransform(smoothProgress, [0, 1], yRange);
  const scale = useTransform(smoothProgress, [0, 1], scaleRange);
  const opacity = useTransform(smoothProgress, [0, 1], opacityRange);

  const disabled = shouldReduce || isMobile;

  if (disabled) {
    return <div className={className || undefined}>{children}</div>;
  }

  return (
    <div
      ref={ref}
      style={{ perspective: 1200 }}
      className={className}
    >
      <motion.div
        style={{
          rotateX,
          y,
          scale,
          opacity,
          transformStyle: "preserve-3d",
          transformOrigin: isHero ? "center top" : "center bottom",
        }}
        className="h-full w-full will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
}
