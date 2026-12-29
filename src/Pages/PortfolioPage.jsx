import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import projectsData from "../data/projects.json";
import logoWhite from "../assets/mitturafooter.png";
import ProjectCardImage from "../Components/ProjectCardImage";
import { HeroTextMotion } from "../Components/MotionPrimitives";

const statusTabs = [
  { key: "all", label: "All Projects", to: "/projects" },
  { key: "ongoing", label: "Ongoing", to: "/projects/ongoing" },
  { key: "completed", label: "Completed", to: "/projects/completed" },
  { key: "upcoming", label: "Upcoming", to: "/projects/upcoming" },
];

const statusTitles = {
  all: "Projects",
  ongoing: "Ongoing Projects",
  completed: "Completed Projects",
  upcoming: "Upcoming Projects",
};

export default function PortfolioPage({ initialStatus = "all" }) {
  const reduce = useReducedMotion();
  const [categoryByStatus, setCategoryByStatus] = useState({});
  const activeStatus = initialStatus;
  const activeCategory = categoryByStatus[activeStatus] ?? "All";

  const setActiveCategory = (cat) => {
    setCategoryByStatus((prev) => ({ ...prev, [activeStatus]: cat }));
  };

  const categories = ["All", "Commercial", "Residential", "Hospitality", "Healthcare", "Retail"];

  const filteredProjects = projectsData.filter((p) => {
    const matchesStatus = activeStatus === "all" || p.status === activeStatus;
    const matchesCat = activeCategory === "All" || p.category === activeCategory;
    return matchesStatus && matchesCat;
  });

  const pageTitle = statusTitles[activeStatus] || statusTitles.all;

  return (
    <div className="w-full bg-white text-black font-sans antialiased">
      {/* COMPACT ARCHITECTURAL BANNER */}
      <section className="relative w-full h-[34vh] sm:h-[42vh] min-h-[260px] sm:min-h-[320px] bg-mittura-gradient text-white overflow-hidden select-none flex items-end pb-14 pt-28">
        <img
          src="/hero-bg.jpg"
          alt={pageTitle}
          className="absolute inset-0 w-full h-full object-cover opacity-45"
        />
        <div className="absolute inset-0 bg-mittura-overlay" />

        <HeroTextMotion key={activeStatus} className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-12 lg:px-20 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <h1 className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-normal text-white">
            {pageTitle}
          </h1>

          <div className="flex items-center gap-2 text-xs text-white/85">
            <Link to="/" className="font-semibold text-white hover:underline">
              Home
            </Link>
            <span>&gt;</span>
            <span>{pageTitle}</span>
          </div>
        </HeroTextMotion>
      </section>

      {/* FILTER BAR */}
      <div className="w-full bg-white border-b border-black/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-10 lg:px-20 py-6 sm:py-7 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="w-full lg:w-auto flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-3 sm:gap-8">
            {statusTabs.map((tab) => {
              const isCurrent = activeStatus === tab.key;
              return (
                <Link
                  key={tab.key}
                  to={tab.to}
                  aria-current={isCurrent ? "page" : undefined}
                  className={`relative text-xs uppercase tracking-[0.14em] pb-1.5 transition-colors whitespace-nowrap ${
                    isCurrent
                      ? "text-[#8b2626] font-semibold"
                      : "text-black/60 hover:text-black"
                  }`}
                >
                  {tab.label}
                  {isCurrent && (
                    <motion.span
                      layoutId="projects-status-line"
                      transition={
                        reduce ? { duration: 0 } : { type: "spring", stiffness: 450, damping: 35 }
                      }
                      className="absolute inset-x-0 bottom-0 h-[1.5px] bg-[#8b2626]"
                    />
                  )}
                </Link>
              );
            })}
          </div>

          <div className="w-full lg:w-auto flex flex-wrap items-center justify-center lg:justify-end gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-3 py-1.5 text-[11px] uppercase tracking-[0.12em] border transition-colors cursor-pointer whitespace-nowrap ${
                  activeCategory === cat
                    ? "bg-[#8b2626] border-[#8b2626] text-white"
                    : "bg-white border-black/15 text-black hover:border-[#8b2626]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* CLEAN BORDERLESS 3-COLUMN GRID */}
      <section className="py-16 sm:py-24 lg:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-10 lg:px-20">
          {filteredProjects.length === 0 ? (
            <div className="py-16 text-center">
              <p className="font-editorial text-2xl text-black mb-3">
                No projects match this filter.
              </p>
              <button
                type="button"
                onClick={() => setActiveCategory("All")}
                className="text-xs uppercase tracking-[0.14em] text-[#8b2626] hover:underline cursor-pointer"
              >
                Reset Filter
              </button>
            </div>
          ) : (
            <motion.div
              layout
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-16"
            >
              <AnimatePresence mode="popLayout">
                {filteredProjects.map((project, idx) => (
                  <motion.div
                    layout
                    key={project.id}
                    initial={reduce ? { opacity: 1 } : { opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
                    transition={{
                      duration: 0.45,
                      delay: (idx % 3) * 0.06,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                  >
                    <Link to={`/projects/${project.id}`} className="group block">
                      <div className="relative aspect-[4/3] overflow-hidden bg-[#F7F7F7] mb-4">
                        <ProjectCardImage project={project} logoWhite={logoWhite} />
                      </div>

                      <div className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.16em] mb-1">
                        <span className="text-[#8b2626]">{project.status}</span>
                        <span className="text-black/45">{project.category}</span>
                      </div>

                      <h2 className="font-editorial text-2xl font-normal text-black group-hover:text-[#8b2626] transition-colors">
                        {project.name}
                      </h2>
                    </Link>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          )}
        </div>
      </section>
    </div>
  );
}
