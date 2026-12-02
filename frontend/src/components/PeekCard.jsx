"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import PeekModal from "./PeekModal";

const LONG_PRESS_MS = 450;
const MOVE_THRESHOLD_PX = 10;

export default function PeekCard({
  children,
  peekData,
  className = "",
  holdMs = LONG_PRESS_MS,
  disabled = false,
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [isPressing, setIsPressing] = useState(false);
  const shouldReduce = useReducedMotion();

  const cardRef = useRef(null);
  const timerRef = useRef(null);
  const resetSuppressTimerRef = useRef(null);
  const startPosRef = useRef({ x: 0, y: 0 });
  const suppressClickRef = useRef(false);
  const isTouchRef = useRef(false);

  const clearTimers = useCallback(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const cancelPress = useCallback(() => {
    clearTimers();
    setIsPressing(false);
  }, [clearTimers]);

  const triggerPeek = useCallback(() => {
    clearTimers();
    setIsPressing(false);
    suppressClickRef.current = true;
    setIsOpen(true);
  }, [clearTimers]);

  // Cancel active long-press immediately if page/container scrolls.
  useEffect(() => {
    if (!isPressing) return;
    const handleScroll = () => cancelPress();
    const handleWindowPointerUp = () => cancelPress();
    window.addEventListener("scroll", handleScroll, { passive: true, capture: true });
    window.addEventListener("pointerup", handleWindowPointerUp, { passive: true });
    window.addEventListener("pointercancel", handleWindowPointerUp, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll, { capture: true });
      window.removeEventListener("pointerup", handleWindowPointerUp);
      window.removeEventListener("pointercancel", handleWindowPointerUp);
    };
  }, [isPressing, cancelPress]);

  // Cleanup timers on unmount.
  useEffect(() => {
    return () => {
      clearTimers();
      if (resetSuppressTimerRef.current) {
        clearTimeout(resetSuppressTimerRef.current);
      }
    };
  }, [clearTimers]);

  const handlePointerDown = (e) => {
    if (disabled || !peekData || isOpen) return;
    if (
      e.target instanceof Element &&
      e.target.closest("a[href], button, input, textarea, select, [role='button']")
    ) {
      return;
    }
    if (e.pointerType === "mouse" && e.button !== 0) return;

    isTouchRef.current = e.pointerType !== "mouse";
    startPosRef.current = { x: e.clientX, y: e.clientY };
    suppressClickRef.current = false;
    setIsPressing(true);

    clearTimers();
    timerRef.current = setTimeout(triggerPeek, holdMs);
  };

  const handlePointerMove = (e) => {
    if (!timerRef.current) return;
    const dx = e.clientX - startPosRef.current.x;
    const dy = e.clientY - startPosRef.current.y;
    if (Math.hypot(dx, dy) > MOVE_THRESHOLD_PX) {
      cancelPress();
    }
  };

  const handlePointerUp = () => {
    cancelPress();
    if (suppressClickRef.current) {
      if (resetSuppressTimerRef.current) {
        clearTimeout(resetSuppressTimerRef.current);
      }
      resetSuppressTimerRef.current = setTimeout(() => {
        suppressClickRef.current = false;
      }, 150);
    }
  };

  const handlePointerCancel = () => {
    cancelPress();
    suppressClickRef.current = false;
  };

  const handleClickCapture = (e) => {
    if (suppressClickRef.current) {
      e.preventDefault();
      e.stopPropagation();
      suppressClickRef.current = false;
      if (resetSuppressTimerRef.current) {
        clearTimeout(resetSuppressTimerRef.current);
      }
    }
  };

  const handleContextMenu = (e) => {
    const isCoarsePointer =
      typeof window !== "undefined" &&
      window.matchMedia("(pointer: coarse)").matches;
    if (isTouchRef.current || isCoarsePointer || isPressing || suppressClickRef.current) {
      e.preventDefault();
    }
  };

  const handleKeyDown = (e) => {
    if (disabled || !peekData) return;
    const tag = e.target?.tagName;
    if (
      e.target !== e.currentTarget &&
      (tag === "BUTTON" || tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT")
    ) {
      return;
    }
    if ((e.key === " " || e.code === "Space") && !e.repeat) {
      e.preventDefault();
      setIsOpen(true);
    }
  };

  if (disabled || !peekData) {
    return <div className={className || undefined}>{children}</div>;
  }

  return (
    <>
      <motion.div
        ref={cardRef}
        tabIndex={0}
        aria-haspopup="dialog"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerCancel}
        onClickCapture={handleClickCapture}
        onContextMenu={handleContextMenu}
        onDragStart={(e) => e.preventDefault()}
        onKeyDown={handleKeyDown}
        animate={
          !shouldReduce && isPressing
            ? { scale: 0.97 }
            : { scale: 1 }
        }
        transition={{ duration: isPressing ? 0.42 : 0.2, ease: "easeOut" }}
        style={{
          WebkitTouchCallout: "none",
          WebkitUserSelect: "none",
          userSelect: "none",
          touchAction: "manipulation",
        }}
        className={`outline-none focus-visible:ring-2 focus-visible:ring-[#00629B]/50 ${className}`}
      >
        {children}
      </motion.div>

      <PeekModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        data={peekData}
        triggerRef={cardRef}
      />
    </>
  );
}
