import React, { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import {
  ShieldCheck,
  HardHat,
  Lightbulb,
  Cpu,
  Hammer,
  Leaf,
  ArrowRight,
} from "lucide-react";
import { Reveal } from "./MotionPrimitives";

const PILLARS = [
  {
    num: "01",
    slug: "quality",
    badge: "24-Month Guarantee",
    metric: "ISO 9001 • QC",
    title: "Quality Assurance",
    desc: "Multi-stage site inspections and laboratory verification backed by our 24-Month Guarantee.",
    icon: ShieldCheck,
    side: "left",
  },
  {
    num: "02",
    slug: "technology",
    badge: "Digital Twin",
    metric: "LOD 400 BIM",
    title: "Building Information Modeling",
    desc: "3D BIM clash detection and smart MEP integration before breaking ground.",
    icon: Cpu,
    side: "right",
  },
  {
    num: "03",
    slug: "health-safety",
    badge: "Certified HSE",
    metric: "1M+ Safe Hours",
    title: "Zero-Harm Site Safety",
    desc: "Over 1,000,000+ safe man-hours governed by full-time certified HSE officers.",
    icon: HardHat,
    side: "left",
  },
  {
    num: "04",
    slug: "innovation",
    badge: "Modular Agile",
    metric: "Fast-Track Build",
    title: "Value Engineering & Modular",
    desc: "Off-site prefabrication and agile methodologies compressing handover timelines.",
    icon: Lightbulb,
    side: "right",
  },
  {
    num: "05",
    slug: "craftsmanship",
    badge: "Atelier Joinery",
    metric: "Bespoke Finishes",
    title: "Bespoke Craftsmanship",
    desc: "In-house master joinery, natural stonework, and museum-grade interior detailing.",
    icon: Hammer,
    side: "left",
  },
  {
    num: "06",
    slug: "sustainability",
    badge: "Green Built",
    metric: "Al Sa'fat • LEED",
    title: "Sustainable Execution",
    desc: "Al Sa'fat and LEED-aligned energy systems and responsible material sourcing.",
    icon: Leaf,
    side: "right",
  },
];

export default function InnovationTimeline() {
  const reduce = useReducedMotion();
  const timelineRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 75%", "end 65%"],
  });
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section className="w-full bg-white text-black py-28 lg:py-44 px-6 sm:px-12 lg:px-20 select-none">
      <div className="max-w-5xl mx-auto">
        <Reveal>
          <span className="block text-center text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8b2626] mb-4">
            Engineering Pillars
          </span>
          <h2 className="font-editorial text-3xl sm:text-5xl font-normal text-black text-center leading-[1.15] max-w-xl mx-auto mb-24 lg:mb-28">
            A Business Driven by Innovation and Execution
          </h2>
        </Reveal>

        {/* VERTICAL BRAND RED CENTER LINE (SCROLL-DRAWN) + STAGGERED ARCHITECTURAL PILLARS */}
        <div ref={timelineRef} className="relative">
          <div
            className="hidden md:block absolute left-1/2 top-0 bottom-0 w-[1px] bg-[#8b2626]/15 -translate-x-1/2"
            aria-hidden="true"
          />
          <motion.div
            aria-hidden="true"
            style={{ scaleY: reduce ? 1 : lineScaleY }}
            className="hidden md:block absolute left-1/2 top-0 bottom-0 w-[2px] bg-[#8b2626] origin-top -translate-x-1/2"
          />

          <div className="space-y-14 md:space-y-16">
            {PILLARS.map((item) => {
              const Icon = item.icon;
              const isLeft = item.side === "left";

              const contentCard = (
                <Link
                  to={`/expertise/${item.slug}`}
                  className={`group relative block p-7 sm:p-8 bg-white hover:bg-[#8b2626]/[0.03] border border-black/10 hover:border-[#8b2626]/50 transition-all duration-300 ${
                    isLeft ? "md:text-right" : "md:text-left"
                  }`}
                >
                  {/* Subtle animated corner accents */}
                  <span className="absolute top-0 left-0 w-2 h-2 border-t border-l border-transparent group-hover:border-[#8b2626] transition-colors" />
                  <span className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-transparent group-hover:border-[#8b2626] transition-colors" />

                  <div
                    className={`flex items-center gap-3 mb-4 ${
                      isLeft ? "md:justify-end" : "md:justify-start"
                    }`}
                  >
                    <span className="w-11 h-11 rounded-full bg-[#8b2626]/10 border border-[#8b2626]/20 group-hover:bg-[#8b2626] group-hover:border-[#8b2626] flex items-center justify-center transition-colors duration-300">
                      <Icon className="w-5 h-5 text-[#8b2626] group-hover:text-white stroke-[1.5] transition-colors duration-300" />
                    </span>
                    <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#8b2626]">
                      {item.badge}
                    </span>
                  </div>

                  <h3 className="font-editorial text-2xl font-normal text-black group-hover:text-[#8b2626] transition-colors mb-2.5">
                    {item.title}
                  </h3>
                  <p
                    className={`text-xs sm:text-sm text-black/65 leading-relaxed max-w-sm ${
                      isLeft ? "md:ml-auto" : ""
                    }`}
                  >
                    {item.desc}
                  </p>

                  <span
                    className={`mt-5 inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-black/50 group-hover:text-[#8b2626] transition-colors ${
                      isLeft ? "md:flex-row-reverse" : ""
                    }`}
                  >
                    <span>Explore Pillar</span>
                    <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </Link>
              );

              const indexCounterpart = (
                <div
                  className={`hidden md:flex flex-col justify-center ${
                    isLeft ? "pl-14 items-start text-left" : "pr-14 items-end text-right"
                  }`}
                >
                  <span className="font-editorial text-5xl lg:text-6xl font-normal text-[#8b2626]/15 leading-none select-none mb-2">
                    {item.num}
                  </span>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-black/50 border-t border-[#8b2626]/30 pt-2">
                    {item.metric}
                  </span>
                </div>
              );

              return (
                <div
                  key={item.slug}
                  className="relative grid grid-cols-1 md:grid-cols-2 items-center"
                >
                  {/* Animated center axis ring & horizontal architectural leader */}
                  <div
                    aria-hidden="true"
                    className="hidden md:flex items-center justify-center absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10"
                  >
                    <span className="w-4 h-4 rounded-full bg-white border-2 border-[#8b2626] flex items-center justify-center shadow-xs">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#8b2626]" />
                    </span>
                  </div>
                  <span
                    aria-hidden="true"
                    className={`hidden md:block absolute top-1/2 -translate-y-1/2 w-12 h-[1px] bg-[#8b2626]/35 ${
                      isLeft ? "right-1/2 mr-2" : "left-1/2 ml-2"
                    }`}
                  />

                  {isLeft ? (
                    <>
                      <Reveal x={-24} y={0} className="md:pr-14">
                        {contentCard}
                      </Reveal>
                      {indexCounterpart}
                    </>
                  ) : (
                    <>
                      {indexCounterpart}
                      <Reveal x={24} y={0} className="md:pl-14">
                        {contentCard}
                      </Reveal>
                    </>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
