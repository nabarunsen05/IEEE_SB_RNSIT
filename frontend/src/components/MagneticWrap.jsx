"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion";

const SPRING = { stiffness: 260, damping: 18, mass: 0.25 };

/**
 * Lightweight GPU-composited magnetic cursor pull for primary CTAs.
 * Gently attracts the wrapped button toward the pointer (max ±5px) and springs back.
 */
export default function MagneticWrap({ children, className = "inline-flex", strength = 0.16 }) {
  const shouldReduce = useReducedMotion();
  const [isTouch, setIsTouch] = useState(false);
  const rectRef = useRef(null);

  useEffect(() => {
    const mq = window.matchMedia("(hover: none), (pointer: coarse)");
    const update = () => setIsTouch(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const disabled = shouldReduce || isTouch;

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, SPRING);
  const y = useSpring(rawY, SPRING);

  const handleMouseEnter = (e) => {
    if (disabled) return;
    rectRef.current = e.currentTarget.getBoundingClientRect();
  };

  const handleMouseMove = (e) => {
    if (disabled) return;
    const rect = rectRef.current || e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    rectRef.current = rect;
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    rawX.set(Math.max(-6, Math.min(6, dx * strength)));
    rawY.set(Math.max(-5, Math.min(5, dy * strength)));
  };

  const handleMouseLeave = () => {
    rectRef.current = null;
    rawX.set(0);
    rawY.set(0);
  };

  if (disabled) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      onMouseEnter={handleMouseEnter}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x, y }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
