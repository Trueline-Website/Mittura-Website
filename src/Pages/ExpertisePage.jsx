import React from "react";
import { Link, useParams, Navigate } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import { EXPERTISE_PILLARS } from "../data/sitePagesData";
import { HeroTextMotion, Reveal, StaggerGrid, StaggerItem } from "../Components/MotionPrimitives";

const pillarList = Object.values(EXPERTISE_PILLARS);

export default function ExpertisePage() {
  const { slug } = useParams();
  const activePillar = slug ? EXPERTISE_PILLARS[slug] : null;

  if (slug && !activePillar) {
    return <Navigate to="/expertise" replace />;
  }

  return (
    <div className="w-full bg-white text-black font-sans antialiased">
      {/* COMPACT HERO */}
      <section className="relative w-full h-[34vh] sm:h-[42vh] min-h-[260px] sm:min-h-[320px] bg-mittura-gradient text-white overflow-hidden select-none flex items-end pb-14 pt-28">
        <img
          src={activePillar ? activePillar.bannerImage || activePillar.heroImage : "/photo5.jpeg"}
          alt={activePillar ? activePillar.title : "Our Expertise"}
          className="absolute inset-0 w-full h-full object-cover opacity-45"
        />
        <div className="absolute inset-0 bg-mittura-overlay" />

        <HeroTextMotion key={slug || "all"} className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-12 lg:px-20 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <h1 className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-normal text-white">
            {activePillar ? activePillar.title : "Our Expertise"}
          </h1>

          <div className="flex items-center gap-2 text-xs text-white/85">
            <Link to="/" className="font-semibold text-white hover:underline">
              Home
            </Link>
            <span>&gt;</span>
            {activePillar ? (
              <>
                <Link to="/expertise" className="hover:underline">
                  Expertise
                </Link>
                <span>&gt;</span>
                <span>{activePillar.title}</span>
              </>
            ) : (
              <span>Expertise</span>
            )}
          </div>
        </HeroTextMotion>
      </section>

      {/* PILLAR SWITCHER */}
      <div className="w-full bg-white border-b border-black/10">
        <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-20 py-5 flex items-center gap-8 sm:gap-10 overflow-x-auto no-scrollbar">
          <Link
            to="/expertise"
            aria-current={!slug ? "page" : undefined}
            className={`text-xs uppercase tracking-[0.14em] pb-1 border-b whitespace-nowrap transition-colors ${
              !slug
                ? "border-[#8b2626] text-[#8b2626] font-semibold"
                : "border-transparent text-black/60 hover:text-black"
            }`}
          >
            All Pillars
          </Link>
          {pillarList.map((p) => {
            const isCurrent = slug === p.slug;
            return (
              <Link
                key={p.slug}
                to={`/expertise/${p.slug}`}
                aria-current={isCurrent ? "page" : undefined}
                className={`text-xs uppercase tracking-[0.14em] pb-1 border-b whitespace-nowrap transition-colors ${
                  isCurrent
                    ? "border-[#8b2626] text-[#8b2626] font-semibold"
                    : "border-transparent text-black/60 hover:text-black"
                }`}
              >
                {p.title}
              </Link>
            );
          })}
        </div>
      </div>

      {/* BODY */}
      {activePillar ? (
        <section className="py-16 sm:py-24 lg:py-36">
          <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-20 grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-start">
            <Reveal key={`left-${activePillar.slug}`} x={-18} y={0} className="lg:col-span-6">
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8b2626] block mb-3">
                {activePillar.num} • Engineering Pillar
              </span>
              <h2 className="font-editorial text-3xl sm:text-4xl font-normal text-black mb-5">
                {activePillar.tagline}
              </h2>
              <p className="text-sm sm:text-base text-black/70 leading-relaxed mb-8">
                {activePillar.summary}
              </p>

              <StaggerGrid className="space-y-3 mb-10 border-t border-black/10 pt-6">
                {activePillar.standards.map((std) => (
                  <StaggerItem key={std} className="flex items-start gap-3 text-sm text-black/80">
                    <Check className="w-4 h-4 text-[#8b2626] shrink-0 mt-0.5" />
                    <span>{std}</span>
                  </StaggerItem>
                ))}
              </StaggerGrid>

              <Link
                to="/contact"
                className="group inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#8b2626] hover:bg-[#40181A] text-white text-xs font-semibold uppercase tracking-[0.16em] transition-colors"
              >
                <span>Discuss Project</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Reveal>

            <Reveal key={`right-${activePillar.slug}`} x={18} y={0} delay={0.1} className="lg:col-span-6">
              <div className="aspect-[4/3] overflow-hidden bg-[#F7F7F7] group">
                <img
                  src={activePillar.detailImage || activePillar.heroImage}
                  alt={activePillar.title}
                  decoding="async" loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
            </Reveal>
          </div>
        </section>
      ) : (
        <section className="py-16 sm:py-24 lg:py-36">
          <StaggerGrid className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-16">
            {pillarList.map((pillar) => (
              <StaggerItem key={pillar.slug}>
                <Link to={`/expertise/${pillar.slug}`} className="group block">
                  <div className="aspect-[16/10] overflow-hidden bg-[#F7F7F7] mb-4">
                    <img
                      src={pillar.heroImage}
                      alt={pillar.title}
                      decoding="async" loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <span className="text-[10px] font-sans text-[#8b2626] block mb-1">
                    {pillar.num}
                  </span>
                  <h2 className="font-editorial text-2xl font-normal text-black group-hover:text-[#8b2626] transition-colors mb-1">
                    {pillar.title}
                  </h2>
                  <p className="text-xs text-black/60 leading-relaxed">
                    {pillar.tagline}
                  </p>
                </Link>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </section>
      )}
    </div>
  );
}
