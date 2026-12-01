"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

/**
 * LiquidSurface: unified liquid-glass hover spotlight, glowing border rim,
 * and optional elastic drag-and-snap transition (using strictly existing IEEE
 * blue/cyan tones and GPU-composited transforms).
 */
export default function LiquidSurface({
  children,
  className = "",
  draggable = false,
  lift = true,
}) {
  const shouldReduce = useReducedMotion();
  const [isTouch, setIsTouch] = useState(false);
  const surfaceRef = useRef(null);
  const rectRef = useRef(null);
  const rafRef = useRef(null);

  useEffect(() => {
    const mq = window.matchMedia("(hover: none), (pointer: coarse)");
    const update = () => setIsTouch(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => {
      mq.removeEventListener("change", update);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const disabled = shouldReduce || isTouch;

  const handleMouseEnter = (e) => {
    if (disabled) return;
    rectRef.current = e.currentTarget.getBoundingClientRect();
  };

  const handleMouseMove = (e) => {
    if (disabled) return;
    const rect = rectRef.current || e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    rectRef.current = rect;

    const x = `${(((e.clientX - rect.left) / rect.width) * 100).toFixed(1)}%`;
    const y = `${(((e.clientY - rect.top) / rect.height) * 100).toFixed(1)}%`;

    if (surfaceRef.current && !rafRef.current) {
      rafRef.current = requestAnimationFrame(() => {
        if (surfaceRef.current) {
          surfaceRef.current.style.setProperty("--lx", x);
          surfaceRef.current.style.setProperty("--ly", y);
        }
        rafRef.current = null;
      });
    }
  };

  const handleMouseLeave = () => {
    rectRef.current = null;
  };

  const enableDrag = draggable && !disabled;

  return (
    <motion.div
      ref={surfaceRef}
      onMouseEnter={handleMouseEnter}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      drag={enableDrag}
      dragConstraints={enableDrag ? { top: 0, left: 0, right: 0, bottom: 0 } : undefined}
      dragElastic={enableDrag ? 0.14 : undefined}
      dragSnapToOrigin={enableDrag}
      dragTransition={enableDrag ? { bounceStiffness: 340, bounceDamping: 20 } : undefined}
      whileHover={
        disabled || !lift
          ? undefined
          : { y: -4, transition: { type: "spring", stiffness: 320, damping: 24 } }
      }
      whileDrag={enableDrag ? { scale: 1.025, cursor: "grabbing" } : undefined}
      className={`liquid-surface group relative ${enableDrag ? "cursor-grab active:cursor-grabbing" : ""} ${className}`}
    >
      {children}

      {!disabled && (
        <>
          {/* Liquid cursor-following specular spotlight */}
          <div
            aria-hidden="true"
            className="liquid-spotlight pointer-events-none absolute inset-0 z-20 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          />
          {/* Luminous glowing rim border */}
          <div
            aria-hidden="true"
            className="liquid-rim pointer-events-none absolute inset-0 z-20 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          />
        </>
      )}
    </motion.div>
  );
}
