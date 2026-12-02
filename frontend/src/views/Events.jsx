"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight, CalendarDays, Clock, MapPin, Search, Filter, X,
  Layers, ChevronLeft, ChevronRight,
} from "lucide-react";
import { useAdmin } from "../context/AdminContext";
import Pop from "../components/Pop";
import TiltCard from "../components/TiltCard";
import PeekCard from "../components/PeekCard";
import LinkifiedText from "../components/LinkifiedText";

function EventCardSlideshow({ images, title }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const shouldReduce = useReducedMotion();

  useEffect(() => {
    setActiveIndex(0);
  }, [images.length]);

  useEffect(() => {
    if (shouldReduce || images.length <= 1) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % images.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [images.length, shouldReduce]);

  if (!images.length) return null;

  const currentSrc = images[activeIndex % images.length];

  return (
    <>
      <AnimatePresence mode="sync" initial={false}>
        <motion.img
          key={currentSrc}
          src={currentSrc}
          alt={`${title} event photo`}
          loading="lazy"
          initial={shouldReduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={shouldReduce ? { opacity: 0 } : { opacity: 0 }}
          transition={{ duration: 0.7, ease: "easeInOut" }}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 group-hover:scale-105 motion-reduce:group-hover:scale-100"
        />
      </AnimatePresence>
      <div className="absolute inset-0 bg-slate-950/35" />
      {images.length > 1 && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-3 right-4 z-10 flex items-center gap-1.5"
        >
          {images.map((img, idx) => (
            <span
              key={`${img}-${idx}`}
              className={`h-1.5 rounded-full transition-all duration-300 ${idx === activeIndex % images.length
                  ? "w-4 bg-white shadow-sm"
                  : "w-1.5 bg-white/50"
                }`}
            />
          ))}
        </div>
      )}
    </>
  );
}

function getEventHeaderGradient(category = "") {
  const cat = category.toUpperCase();
  if (cat.includes("HACKATHON") || cat.includes("CODE")) return "from-[#0C4A6E] via-[#00629B] to-[#0D9488]";
  if (cat.includes("TALK") || cat.includes("SEMINAR")) return "from-[#1E293B] via-[#00629B] to-[#C2410C]";
  if (cat.includes("COMPETITION") || cat.includes("FEST") || cat.includes("CONFERENCE")) return "from-[#431407] via-[#00629B] to-[#7C3AED]";
  if (cat.includes("GROUP")) return "from-[#10243A] via-[#00629B] to-[#0284C7]";
  return "from-[#00629B] via-[#0284C7] to-[#10243A]";
}

function getChildren(events, parentId) {
  return events.filter((event) => event.parent_event_id === parentId);
}

function getDateRangeLabel(date = "") {
  const parts = String(date).match(/\d+/g) || [];
  if (parts.length >= 2) return `${parts[0]}–${parts[1]}`;
  return parts[0] || String(date);
}

// Event status is controlled by admins. Completed events remain in the archive.
function isPastEvent(event) {
  return event.status === "completed";
}

// Converts the event's stored day/month/year fields into a sortable timestamp.
// Date ranges use their final day so the event is ordered by when it concluded.
function getEventTimestamp(event) {
  const year = Number(event.year) || 0;
  const monthNames = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
  const month = monthNames.indexOf(String(event.month || "").toUpperCase());
  const dayParts = String(event.date || "").match(/\d+/g) || [];
  const day = Number(dayParts[dayParts.length - 1] || 1);
  if (!year || month < 0) return 0;
  return new Date(year, month, day).getTime();
}

function getSearchableTreeText(events, event, visited = new Set()) {
  if (!event || visited.has(event.id)) return "";
  visited.add(event.id);
  return [
    event.title,
    event.description,
    event.venue,
    event.category,
    ...getChildren(events, event.id).map((child) => getSearchableTreeText(events, child, visited)),
  ].filter(Boolean).join(" ").toLowerCase();
}

function Events() {
  const { events = [], isEventsLoading } = useAdmin();
  const [selectedCategory, setSelectedCategory] = useState("ALL");
  const [searchQuery, setSearchQuery] = useState("");
  const [galleryEvent, setGalleryEvent] = useState(null);
  const [currentPhotoIdx, setCurrentPhotoIdx] = useState(0);
  const router = useRouter();
  const shouldReduce = useReducedMotion();

  const mainEvents = useMemo(
    () => events.filter((event) => !event.parent_event_id),
    [events]
  );

  const sortedMainEvents = useMemo(
    () => [...mainEvents].sort((a, b) => getEventTimestamp(b) - getEventTimestamp(a)),
    [mainEvents]
  );

  const categories = useMemo(() => {
    const unique = new Map();
    sortedMainEvents.forEach((event) => {
      const label = String(event.category || "").trim();
      if (label && !unique.has(label.toUpperCase())) unique.set(label.toUpperCase(), label);
    });
    return ["ALL", ...Array.from(unique.values())];
  }, [sortedMainEvents]);

  const filteredEvents = useMemo(() => {
    const query = searchQuery.toLowerCase().trim();
    return sortedMainEvents.filter((event) => {
      const matchesCategory = selectedCategory === "ALL" ||
        String(event.category || "").trim().toUpperCase() === String(selectedCategory).trim().toUpperCase();
      const searchableText = getSearchableTreeText(events, event);
      return matchesCategory && (!query || searchableText.includes(query));
    });
  }, [sortedMainEvents, events, selectedCategory, searchQuery]);

  const handleCloseGallery = () => {
    setGalleryEvent(null);
    setCurrentPhotoIdx(0);
  };
  const handlePrevPhoto = () => {
    if (!galleryEvent?.photos?.length) return;
    setCurrentPhotoIdx((prev) => prev > 0 ? prev - 1 : galleryEvent.photos.length - 1);
  };
  const handleNextPhoto = () => {
    if (!galleryEvent?.photos?.length) return;
    setCurrentPhotoIdx((prev) => prev < galleryEvent.photos.length - 1 ? prev + 1 : 0);
  };

  useEffect(() => {
    if (!galleryEvent) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") handleCloseGallery();
      if (e.key === "ArrowLeft") handlePrevPhoto();
      if (e.key === "ArrowRight") handleNextPhoto();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [galleryEvent]);

  const handleViewAll = () => {
    setSelectedCategory("ALL");
    setSearchQuery("");
    document.getElementById("events-grid")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleExplore = (event) => {
    if (event?.id) router.push(`/events/${encodeURIComponent(event.id)}`);
  };

  return (
    <section id="events" className="relative min-h-screen overflow-hidden bg-transparent pt-36 pb-24 sm:pt-40 sm:pb-28">
      <div className="pointer-events-none absolute -left-40 top-20 h-[480px] w-[480px] rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.15)_0%,rgba(2,132,199,0.08)_40%,transparent_70%)] blur-[75px]" />
      <div className="pointer-events-none absolute -right-40 bottom-20 h-[460px] w-[460px] rounded-full bg-[radial-gradient(circle,rgba(41,169,224,0.12)_0%,rgba(0,98,155,0.06)_40%,transparent_70%)] blur-[75px]" />

      <div className="relative mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <Pop delay={0}>
              <h2 className="max-w-2xl text-4xl font-bold leading-tight tracking-tight text-[#10243A] sm:text-5xl">
                Learn. Connect.
                <span className="text-liquid-shimmer bg-gradient-to-r from-[#00629B] via-[#0284C7] to-[#29A9E0] bg-clip-text text-transparent"> Experience at RNSIT.</span>
              </h2>
            </Pop>
            <Pop delay={0.1}>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-[#526477]">
                Explore hands-on technical workshops, inter-collegiate hackathons, distinguished expert lectures, and annual flagship symposiums organized by the IEEE Student Branch at R.N.S. Institute of Technology, Bengaluru.
              </p>
            </Pop>
          </div>
        </div>

        <Pop delay={0.1} className="mt-10 sm:mt-12">
          <section aria-label="Find events" className="relative border-y border-[#BFD8E6]/80 py-5 sm:py-6">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
              <div className="min-w-0">
                <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#00629B]">
                  <Filter size={13} strokeWidth={2.2} />
                  <span>Explore events</span>
                </div>
                <div className="mt-1.5 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <h3 className="text-xl font-bold tracking-tight text-[#10243A] sm:text-2xl">
                    Find your next event
                  </h3>
                  <span className="text-xs font-medium text-[#718397]">
                    {filteredEvents.length} of {mainEvents.length} events
                  </span>
                </div>
                <p className="mt-1 text-sm text-[#647588]">
                  Browse by category or search by name, topic, or venue.
                </p>
              </div>

              <div className="relative w-full lg:max-w-[340px] lg:shrink-0">
                <Search size={17} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#718397]" />
                <input
                  type="text"
                  placeholder="Search events..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  aria-label="Search events"
                  className="w-full rounded-full border border-[#CFE0E9] bg-white/80 py-3 pl-11 pr-11 text-sm text-[#10243A] shadow-[0_3px_12px_rgba(16,36,58,0.035)] outline-none transition duration-200 placeholder:text-[#91A0AE] hover:border-[#9CC7DC] focus:border-[#1683B8] focus:bg-white focus:ring-4 focus:ring-[#00629B]/[0.08]"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1.5 text-[#718397] transition hover:bg-[#EAF3F8] hover:text-[#10243A]"
                    aria-label="Clear search"
                  >
                    <X size={14} />
                  </button>
                )}
              </div>
            </div>

            <div className="mt-5 border-t border-[#DCE8EF]/80 pt-4">
              <div
                role="group"
                aria-label="Filter events by category"
                className="inline-flex max-w-full items-center gap-1 overflow-x-auto rounded-full border border-white/80 bg-white/55 p-1.5 shadow-[inset_0_1px_3px_rgba(16,36,58,0.045),0_5px_18px_rgba(16,36,58,0.035)] backdrop-blur-md [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              >
                {categories.map((cat) => {
                  const count =
                    cat === "ALL"
                      ? mainEvents.length
                      : mainEvents.filter(
                          (event) =>
                            String(event.category || "").trim().toUpperCase() ===
                            String(cat).trim().toUpperCase()
                        ).length;
                  const isSelected =
                    String(selectedCategory).trim().toUpperCase() ===
                    String(cat).trim().toUpperCase();

                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setSelectedCategory(cat)}
                      aria-pressed={isSelected}
                      className={`relative isolate inline-flex min-h-10 shrink-0 items-center justify-center gap-2 rounded-full px-4 py-2 text-[13px] font-semibold transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00629B] focus-visible:ring-offset-2 sm:px-5 sm:text-sm ${
                        isSelected
                          ? "text-white"
                          : "text-[#607487] hover:text-[#00629B]"
                      }`}
                    >
                      {isSelected && (
                        <motion.span
                          layoutId="event-category-active-pill"
                          transition={{ type: "spring", stiffness: 420, damping: 34 }}
                          className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-[#00629B] to-[#087FB8] shadow-[0_4px_13px_rgba(0,98,155,0.22)]"
                          aria-hidden="true"
                        />
                      )}
                      <span className="whitespace-nowrap">
                        {cat === "ALL"
                          ? "All events"
                          : String(cat).toLowerCase().replace(/\b\w/g, (letter) => letter.toUpperCase())}
                      </span>
                      <span
                        className={`inline-flex min-w-[19px] items-center justify-center rounded-full px-1.5 py-0.5 text-[10px] font-bold tabular-nums transition-colors duration-200 ${
                          isSelected
                            ? "bg-white/20 text-white"
                            : "bg-[#EAF1F5] text-[#8293A2]"
                        }`}
                      >
                        {count}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </section>
        </Pop>

        <div id="events-grid" className="scroll-mt-32">
          {isEventsLoading ? (
            <Pop className="mt-12 rounded-3xl border border-[#DCE5EC] bg-white p-12 text-center shadow-sm">
              <p className="text-sm font-medium text-[#526477]">Loading events...</p>
            </Pop>
          ) : filteredEvents.length === 0 ? (
            <Pop className="mt-12 rounded-3xl border border-[#DCE5EC] bg-white p-12 text-center shadow-sm">
              <Layers className="mx-auto text-[#00629B]" size={44} />
              <h3 className="mt-4 text-xl font-bold text-[#10243A]">No Matching Events Found</h3>
              <p className="mt-2 text-sm text-[#526477]">{searchQuery || selectedCategory !== "ALL" ? "No events match the selected filter or search keyword." : "Check back soon for new workshops, technical competitions, and hackathons."}</p>
              {(searchQuery || selectedCategory !== "ALL") && <button type="button" onClick={handleViewAll} className="ui-btn-liquid mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#00629B] to-[#0074B5] px-5 py-2.5 text-xs font-semibold text-white shadow-md">Reset Filters & View All</button>}
            </Pop>
          ) : (
            <div className="mt-8 grid items-stretch gap-5 md:grid-cols-2 xl:grid-cols-3">
              {filteredEvents.map((event) => {
                const isPast = isPastEvent(event);
                const coverImage = event.cover_image_url || event.image_url;
                const slideshowImages = Array.from(
                  new Set(
                    [
                      event.cover_image_url,
                      event.image_url,
                      ...(Array.isArray(event.photos) ? event.photos : []),
                    ].filter(Boolean)
                  )
                );
                const eventDateText = [getDateRangeLabel(event.date), event.month, event.year].filter(Boolean).join(" ");
                const eventMeta = [
                  ...(eventDateText ? [{ icon: "calendar", label: "Date", value: eventDateText }] : []),
                  ...(!isPast && event.time ? [{ icon: "clock", label: "Time", value: event.time }] : []),
                  ...(!isPast && event.venue ? [{ icon: "pin", label: "Venue", value: event.venue }] : []),
                ];
                return (
                  <div key={event.id}>
                    <PeekCard
                      className="h-full rounded-3xl"
                      peekData={{
                        type: "IEEE Event",
                        badge: event.category || "Event",
                        status: isPast ? "Completed" : "Upcoming",
                        statusTone: isPast ? "slate" : "emerald",
                        title: event.title,
                        image: coverImage || undefined,
                        description: event.description,
                        meta: eventMeta,
                        extraNoteLabel:
                          isPast && event.recap
                            ? "Event Recap"
                            : !isPast && event.registration_enabled
                              ? "Registration"
                              : undefined,
                        extraNote:
                          isPast && event.recap
                            ? event.recap
                            : !isPast && event.registration_enabled
                              ? event.registration_type === "team"
                                ? `Team size: ${event.min_team_size || 1}–${event.max_team_size || 4} members`
                                : "Individual registration available"
                              : undefined,
                        photos: Array.isArray(event.photos) && event.photos.length > 0 ? event.photos : undefined,
                        href: `/events/${encodeURIComponent(event.id)}`,
                        openLabel: isPast ? "View Event Details" : "Register for Event",
                      }}
                    >
                      <TiltCard className="h-full rounded-3xl">
                        <article
                          className="frosted-block relative flex h-full flex-col overflow-hidden rounded-3xl border border-[#DCE5EC] bg-white shadow-[0_8px_24px_rgba(16,36,58,0.06)] transition-[border-color] duration-300 group-hover:border-[#00629B]/35"
                        >
                          <div className={`relative h-40 shrink-0 overflow-hidden bg-gradient-to-br ${getEventHeaderGradient(event.category)} p-5`}>
                            <EventCardSlideshow images={slideshowImages} title={event.title} />
                            <div className="absolute -right-8 -top-8 h-36 w-36 rounded-full border border-white/20" />
                            <div className="absolute -bottom-16 -left-8 h-44 w-44 rounded-full border border-white/15" />
                            <div className="relative z-10 flex items-center justify-between gap-2">
                              <div className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/20 px-3.5 py-1 text-xs font-semibold tracking-wider text-white backdrop-blur-md shadow-sm">
                                <span className="h-1.5 w-1.5 rounded-full bg-[#29A9E0]" />
                                <span>{event.category}</span>
                              </div>
                              <span className={`rounded-full border border-white/25 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-md ${isPast ? "bg-slate-900/45" : "bg-emerald-700/45"}`}>
                                {isPast ? "Completed" : "Upcoming"}
                              </span>
                            </div>
                            {!isPast && (
                              <div className="absolute bottom-4 left-5 z-10 flex items-center gap-3">
                                <div className="flex h-14 min-w-[4.25rem] flex-col items-center justify-center rounded-2xl border border-white/40 bg-white/95 px-2 text-[#10243A] shadow-md backdrop-blur-md">
                                  <span className="whitespace-nowrap text-[17px] font-extrabold leading-none tracking-tight">{getDateRangeLabel(event.date)}</span>
                                  <span className="mt-1 text-[10px] font-bold tracking-wide text-[#00629B]">{event.month}</span>
                                </div>
                                <div className="text-xs font-semibold tracking-wider text-white drop-shadow-sm">YEAR {event.year}</div>
                              </div>
                            )}
                          </div>

                          <div className="flex flex-1 flex-col p-5">
                            <h3 className="text-lg font-bold leading-snug text-[#10243A] transition-colors duration-200 group-hover:text-[#00629B]">{event.title}</h3>
                            {event.description && <p className="mt-2 line-clamp-4 text-[13px] leading-5 text-[#526477]"><LinkifiedText linkClassName="text-[#00629B]">{event.description}</LinkifiedText></p>}

                            <div className="mt-auto space-y-2 border-t border-[#DCE5EC] pt-4">
                              {!isPast && (
                                <>
                                  <div className="flex items-center gap-2.5 text-[13px] text-[#526477]"><CalendarDays size={16} className="shrink-0 text-[#00629B]" /><span>{getDateRangeLabel(event.date)} {event.month} {event.year}</span></div>
                                  {event.time && <div className="flex items-center gap-2.5 text-[13px] text-[#526477]"><Clock size={16} className="shrink-0 text-[#29A9E0]" /><span>{event.time}</span></div>}
                                  {event.venue && <div className="flex items-center gap-2.5 text-[13px] text-[#526477]"><MapPin size={16} className="shrink-0 text-[#00629B]" /><span>{event.venue}</span></div>}
                                </>
                              )}
                            </div>

                            <div className="mt-4 flex flex-col gap-2">
                              {isPast ? (
                                <button type="button" onClick={() => handleExplore(event)} className="ui-btn-liquid flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#10243A] via-[#1A3856] to-[#10243A] px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:from-[#00629B] hover:via-[#0074B5] hover:to-[#0086CE]">
                                  View Event Details <ArrowRight size={16} />
                                </button>
                              ) : (
                                <button type="button" onClick={() => handleExplore(event)} className="ui-btn-liquid flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#00629B] via-[#0074B5] to-[#0086CE] px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:brightness-110">
                                  Register for Event <ArrowRight size={16} />
                                </button>
                              )}
                              {isPast && <p className="text-center text-[11px] font-medium uppercase tracking-wider text-slate-400">Event completed</p>}
                            </div>
                          </div>
                        </article>
                      </TiltCard>
                    </PeekCard>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {galleryEvent?.photos?.length > 0 && (
          <div className="ui-modal-backdrop fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4 backdrop-blur-md sm:p-6" onClick={handleCloseGallery}>
            <div className="ui-modal-panel relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#0F172A] text-white shadow-2xl" onClick={(e) => e.stopPropagation()}>
              <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
                <div className="min-w-0 pr-4">
                  <div className="flex items-center gap-2">
                    <span className="rounded-full bg-[#00629B]/50 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#38BDF8]">{galleryEvent.category || "Event"}</span>
                    <span className="text-xs text-slate-400">Photo {currentPhotoIdx + 1} of {galleryEvent.photos.length}</span>
                  </div>
                  <h3 className="mt-1 truncate text-base font-bold sm:text-lg">{galleryEvent.title}</h3>
                </div>
                <button type="button" onClick={handleCloseGallery} className="rounded-full p-2 text-slate-400 transition hover:bg-white/10 hover:text-white" aria-label="Close photo gallery"><X size={20} /></button>
              </div>
              <div className="relative flex min-h-[280px] max-h-[60vh] flex-1 select-none items-center justify-center overflow-hidden bg-black/60 p-4">
                <img src={galleryEvent.photos[currentPhotoIdx]} alt={`${galleryEvent.title} photo ${currentPhotoIdx + 1}`} className="max-h-[56vh] w-auto max-w-full rounded-xl object-contain shadow-2xl" />
                {galleryEvent.photos.length > 1 && (
                  <>
                    <button type="button" onClick={handlePrevPhoto} className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-black/60 p-2.5 text-white backdrop-blur-sm transition hover:bg-white/20" aria-label="Previous photo"><ChevronLeft size={24} /></button>
                    <button type="button" onClick={handleNextPhoto} className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-black/60 p-2.5 text-white backdrop-blur-sm transition hover:bg-white/20" aria-label="Next photo"><ChevronRight size={24} /></button>
                  </>
                )}
              </div>
              {galleryEvent.photos.length > 1 && (
                <div className="flex gap-2.5 overflow-x-auto border-t border-white/10 bg-[#0a0f1d]/90 p-3">
                  {galleryEvent.photos.map((photo, idx) => (
                    <button key={idx} type="button" onClick={() => setCurrentPhotoIdx(idx)} className={`relative h-14 w-20 shrink-0 overflow-hidden rounded-lg border-2 transition ${currentPhotoIdx === idx ? "border-[#38BDF8] opacity-100 ring-2 ring-[#38BDF8]/40" : "border-transparent opacity-50 hover:opacity-85"}`}>
                      <img src={photo} alt={`Thumbnail ${idx + 1}`} className="h-full w-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export default Events;
