"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from "framer-motion";

const springConfig = { stiffness: 260, damping: 22 };

export default function TiltCard({ children, className = "" }) {
  const shouldReduce = useReducedMotion();
  const [isTouch, setIsTouch] = useState(false);
  const cardRef = useRef(null);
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

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [6, -6]), springConfig);
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-6, 6]), springConfig);

  const handleMouseEnter = (e) => {
    if (disabled) return;
    rectRef.current = e.currentTarget.getBoundingClientRect();
  };

  const handleMouseMove = (e) => {
    if (disabled) return;
    const rect = rectRef.current || e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    rectRef.current = rect;

    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    mouseX.set(px - 0.5);
    mouseY.set(py - 0.5);

    if (cardRef.current && !rafRef.current) {
      const targetX = `${(px * 100).toFixed(1)}%`;
      const targetY = `${(py * 100).toFixed(1)}%`;
      rafRef.current = requestAnimationFrame(() => {
        if (cardRef.current) {
          cardRef.current.style.setProperty("--lx", targetX);
          cardRef.current.style.setProperty("--ly", targetY);
        }
        rafRef.current = null;
      });
    }
  };

  const handleMouseLeave = () => {
    rectRef.current = null;
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseEnter={handleMouseEnter}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={
        disabled
          ? undefined
          : {
              rotateX,
              rotateY,
              transformPerspective: 900,
              transformStyle: "preserve-3d",
            }
      }
      whileHover={
        disabled
          ? undefined
          : {
              y: -5,
              transition: { type: "spring", stiffness: 320, damping: 22 },
            }
      }
      className={`liquid-surface group relative ${className}`}
    >
      {children}
      {!disabled && (
        <>
          <div
            aria-hidden="true"
            className="liquid-spotlight pointer-events-none absolute inset-0 z-20 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          />
          <div
            aria-hidden="true"
            className="liquid-rim pointer-events-none absolute inset-0 z-20 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          />
        </>
      )}
    </motion.div>
  );
}
