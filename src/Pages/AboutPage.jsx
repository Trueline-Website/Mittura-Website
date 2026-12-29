import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { HeroTextMotion, Reveal, StaggerGrid, StaggerItem } from "../Components/MotionPrimitives";

const aboutLinks = [
  {
    slug: "company-profile",
    title: "Company Profile",
    summary: "Turnkey contracting powerhouse headquartered on Sheikh Zayed Road.",
  },
  {
    slug: "legacy",
    title: "Legacy",
    summary: "Landmark UAE delivery from 2018 to present.",
  },
  {
    slug: "vision-mission",
    title: "Vision & Mission",
    summary: "Guided by execution certainty, safety, and bespoke craft.",
  },
  {
    slug: "our-values",
    title: "Our Values",
    summary: "Discipline, integrity, zero-harm safety, and accountability.",
  },
  {
    slug: "recognition",
    title: "Recognition for Excellence",
    summary: "Dubai Municipality, DEWA & DCD approvals and 24-Month Guarantee.",
  },
];

export default function AboutPage() {
  return (
    <div className="w-full bg-white text-black font-sans antialiased">
      {/* COMPACT HERO BANNER */}
      <section className="relative w-full h-[34vh] sm:h-[42vh] min-h-[260px] sm:min-h-[320px] bg-mittura-gradient text-white overflow-hidden select-none flex items-end pb-14 pt-28">
        <img
          src="/photo3.jpeg"
          alt="About Mittura"
          className="absolute inset-0 w-full h-full object-cover opacity-45"
        />
        <div className="absolute inset-0 bg-mittura-overlay" />

        <HeroTextMotion className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-12 lg:px-20 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <h1 className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-normal text-white">
            About Mittura
          </h1>
          <div className="flex items-center gap-2 text-xs text-white/85">
            <Link to="/" className="font-semibold text-white hover:underline">
              Home
            </Link>
            <span>&gt;</span>
            <span>About</span>
          </div>
        </HeroTextMotion>
      </section>

      {/* SUB-NAV */}
      <div className="w-full bg-white border-b border-black/10">
        <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-20 py-5 flex items-center gap-8 sm:gap-10 overflow-x-auto no-scrollbar">
          <Link
            to="/about"
            aria-current="page"
            className="text-xs uppercase tracking-[0.14em] pb-1 border-b border-[#8b2626] text-[#8b2626] font-semibold whitespace-nowrap"
          >
            Overview
          </Link>
          {aboutLinks.map((item) => (
            <Link
              key={item.slug}
              to={`/about/${item.slug}`}
              className="text-xs uppercase tracking-[0.14em] pb-1 border-b border-transparent text-black/60 hover:text-black whitespace-nowrap transition-colors"
            >
              {item.title}
            </Link>
          ))}
        </div>
      </div>

      {/* MINIMAL OVERVIEW CONTENT */}
      <section className="py-16 sm:py-24 lg:py-36 bg-white">
        <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-center mb-24 lg:mb-28">
            <Reveal x={-20} y={0} className="lg:col-span-6">
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8b2626] block mb-3">
                Founded 2018 • Dubai, UAE
              </span>
              <h2 className="font-editorial text-3xl sm:text-5xl font-normal text-black leading-[1.15] mb-6">
                Straightforward building, backed by our own team.
              </h2>
              <p className="text-sm sm:text-base text-black/70 leading-relaxed mb-8 max-w-lg">
                Mittura Building Contracting L.L.C. brings civil construction, MEP engineering, and interior fit-outs together under one roof, with direct supervision and our 24-month workmanship guarantee.
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-8 border-t border-black/10">
                {[
                  { val: "2018", label: "Founded" },
                  { val: "40+", label: "Landmarks" },
                  { val: "100+", label: "Workforce" },
                  { val: "24-MO", label: "Guarantee" },
                ].map((m) => (
                  <div key={m.label}>
                    <div className="font-editorial text-3xl text-black">{m.val}</div>
                    <div className="text-[11px] uppercase tracking-[0.14em] text-[#8b2626] mt-1">
                      {m.label}
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal x={20} y={0} delay={0.1} className="lg:col-span-6">
              <div className="aspect-[4/3] overflow-hidden bg-[#F7F7F7] group">
                <img
                  src="/why-img.jpg"
                  alt="Mittura Engineering"
                  decoding="async" loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
            </Reveal>
          </div>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {aboutLinks.map((item, idx) => (
              <StaggerItem key={item.slug}>
                <Link
                  to={`/about/${item.slug}`}
                  className="group p-9 sm:p-10 bg-[#F7F7F7] hover:bg-[#8b2626] hover:text-white transition-colors duration-300 flex flex-col justify-between h-full"
                >
                  <div>
                    <span className="text-[11px] font-sans text-[#8b2626] group-hover:text-white/85 block mb-4">
                      0{idx + 1}
                    </span>
                    <h3 className="font-editorial text-2xl font-normal mb-2">
                      {item.title}
                    </h3>
                    <p className="text-xs leading-relaxed opacity-75 mb-6">
                      {item.summary}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.14em] font-semibold">
                    Explore{" "}
                    <ArrowRight className="w-3.5 h-3.5 text-[#8b2626] group-hover:text-white group-hover:translate-x-1 transition-all" />
                  </span>
                </Link>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>
    </div>
  );
}
