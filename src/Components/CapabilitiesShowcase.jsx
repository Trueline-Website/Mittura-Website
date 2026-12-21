import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Reveal } from "./MotionPrimitives";

const GROUPS = {
  construction: {
    num: "01",
    title: "Construction & Contracting",
    subtitle: "Civil • Interiors • MEP • Modular • Infrastructure",
    statement: "Pioneering Distinction across Portfolios. Transforming Ideas into Reality.",
    items: [
      {
        label: "CIVIL",
        to: "/construction/civil",
        image: "/services/construction_1.png",
      },
      {
        label: "INTERIORS",
        to: "/construction/interiors",
        image: "/mittura-projects/etisalat-1.png",
      },
      {
        label: "MEP",
        to: "/construction/mep",
        image: "/services/mep_2.png",
      },
      {
        label: "MODULAR",
        to: "/construction/modular",
        image: "/generated/construction-modular.jpg",
      },
      {
        label: "INFRASTRUCTURE",
        to: "/construction/infrastructure",
        image: "/generated/construction-infrastructure.jpg",
      },
    ],
  },
  hospitality: {
    num: "02",
    title: "Hospitality & FF&E",
    subtitle: "Bespoke Interior • Joinery • F&B Lounge & Fitout • Turnkey Hospitality",
    statement: "Curating Bespoke Interiors. Elevating Every Guest Experience.",
    items: [
      {
        label: "BESPOKE INTERIOR",
        to: "/hospitality/bespoke-interior",
        image: "/mittura-projects/akoya-2.png",
      },
      {
        label: "JOINERY",
        to: "/hospitality/joinery",
        image: "/generated/hospitality-joinery.jpg",
      },
      {
        label: "F&B LOUNGE & FITOUT",
        to: "/hospitality/fb-lounge-fitout",
        image: "/generated/hospitality-fb-lounge.jpg",
      },
      {
        label: "TURNKEY HOSPITALITY",
        to: "/hospitality/turnkey-hospitality",
        image: "/mittura-projects/private-villa-3.png",
      },
    ],
  },
};

export default function CapabilitiesShowcase() {
  const reduce = useReducedMotion();
  const [groupKey, setGroupKey] = useState("construction");
  const [activeIndex, setActiveIndex] = useState(0);

  const currentGroup = GROUPS[groupKey];
  const activeItem = currentGroup.items[activeIndex] || currentGroup.items[0];

  const handleGroupSwitch = (key) => {
    setGroupKey(key);
    setActiveIndex(0);
  };

  return (
    <section
      id="divisions"
      className="w-full bg-white text-black py-28 lg:py-40 px-6 sm:px-12 lg:px-20 xl:px-28 select-none"
    >
      <div className="max-w-7xl mx-auto">
        {/* ALIGNED SECTION HEADER & DIVISION SELECTOR */}
        <Reveal className="mb-16 lg:mb-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8b2626] block mb-2.5">
                Core Divisions
              </span>
              <h2 className="font-editorial text-3xl sm:text-4xl font-normal text-black">
                Two Specialized Pillars
              </h2>
            </div>
            <Link
              to="/portfolio"
              className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-black hover:text-[#8b2626] transition-colors group"
            >
              <span>Explore Full Portfolio</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#8b2626] group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div
            role="tablist"
            aria-label="Mittura Divisions"
            className="grid grid-cols-1 md:grid-cols-2 border border-black/15"
          >
            {Object.entries(GROUPS).map(([key, grp], idx) => {
              const isActive = groupKey === key;
              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleGroupSwitch(key)}
                  className={`group relative text-left px-7 py-6 sm:px-9 sm:py-7 transition-all duration-300 cursor-pointer flex items-center justify-between gap-6 ${
                    idx === 0 ? "border-b md:border-b-0 md:border-r border-black/15" : ""
                  } ${
                    isActive
                      ? "bg-mittura-gradient text-white"
                      : "bg-white text-black hover:bg-[#F7F7F7]"
                  }`}
                >
                  <div>
                    <span
                      className={`text-[11px] font-semibold uppercase tracking-[0.22em] block mb-1.5 ${
                        isActive ? "text-white/80" : "text-[#8b2626]"
                      }`}
                    >
                      Division {grp.num}
                    </span>
                    <span className="font-editorial text-2xl sm:text-[26px] font-normal block leading-snug">
                      {grp.title}
                    </span>
                    <span
                      className={`text-[11px] uppercase tracking-[0.12em] mt-1.5 block ${
                        isActive ? "text-white/75" : "text-black/55"
                      }`}
                    >
                      {grp.subtitle}
                    </span>
                  </div>

                  <span
                    className={`w-10 h-10 rounded-full border flex items-center justify-center shrink-0 transition-all duration-300 ${
                      isActive
                        ? "border-white/50 bg-white text-[#8b2626]"
                        : "border-black/15 text-black/60 group-hover:border-[#8b2626] group-hover:text-[#8b2626]"
                    }`}
                  >
                    <ArrowRight
                      className={`w-4 h-4 transition-transform duration-300 ${
                        isActive ? "rotate-90" : "group-hover:translate-x-0.5"
                      }`}
                    />
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* 3-Column Editorial Showcase aligned to the division cards above */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* LEFT: INTERACTIVE DISCIPLINE LIST */}
          <Reveal x={-18} y={0} className="lg:col-span-3 flex flex-col items-stretch border-t border-black/10">
            {currentGroup.items.map((item, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={item.label}
                  type="button"
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => setActiveIndex(idx)}
                  className={`relative flex items-center justify-between py-4 pl-4 pr-2 border-b border-black/10 text-left text-xs font-semibold uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                    isSelected
                      ? "text-[#8b2626]"
                      : "text-black/60 hover:text-black"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="showcase-discipline-bar"
                      transition={
                        reduce ? { duration: 0 } : { type: "spring", stiffness: 450, damping: 35 }
                      }
                      className="absolute left-0 top-2 bottom-2 w-[2px] bg-[#8b2626]"
                    />
                  )}
                  <span>{item.label}</span>
                  <span
                    className={`text-[10px] tracking-[0.18em] ${
                      isSelected ? "text-[#8b2626]" : "text-black/30"
                    }`}
                  >
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                </button>
              );
            })}
          </Reveal>

          {/* CENTER: SQUARE ARCHITECTURAL IMAGE */}
          <Reveal delay={0.1} className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-[440px] aspect-square overflow-hidden bg-[#F7F7F7]">
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeItem.image}
                  src={activeItem.image}
                  alt={activeItem.label}
                  initial={reduce ? { opacity: 1 } : { opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="w-full h-full object-cover"
                />
              </AnimatePresence>
            </div>
          </Reveal>

          {/* RIGHT: MINIMAL EDITORIAL SERIF STATEMENT */}
          <Reveal x={18} y={0} delay={0.15} className="lg:col-span-4">
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8b2626] block mb-3">
              {currentGroup.num} • {activeItem.label}
            </span>
            <AnimatePresence mode="wait">
              <motion.h3
                key={groupKey}
                initial={reduce ? { opacity: 1 } : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
                transition={{ duration: 0.35 }}
                className="font-editorial text-3xl sm:text-4xl font-normal text-black leading-[1.2] mb-7"
              >
                {currentGroup.statement}
              </motion.h3>
            </AnimatePresence>

            <Link
              to={activeItem.to}
              className="inline-flex items-center gap-2.5 px-6 py-3 bg-[#8b2626] hover:bg-[#40181A] text-white text-[11px] font-semibold uppercase tracking-[0.18em] transition-colors group"
            >
              <span>Explore {activeItem.label}</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-300" />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
