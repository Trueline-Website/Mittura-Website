import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import projectsData from "../data/projects.json";
import { Reveal } from "./MotionPrimitives";

const FILTERS = [
  { key: "all", label: "ALL" },
  { key: "ongoing", label: "ONGOING" },
  { key: "completed", label: "COMPLETED" },
  { key: "upcoming", label: "UPCOMING" },
];

export default function ProminentProjects() {
  const reduce = useReducedMotion();
  const [activeFilter, setActiveFilter] = useState("all");
  const [isPaused, setIsPaused] = useState(false);

  const visibleProjects =
    activeFilter === "all"
      ? projectsData
      : projectsData.filter((p) => p.status === activeFilter);

  const total = visibleProjects.length;
  const isCompact = total > 0 && total < 4;
  // Duplicate items cleanly so translate3d(-50%, 0, 0) loops seamlessly without any jump
  const marqueeItems = [...visibleProjects, ...visibleProjects];
  const durationSeconds = Math.max(36, total * 6.5);

  const handleFilterChange = (key) => {
    setActiveFilter(key);
    setIsPaused(false);
  };

  return (
    <section
      id="portfolio"
      aria-roledescription="carousel"
      aria-label="Prominent Projects Continuous Slider"
      className="w-full bg-mittura-gradient text-white py-16 sm:py-24 lg:py-36 overflow-hidden select-none"
    >
      {/* TOP HEADER + MINIMAL PILL FILTERS */}
      <div className="max-w-7xl mx-auto px-5 sm:px-10 lg:px-20 mb-10 sm:mb-14 lg:mb-18">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <h2 className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-normal text-white leading-[1.12] max-w-md">
            Our Prominent Projects
          </h2>

          <div className="flex flex-wrap items-center gap-2.5">
            {FILTERS.map((f) => {
              const isActive = activeFilter === f.key;
              return (
                <button
                  key={f.key}
                  type="button"
                  onClick={() => handleFilterChange(f.key)}
                  className={`relative px-5 py-2 rounded-none text-[11px] font-semibold uppercase tracking-[0.14em] border transition-colors cursor-pointer ${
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
                      className="absolute inset-0 rounded-none bg-white"
                    />
                  )}
                  <span className="relative z-10">{f.label}</span>
                </button>
              );
            })}
          </div>
        </Reveal>
      </div>

      {/* CONTINUOUS AUTO-SLIDE STAGE (HOLDS POSITION ON HOVER) */}
      {total === 0 ? (
        <div className="max-w-4xl mx-auto px-6 text-center py-14 text-white/80 text-sm tracking-wide">
          No upcoming projects are open to share yet. You can browse our current and completed work below.
        </div>
      ) : isCompact ? (
        <div
          className={`mx-auto px-6 sm:px-10 grid gap-8 ${
            total === 1
              ? "max-w-md grid-cols-1"
              : "max-w-5xl grid-cols-1 sm:grid-cols-2"
          }`}
        >
          {visibleProjects.map((project) => (
            <Link
              key={project.id}
              to={`/projects/${project.id}`}
              className="group relative block aspect-[4/4.3] overflow-hidden bg-[#5c1c1c] transition-all duration-700 shadow-[0_20px_50px_rgba(92,28,28,0.4)]"
            >
              <img
                src={project.mainImage}
                alt={project.name}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover brightness-95 group-hover:brightness-105 group-hover:scale-105 transition-all duration-700"
              />
              <div className="absolute inset-0 bg-mittura-card-overlay" />

              <span className="absolute top-4 right-4 w-8 h-8 rounded-none bg-white text-black flex items-center justify-center opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 shadow-md">
                <ArrowUpRight className="w-4 h-4" />
              </span>

              <div className="absolute inset-x-0 bottom-0 p-6 flex items-end justify-between gap-4">
                <h3 className="font-editorial text-xl sm:text-2xl font-normal text-white leading-tight">
                  {project.name}
                </h3>
                <span className="text-[11px] uppercase tracking-[0.14em] text-white/90 font-semibold shrink-0">
                  {project.status}
                </span>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div
          key={activeFilter}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={() => setIsPaused(true)}
          onTouchEnd={() => setIsPaused(false)}
          className="relative w-full overflow-hidden py-2"
        >
          <div
            style={{ "--marquee-duration": `${durationSeconds}s` }}
            className={`prominent-marquee-track ${isPaused ? "is-paused" : ""}`}
          >
            {marqueeItems.map((project, idx) => (
              <div
                key={`${activeFilter}-${project.id}-${idx}`}
                className="shrink-0 w-[76vw] sm:w-[44vw] lg:w-[27vw] max-w-[390px] pr-6 sm:pr-8 box-content"
              >
                <Link
                  to={`/projects/${project.id}`}
                  onFocus={() => setIsPaused(true)}
                  onBlur={() => setIsPaused(false)}
                  className="group relative block w-full aspect-[4/4.4] overflow-hidden bg-[#5c1c1c] shadow-[0_20px_50px_rgba(92,28,28,0.4)]"
                >
                  <img
                    src={project.mainImage}
                    alt={project.name}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover brightness-95 group-hover:brightness-105 group-hover:scale-105 transition-all duration-700"
                  />
                  <div className="absolute inset-0 bg-mittura-card-overlay" />

                  <span className="absolute top-4 right-4 w-8 h-8 rounded-none bg-white text-black flex items-center justify-center opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 shadow-md">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>

                  <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 flex items-end justify-between gap-3">
                    <h3 className="font-editorial text-xl sm:text-2xl font-normal text-white leading-[1.15]">
                      {project.name}
                    </h3>
                    <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-white/90 shrink-0">
                      {project.status}
                    </span>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* CENTERED VIEW ALL PROJECTS CTA */}
      <div className="max-w-7xl mx-auto px-5 sm:px-10 lg:px-20 mt-10 sm:mt-14 flex justify-center">
        <Link
          to={activeFilter === "all" ? "/projects" : `/projects/${activeFilter}`}
          className="group inline-flex items-center gap-2 px-8 py-3 rounded-none border border-white/55 hover:bg-white hover:text-black text-white text-[11px] font-semibold uppercase tracking-[0.18em] transition-colors"
        >
          <span>View All Projects</span>
          <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
        </Link>
      </div>
    </section>
  );
}
