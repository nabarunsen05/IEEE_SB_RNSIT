"use client";

import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import LinkifiedText from "./LinkifiedText";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Award,
  BookOpen,
  CalendarDays,
  Clock,
  ExternalLink,
  Globe,
  GraduationCap,
  Layers,
  MapPin,
  ShieldCheck,
  Sparkles,
  UserRound,
  X,
  Zap,
} from "lucide-react";

const META_ICONS = {
  award: Award,
  book: BookOpen,
  calendar: CalendarDays,
  clock: Clock,
  globe: Globe,
  graduation: GraduationCap,
  layers: Layers,
  pin: MapPin,
  shield: ShieldCheck,
  user: UserRound,
  zap: Zap,
};

const STATUS_TONES = {
  emerald: "border-emerald-400/35 bg-emerald-500/20 text-emerald-200",
  slate: "border-white/25 bg-white/10 text-slate-200",
  blue: "border-sky-400/35 bg-sky-500/20 text-sky-200",
  orange: "border-orange-400/35 bg-orange-500/20 text-orange-200",
  purple: "border-purple-400/35 bg-purple-500/20 text-purple-200",
};

export default function PeekModal({ isOpen, onClose, data, triggerRef }) {
  const [mounted, setMounted] = useState(false);
  const shouldReduce = useReducedMotion();
  const titleId = useId();
  const panelRef = useRef(null);
  const closeBtnRef = useRef(null);
  const previousFocusRef = useRef(null);
  const backdropDownRef = useRef(false);
  const openedAtRef = useRef(0);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Body scroll lock, Escape to close, focus management & focus restoration.
  useEffect(() => {
    if (!isOpen) return;

    openedAtRef.current = Date.now();
    backdropDownRef.current = false;
    previousFocusRef.current = document.activeElement;

    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevPaddingRight = document.body.style.paddingRight;
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;

    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    const focusTimer = requestAnimationFrame(() => {
      closeBtnRef.current?.focus({ preventScroll: true });
    });

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }

      if (e.key === "Tab" && panelRef.current) {
        const focusables = panelRef.current.querySelectorAll(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      cancelAnimationFrame(focusTimer);
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.paddingRight = prevPaddingRight;

      const returnTarget = triggerRef?.current || previousFocusRef.current;
      if (returnTarget && typeof returnTarget.focus === "function") {
        requestAnimationFrame(() => {
          returnTarget.focus({ preventScroll: true });
        });
      }
    };
  }, [isOpen, onClose, triggerRef]);

  if (!mounted) return null;

  const panelMotion = shouldReduce
    ? {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0 },
        transition: { duration: 0.15 },
      }
    : {
        initial: { opacity: 0, scale: 0.85, y: 20 },
        animate: { opacity: 1, scale: 1, y: 0 },
        exit: { opacity: 0, scale: 0.9, y: 12 },
        transition: { type: "spring", stiffness: 320, damping: 26 },
      };

  const hasActions = Boolean(data?.href || data?.onOpen || (data?.links && data.links.length > 0));

  return createPortal(
    <AnimatePresence>
      {isOpen && data && (
        <div className="fixed inset-0 z-[2147482000] flex items-center justify-center p-4 sm:p-6">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: shouldReduce ? 0.15 : 0.22 }}
            onPointerDown={(e) => {
              if (e.target === e.currentTarget) backdropDownRef.current = true;
            }}
            onClick={(e) => {
              if (
                e.target === e.currentTarget &&
                backdropDownRef.current &&
                Date.now() - openedAtRef.current > 200
              ) {
                backdropDownRef.current = false;
                onClose();
              }
            }}
            aria-hidden="true"
            className="fixed inset-0 bg-black/40 backdrop-blur-md"
          />

          {/* Glassmorphism Peek Panel */}
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            tabIndex={-1}
            {...panelMotion}
            onClick={(e) => e.stopPropagation()}
            className="relative z-10 w-[92vw] max-w-lg max-h-[85vh] overflow-y-auto overscroll-contain rounded-3xl border border-white/20 bg-white/10 text-white shadow-2xl backdrop-blur-xl focus:outline-none"
            style={{ WebkitOverflowScrolling: "touch" }}
          >
            {/* Dark readable glass surface + subtle top highlight gradient */}
            <div className="relative min-h-full bg-[#071A2B]/80">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-white/20 via-white/5 to-transparent"
              />

              {/* Top Header Bar */}
              <div className="sticky top-0 z-20 flex items-center justify-between gap-3 border-b border-white/10 bg-[#071A2B]/70 px-5 py-3.5 backdrop-blur-md">
                <div className="flex min-w-0 items-center gap-2">
                  <Sparkles size={14} className="shrink-0 text-[#29A9E0]" />
                  <span className="truncate text-[11px] font-bold uppercase tracking-[0.16em] text-sky-200">
                    {data.type || "Quick Preview"}
                  </span>
                </div>

                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={onClose}
                  aria-label="Close preview"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/10 text-slate-200 transition hover:bg-white/20 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#29A9E0]"
                >
                  <X size={16} />
                </button>
              </div>

              {/* Image / Logo Showcase */}
              {data.image && (
                <div className="px-5 pt-4">
                  {data.isLogo ? (
                    <div className="flex h-36 items-center justify-center overflow-hidden rounded-2xl border border-white/15 bg-white/95 p-5 shadow-inner">
                      <img
                        src={data.image}
                        alt={data.imageAlt || data.title || "Preview logo"}
                        className="max-h-full max-w-full object-contain"
                      />
                    </div>
                  ) : (
                    <div className="relative h-48 w-full overflow-hidden rounded-2xl border border-white/15 bg-slate-900/60 sm:h-56">
                      <img
                        src={data.image}
                        alt={data.imageAlt || data.title || "Preview image"}
                        className="h-full w-full object-cover"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071A2B]/70 via-transparent to-transparent" />
                    </div>
                  )}
                </div>
              )}

              {/* Content Body */}
              <div className="relative z-10 p-5 sm:p-6">
                {/* Badges */}
                {(data.badge || data.status) && (
                  <div className="mb-3 flex flex-wrap items-center gap-2">
                    {data.badge && (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-semibold tracking-wide text-sky-100">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#29A9E0]" />
                        <span>{data.badge}</span>
                      </span>
                    )}
                    {data.status && (
                      <span
                        className={`inline-flex items-center rounded-full border px-3 py-1 text-[10px] font-bold uppercase tracking-wider ${
                          STATUS_TONES[data.statusTone] || STATUS_TONES.blue
                        }`}
                      >
                        {data.status}
                      </span>
                    )}
                  </div>
                )}

                {/* Title & Subtitle */}
                <h2 id={titleId} className="text-xl font-extrabold leading-snug text-white sm:text-2xl">
                  {data.title}
                </h2>
                {data.subtitle && (
                  <p className="mt-1.5 text-sm font-medium text-sky-200/90">
                    {data.subtitle}
                  </p>
                )}

                {/* Counts / Metrics */}
                {data.counts && data.counts.length > 0 && (
                  <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                    {data.counts.map((item) => (
                      <div
                        key={item.label}
                        className="rounded-xl border border-white/15 bg-white/5 px-3 py-2.5 text-center"
                      >
                        <p className="text-lg font-extrabold text-white">{item.value}</p>
                        <p className="mt-0.5 text-[10px] font-semibold uppercase tracking-wider text-slate-300">
                          {item.label}
                        </p>
                      </div>
                    ))}
                  </div>
                )}

                {/* Structured Meta Fields (Dates, Location, Advisor, Award, etc.) */}
                {data.meta && data.meta.length > 0 && (
                  <div className="mt-4 space-y-2 rounded-2xl border border-white/15 bg-white/5 p-3.5">
                    {data.meta.map((item) => {
                      const Icon = META_ICONS[item.icon] || CalendarDays;
                      return (
                        <div key={`${item.label}-${item.value}`} className="flex items-start gap-2.5 text-xs sm:text-sm">
                          <Icon size={15} className="mt-0.5 shrink-0 text-[#29A9E0]" />
                          <div className="min-w-0">
                            <span className="font-semibold text-slate-300">{item.label}: </span>
                            <span className="text-white break-words">{item.value}</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}

                {/* Description */}
                {data.description && (
                  <p className="mt-4 whitespace-pre-line text-sm leading-relaxed text-slate-200">
                    <LinkifiedText linkClassName="text-sky-300">{data.description}</LinkifiedText>
                  </p>
                )}

                {/* Extra Note / Eligibility / Recap */}
                {data.extraNote && (
                  <div className="mt-4 rounded-2xl border border-sky-400/25 bg-sky-500/10 p-3.5 text-xs leading-relaxed text-sky-100 sm:text-sm">
                    {data.extraNoteLabel && (
                      <p className="mb-1 text-[10px] font-bold uppercase tracking-wider text-[#29A9E0]">
                        {data.extraNoteLabel}
                      </p>
                    )}
                    <p className="whitespace-pre-line">{data.extraNote}</p>
                  </div>
                )}

                {/* Tags / Focus Areas / Society Chapters */}
                {data.tags && data.tags.length > 0 && (
                  <div className="mt-4">
                    {data.tagsLabel && (
                      <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-slate-300">
                        {data.tagsLabel}
                      </p>
                    )}
                    <div className="flex flex-wrap gap-1.5">
                      {data.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-white/15 bg-white/10 px-2.5 py-1 text-xs font-medium text-slate-100"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Event Gallery Thumbnails Preview */}
                {data.photos && data.photos.length > 0 && (
                  <div className="mt-4">
                    <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-slate-300">
                      Gallery ({data.photos.length} photo{data.photos.length === 1 ? "" : "s"})
                    </p>
                    <div className="grid grid-cols-3 gap-2">
                      {data.photos.slice(0, 6).map((photo, idx) => (
                        <div
                          key={`${photo}-${idx}`}
                          className="aspect-[4/3] overflow-hidden rounded-xl border border-white/15 bg-slate-900/60"
                        >
                          <img
                            src={photo}
                            alt={`${data.title} photo ${idx + 1}`}
                            loading="lazy"
                            className="h-full w-full object-cover"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Action Links & Open Full Page */}
                {hasActions && (
                  <div className="mt-6 flex flex-col gap-2.5 border-t border-white/15 pt-4 sm:flex-row sm:flex-wrap">
                    {(data.href || data.onOpen) && (
                      data.href ? (
                        <Link
                          href={data.href}
                          onClick={onClose}
                          className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#00629B] via-[#0284C7] to-[#29A9E0] px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-[#00629B]/30 transition hover:brightness-110"
                        >
                          <span>{data.openLabel || "Open full page"}</span>
                          <ArrowRight size={16} />
                        </Link>
                      ) : (
                        <button
                          type="button"
                          onClick={() => {
                            onClose();
                            data.onOpen();
                          }}
                          className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#00629B] via-[#0284C7] to-[#29A9E0] px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-[#00629B]/30 transition hover:brightness-110"
                        >
                          <span>{data.openLabel || "Open full page"}</span>
                          <ArrowRight size={16} />
                        </button>
                      )
                    )}

                    {data.links?.map((link) => (
                      <a
                        key={`${link.label}-${link.href}`}
                        href={link.href}
                        target={link.external === false ? undefined : "_blank"}
                        rel={link.external === false ? undefined : "noopener noreferrer"}
                        className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-white/20"
                      >
                        <span>{link.label}</span>
                        <ExternalLink size={15} />
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
}
