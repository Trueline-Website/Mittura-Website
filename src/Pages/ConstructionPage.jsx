import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { HeroTextMotion, Reveal, StaggerGrid, StaggerItem } from "../Components/MotionPrimitives";

const disciplines = [
  {
    num: "01",
    slug: "civil",
    title: "Civil",
    desc: "Foundations, concrete structures, and turnkey builds.",
    image: "/services/construction_2.jpg",
  },
  {
    num: "02",
    slug: "interiors",
    title: "Interiors",
    desc: "Corporate, clinical, and luxury retail fit-out.",
    image: "/mittura-projects/socialize-3.jpg",
  },
  {
    num: "03",
    slug: "mep",
    title: "MEP",
    desc: "HVAC, electrical, plumbing, and authority approvals.",
    image: "/services/mep_1.jpg",
  },
  {
    num: "04",
    slug: "modular",
    title: "Modular",
    desc: "Prefabricated pods and rapid-deployment assemblies.",
    image: "/hero-terminal.jpg",
  },
  {
    num: "05",
    slug: "infrastructure",
    title: "Infrastructure",
    desc: "Roads, utilities, and master community works.",
    image: "/hero-bridge.jpg",
  },
];

export default function ConstructionPage() {
  return (
    <div className="w-full bg-white text-black font-sans antialiased select-none">
      {/* COMPACT HERO */}
      <section className="relative w-full h-[34vh] sm:h-[42vh] min-h-[260px] sm:min-h-[320px] bg-mittura-gradient text-white overflow-hidden flex items-end pb-14 pt-28">
        <img
          src="/services/aluminum_3.jpg"
          alt="Construction & Contracting"
          className="absolute inset-0 w-full h-full object-cover opacity-45"
        />
        <div className="absolute inset-0 bg-mittura-overlay" />

        <HeroTextMotion className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-12 lg:px-20 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <h1 className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-normal text-white">
            Construction &amp; Contracting
          </h1>
          <div className="flex items-center gap-2 text-xs text-white/85">
            <Link to="/" className="font-semibold text-white hover:underline">
              Home
            </Link>
            <span>&gt;</span>
            <span>Construction &amp; Contracting</span>
          </div>
        </HeroTextMotion>
      </section>

      {/* MINIMAL INTRO + 5 DISCIPLINES */}
      <section className="py-16 sm:py-24 lg:py-36 bg-white">
        <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-20">
          <Reveal className="max-w-2xl mb-20">
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8b2626] block mb-3">
              01 • Division
            </span>
            <h2 className="font-editorial text-3xl sm:text-5xl font-normal text-black leading-[1.15] mb-4">
              Solid building work from the ground up.
            </h2>
            <p className="text-sm text-black/65 leading-relaxed">
              Our own engineers and site teams handle all five core construction trades, backed by a straightforward 24-month guarantee.
            </p>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-16">
            {disciplines.map((d) => (
              <StaggerItem key={d.slug}>
                <Link to={`/construction/${d.slug}`} className="group block">
                  <div className="aspect-[4/3] overflow-hidden bg-[#F7F7F7] mb-4">
                    <img
                      src={d.image}
                      alt={d.title}
                      decoding="async" loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <span className="text-[10px] font-sans text-[#8b2626] block mb-1">
                    {d.num}
                  </span>
                  <h3 className="font-editorial text-2xl font-normal text-black group-hover:text-[#8b2626] transition-colors mb-1">
                    {d.title}
                  </h3>
                  <p className="text-xs text-black/60 leading-relaxed mb-3">{d.desc}</p>
                  <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-black group-hover:text-[#8b2626]">
                    Explore{" "}
                    <ArrowRight className="w-3.5 h-3.5 text-[#8b2626] group-hover:translate-x-1 transition-transform" />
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
