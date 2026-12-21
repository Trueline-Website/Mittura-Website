import React, { useState, useEffect, useCallback, useRef } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Pause, Play, ArrowUpRight } from "lucide-react";
import projectsData from "../data/projects.json";
import { Reveal } from "./MotionPrimitives";

const FILTERS = [
  { key: "all", label: "ALL" },
  { key: "ongoing", label: "ONGOING" },
  { key: "completed", label: "COMPLETED" },
  { key: "upcoming", label: "UPCOMING" },
];

const AUTO_SLIDE_MS = 3800;

export default function ProminentProjects() {
  const reduce = useReducedMotion();
  const [activeFilter, setActiveFilter] = useState("all");
  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isPaused, setIsPaused] = useState(false);
  const [isHoveringTrack, setIsHoveringTrack] = useState(false);
  const [hoveredSlot, setHoveredSlot] = useState(null);
  const touchStartX = useRef(null);

  const visibleProjects =
    activeFilter === "all"
      ? projectsData
      : projectsData.filter((p) => p.status === activeFilter);

  const total = visibleProjects.length;
  const activeIndex = total > 0 ? ((step % total) + total) % total : 0;
  const effectivelyPaused = isPaused || isHoveringTrack;

  const goNext = useCallback(() => {
    setDirection(1);
    setStep((s) => s + 1);
  }, []);

  const goPrev = useCallback(() => {
    setDirection(-1);
    setStep((s) => s - 1);
  }, []);

  const handleFilterChange = (key) => {
    setActiveFilter(key);
    setStep(0);
    setHoveredSlot(null);
  };

  // Seamless auto-slide timer
  useEffect(() => {
    if (effectivelyPaused || reduce || total <= 1) return;
    const timer = setInterval(() => {
      setDirection(1);
      setStep((s) => s + 1);
    }, AUTO_SLIDE_MS);
    return () => clearInterval(timer);
  }, [effectivelyPaused, reduce, total]);

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const delta = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(delta) > 45) {
      if (delta < 0) goNext();
      else goPrev();
    }
    touchStartX.current = null;
  };

  const activeProject = visibleProjects[activeIndex] || visibleProjects[0];

  // When fewer than 4 items exist (e.g. Ongoing / Upcoming), center cleanly
  const isCompact = total < 4;
  const slots = isCompact
    ? visibleProjects.map((_, idx) => idx)
    : [step - 2, step - 1, step, step + 1, step + 2];

  return (
    <section
      id="portfolio"
      aria-roledescription="carousel"
      aria-label="Prominent Projects Auto Slider"
      className="w-full bg-mittura-gradient text-white py-28 lg:py-40 overflow-hidden select-none"
    >
      {/* TOP HEADER + MINIMAL PILL FILTERS */}
      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-20 mb-16 lg:mb-20">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <h2 className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-normal text-white leading-[1.12] max-w-md">
            Explore our Most Prominent Projects
          </h2>

          <div className="flex flex-wrap items-center gap-2.5">
            {FILTERS.map((f) => {
              const isActive = activeFilter === f.key;
              return (
                <button
                  key={f.key}
                  type="button"
                  onClick={() => handleFilterChange(f.key)}
                  className={`relative px-5 py-2 rounded-full text-[11px] font-semibold uppercase tracking-[0.14em] border transition-colors cursor-pointer ${
                    isActive
                      ? "border-white text-black"
                      : "bg-transparent border-white/50 text-white hover:border-white"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="prominent-filter-pill"
                      transition={
                        reduce
                          ? { duration: 0 }
                          : { type: "spring", stiffness: 420, damping: 32 }
                      }
                      className="absolute inset-0 rounded-full bg-white"
                    />
                  )}
                  <span className="relative z-10">{f.label}</span>
                </button>
              );
            })}
          </div>
        </Reveal>
      </div>

      {/* SLIDER STAGE */}
      {isCompact ? (
        <div className="max-w-5xl mx-auto px-6 sm:px-10 grid grid-cols-1 sm:grid-cols-2 gap-8">
          {visibleProjects.map((project, idx) => {
            const isSpotlight = idx === activeIndex;
            return (
              <Link
                key={project.id}
                to={`/projects/${project.id}`}
                onMouseEnter={() => setStep(idx)}
                className="group relative block aspect-[4/4.3] overflow-hidden bg-[#5c1c1c] transition-all duration-700"
              >
                <img
                  src={project.mainImage}
                  alt={project.name}
                  className={`w-full h-full object-cover transition-all duration-700 ${
                    isSpotlight
                      ? "brightness-105 scale-[1.03]"
                      : "brightness-85 group-hover:brightness-100 group-hover:scale-105"
                  }`}
                />
                <div className="absolute inset-0 bg-mittura-card-overlay" />
                <div className="absolute inset-x-0 bottom-0 p-6 flex items-end justify-between gap-4">
                  <h3 className="font-editorial text-2xl sm:text-3xl font-normal text-white leading-tight">
                    {project.name}
                  </h3>
                  <span className="text-[11px] uppercase tracking-[0.14em] text-white/90 font-semibold shrink-0">
                    {project.status}
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      ) : (
        <div
          onMouseEnter={() => setIsHoveringTrack(true)}
          onMouseLeave={() => {
            setIsHoveringTrack(false);
            setHoveredSlot(null);
          }}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="relative w-full h-[430px] sm:h-[450px] lg:h-[480px] flex items-center justify-center overflow-hidden"
        >
          <AnimatePresence initial={false} custom={direction}>
            {slots.map((slotIndex) => {
              const offset = slotIndex - step; // -2, -1, 0, 1, 2
              const projectIndex = ((slotIndex % total) + total) % total;
              const project = visibleProjects[projectIndex];
              const isCenter = offset === 0;
              const isSpotlight =
                hoveredSlot !== null ? hoveredSlot === slotIndex : isCenter;

              const enterOffset = direction >= 0 ? 3 : -3;
              const exitOffset = direction >= 0 ? -3 : 3;

              return (
                <motion.div
                  key={`${activeFilter}-${slotIndex}`}
                  custom={direction}
                  initial={
                    reduce
                      ? { opacity: 0 }
                      : {
                          x: `${enterOffset * 107}%`,
                          opacity: 0,
                          scale: 0.94,
                        }
                  }
                  animate={{
                    x: `${offset * 107}%`,
                    opacity: Math.abs(offset) <= 1 ? 1 : 0.45,
                    scale: isCenter ? 1.01 : 0.97,
                  }}
                  exit={
                    reduce
                      ? { opacity: 0 }
                      : {
                          x: `${exitOffset * 107}%`,
                          opacity: 0,
                          scale: 0.92,
                        }
                  }
                  transition={{
                    duration: reduce ? 0 : 0.8,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  style={{ zIndex: isCenter ? 20 : 10 - Math.abs(offset) }}
                  onMouseEnter={() => setHoveredSlot(slotIndex)}
                  onMouseLeave={() => setHoveredSlot(null)}
                  className="absolute w-[74vw] sm:w-[42vw] lg:w-[27vw] max-w-[390px] aspect-[4/4.4]"
                >
                  <Link
                    to={`/projects/${project.id}`}
                    className="group relative block w-full h-full overflow-hidden bg-[#5c1c1c] shadow-[0_20px_50px_rgba(92,28,28,0.4)]"
                  >
                    <img
                      src={project.mainImage}
                      alt={project.name}
                      className={`w-full h-full object-cover transition-all duration-700 ${
                        isSpotlight
                          ? "brightness-105 scale-[1.03]"
                          : "brightness-85 group-hover:brightness-100"
                      }`}
                    />
                    <div className="absolute inset-0 bg-mittura-card-overlay" />

                    {/* Subtle hover arrow top-right */}
                    <span className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white text-black flex items-center justify-center opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 shadow-md">
                      <ArrowUpRight className="w-4 h-4" />
                    </span>

                    {/* Clean Minimal Bottom Title & Status */}
                    <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 flex items-end justify-between gap-3">
                      <h3 className="font-editorial text-xl sm:text-2xl font-normal text-white leading-[1.15]">
                        {project.name}
                      </h3>
                      <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-white/90 shrink-0">
                        {project.status}
                      </span>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      )}

      {/* CLEAN MINIMAL CONTROLS & VIEW ALL */}
      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-20 mt-14 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3.5">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous project"
            className="w-9 h-9 rounded-full border border-white/40 hover:border-white hover:bg-white hover:text-black text-white inline-flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => setIsPaused((p) => !p)}
            aria-label={isPaused ? "Play project slider" : "Pause project slider"}
            className="w-9 h-9 rounded-full border border-white/40 hover:border-white hover:bg-white hover:text-black text-white inline-flex items-center justify-center transition-colors cursor-pointer"
          >
            {isPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
          </button>

          <button
            type="button"
            onClick={goNext}
            aria-label="Next project"
            className="w-9 h-9 rounded-full border border-white/40 hover:border-white hover:bg-white hover:text-black text-white inline-flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>

          <div className="hidden sm:block w-28 md:w-36 h-[1.5px] bg-white/25 overflow-hidden ml-1">
            <motion.div
              key={`proj-progress-${activeFilter}-${activeIndex}-${effectivelyPaused}`}
              initial={{ scaleX: reduce || effectivelyPaused ? 1 : 0 }}
              animate={{ scaleX: 1 }}
              transition={{
                duration: reduce || effectivelyPaused ? 0 : AUTO_SLIDE_MS / 1000,
                ease: "linear",
              }}
              className="h-full w-full bg-white origin-left"
            />
          </div>

          <span className="font-sans text-xs text-white/85 tracking-wider">
            {String(activeIndex + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
          </span>

          {activeProject && (
            <span className="hidden lg:inline-block text-[11px] uppercase tracking-[0.16em] text-white/65 pl-3 border-l border-white/25 truncate max-w-[210px]">
              {activeProject.name}
            </span>
          )}
        </div>

        <Link
          to={activeFilter === "all" ? "/projects" : `/projects/${activeFilter}`}
          className="group inline-flex items-center gap-2 px-7 py-2.5 rounded-full border border-white/55 hover:bg-white hover:text-black text-white text-[11px] font-semibold uppercase tracking-[0.18em] transition-colors"
        >
          <span>View All Projects</span>
          <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
        </Link>
      </div>
    </section>
  );
}
