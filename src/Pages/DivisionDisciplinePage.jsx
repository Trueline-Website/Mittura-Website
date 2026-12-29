import React from "react";
import { Link, useParams, Navigate } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import {
  CONSTRUCTION_DISCIPLINES,
  HOSPITALITY_DISCIPLINES,
} from "../data/sitePagesData";
import { HeroTextMotion, Reveal, StaggerGrid, StaggerItem } from "../Components/MotionPrimitives";

export default function DivisionDisciplinePage({ division = "construction" }) {
  const { discipline } = useParams();

  const isHospitality = division === "hospitality";
  const dataset = isHospitality
    ? HOSPITALITY_DISCIPLINES
    : CONSTRUCTION_DISCIPLINES;
  const item = dataset[discipline];

  if (!item) {
    return (
      <Navigate to={isHospitality ? "/hospitality" : "/construction"} replace />
    );
  }

  const allDisciplines = Object.values(dataset);
  const overviewPath = isHospitality ? "/hospitality" : "/construction";
  const divisionTitle = isHospitality
    ? "Hospitality & FF&E"
    : "Construction & Contracting";

  return (
    <div className="w-full bg-white text-black font-sans antialiased select-none">
      {/* COMPACT HERO */}
      <section className="relative w-full h-[34vh] sm:h-[42vh] min-h-[260px] sm:min-h-[320px] bg-mittura-gradient text-white overflow-hidden flex items-end pb-14 pt-28">
        <img
          src={item.heroImage}
          alt={item.title}
          className="absolute inset-0 w-full h-full object-cover opacity-45"
        />
        <div className="absolute inset-0 bg-mittura-overlay" />

        <HeroTextMotion key={item.slug} className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-12 lg:px-20 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <h1 className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-normal text-white">
            {item.title}
          </h1>

          <div className="flex items-center gap-2 text-xs text-white/85">
            <Link to="/" className="font-semibold text-white hover:underline">
              Home
            </Link>
            <span>&gt;</span>
            <Link to={overviewPath} className="hover:underline">
              {divisionTitle}
            </Link>
            <span>&gt;</span>
            <span>{item.title}</span>
          </div>
        </HeroTextMotion>
      </section>

      {/* SIBLING SWITCHER */}
      <div className="w-full border-b border-black/10 bg-white">
        <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-20 py-5 flex items-center gap-8 sm:gap-10 overflow-x-auto no-scrollbar">
          {allDisciplines.map((d) => {
            const active = d.slug === item.slug;
            return (
              <Link
                key={d.slug}
                to={`${overviewPath}/${d.slug}`}
                aria-current={active ? "page" : undefined}
                className={`text-xs uppercase tracking-[0.14em] pb-1 border-b whitespace-nowrap transition-colors ${
                  active
                    ? "border-[#8b2626] text-[#8b2626] font-semibold"
                    : "border-transparent text-black/60 hover:text-black"
                }`}
              >
                {d.title}
              </Link>
            );
          })}
        </div>
      </div>

      {/* MINIMAL 2-COLUMN BODY */}
      <section className="py-16 sm:py-24 lg:py-36">
        <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-20 grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-start">
          <Reveal key={`left-${item.slug}`} x={-18} y={0} className="lg:col-span-6">
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8b2626] block mb-3">
              {item.num} • {divisionTitle}
            </span>
            <h2 className="font-editorial text-3xl sm:text-4xl font-normal text-black mb-5">
              {item.tagline}
            </h2>
            <p className="text-sm sm:text-base text-black/70 leading-relaxed mb-8">
              {item.description}
            </p>

            <StaggerGrid className="space-y-3 mb-10 border-t border-black/10 pt-6">
              {item.deliverables.map((del) => (
                <StaggerItem key={del} className="flex items-start gap-3 text-sm text-black/80">
                  <Check className="w-4 h-4 text-[#8b2626] shrink-0 mt-0.5" />
                  <span>{del}</span>
                </StaggerItem>
              ))}
            </StaggerGrid>

            <Link
              to="/contact"
              className="group inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#8b2626] hover:bg-[#40181A] text-white text-xs font-semibold uppercase tracking-[0.16em] transition-colors"
            >
              <span>Inquire Now</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </Reveal>

          <Reveal key={`right-${item.slug}`} x={18} y={0} delay={0.1} className="lg:col-span-6">
            <div className="aspect-[4/3] overflow-hidden bg-[#F7F7F7] group">
              <img
                src={item.detailImage || item.heroImage}
                alt={item.title}
                decoding="async" loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
