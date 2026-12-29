import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { NAVIGATION_ITEMS } from "../data/navigationData";
import { HeroTextMotion, Reveal, StaggerGrid, StaggerItem } from "../Components/MotionPrimitives";

const portfolioConfig = NAVIGATION_ITEMS.find((item) => item.id === "portfolio");
const divisions = portfolioConfig?.divisions || [];

export default function PortfolioOverviewPage() {
  return (
    <div className="w-full bg-white text-black font-sans antialiased select-none">
      {/* COMPACT HERO BANNER */}
      <section className="relative w-full h-[34vh] sm:h-[42vh] min-h-[260px] sm:min-h-[320px] bg-mittura-gradient text-white overflow-hidden flex items-end pb-14 pt-28">
        <img
          src="/services/aluminum_2.jpg"
          alt="Mittura Portfolio"
          className="absolute inset-0 w-full h-full object-cover opacity-45"
        />
        <div className="absolute inset-0 bg-mittura-overlay" />

        <HeroTextMotion className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-12 lg:px-20 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <h1 className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-normal text-white">
            Our Portfolio
          </h1>
          <div className="flex items-center gap-2 text-xs text-white/85">
            <Link to="/" className="font-semibold text-white hover:underline">
              Home
            </Link>
            <span>&gt;</span>
            <span>Portfolio</span>
          </div>
        </HeroTextMotion>
      </section>

      {/* QUICK DIVISION JUMP BAR */}
      <div className="w-full bg-white border-b border-black/10">
        <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-20 py-5 flex items-center gap-8 sm:gap-10 overflow-x-auto no-scrollbar">
          <span className="text-xs uppercase tracking-[0.14em] pb-1 border-b border-[#8b2626] text-[#8b2626] font-semibold whitespace-nowrap">
            Overview
          </span>
          {divisions.map((div) => (
            <Link
              key={div.number}
              to={div.to}
              className="text-xs uppercase tracking-[0.14em] pb-1 border-b border-transparent text-black/65 hover:text-[#8b2626] whitespace-nowrap transition-colors"
            >
              {div.number}. {div.title}
            </Link>
          ))}
        </div>
      </div>

      {/* INTRO + DIVISIONS */}
      <section className="py-16 sm:py-24 lg:py-36 bg-white">
        <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-20">
          <Reveal className="max-w-2xl mb-20">
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8b2626] block mb-3">
              Two Divisions • One Standard
            </span>
            <h2 className="font-editorial text-3xl sm:text-5xl font-normal text-black leading-[1.15] mb-5">
              Construction Contracting &amp; Hospitality Interiors.
            </h2>
            <p className="text-sm sm:text-base text-black/70 leading-relaxed">
              Every project is run by one accountable team across structural civil works, MEP services, modular buildings, and hotel fit-outs across the UAE.
            </p>
          </Reveal>

          <div className="space-y-24 lg:space-y-32">
            {divisions.map((division) => (
              <div key={division.number} className="border-t border-black/10 pt-14">
                <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8b2626] block mb-2">
                      {division.number} • Division
                    </span>
                    <h3 className="font-editorial text-3xl sm:text-4xl font-normal text-black mb-2">
                      {division.title}
                    </h3>
                    <p className="text-sm text-black/65 max-w-xl">
                      {division.subtitle}
                    </p>
                  </div>

                  <Link
                    to={division.to}
                    className="group inline-flex items-center gap-2.5 px-6 py-3 bg-[#8b2626] hover:bg-[#40181A] text-white text-xs font-semibold uppercase tracking-[0.16em] transition-colors shrink-0"
                  >
                    <span>Explore Division</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </Reveal>

                <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-14">
                  {division.links.map((discipline, idx) => (
                    <StaggerItem key={discipline.to}>
                      <Link to={discipline.to} className="group block">
                        <div className="aspect-[4/3] overflow-hidden bg-[#F7F7F7] mb-4">
                          <img
                            src={discipline.image}
                            alt={discipline.label}
                            decoding="async" loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                          />
                        </div>
                        <span className="text-[10px] font-sans text-[#8b2626] block mb-1">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <h4 className="font-editorial text-2xl font-normal text-black group-hover:text-[#8b2626] transition-colors mb-1">
                          {discipline.label}
                        </h4>
                        <p className="text-xs text-black/65 leading-relaxed mb-3">
                          {discipline.description}
                        </p>
                        <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-black group-hover:text-[#8b2626]">
                          View Capability
                          <ArrowRight className="w-3.5 h-3.5 text-[#8b2626] group-hover:translate-x-1 transition-transform" />
                        </span>
                      </Link>
                    </StaggerItem>
                  ))}
                </StaggerGrid>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
