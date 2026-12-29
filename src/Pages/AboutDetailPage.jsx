import React from "react";
import { Link, useParams, Navigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { ABOUT_PAGES } from "../data/sitePagesData";
import { HeroTextMotion, Reveal, StaggerGrid, StaggerItem } from "../Components/MotionPrimitives";

const aboutNavLinks = [
  { slug: "company-profile", label: "Company Profile" },
  { slug: "legacy", label: "Legacy" },
  { slug: "vision-mission", label: "Vision & Mission" },
  { slug: "our-values", label: "Our Values" },
  { slug: "recognition", label: "Recognition for Excellence" },
];

export default function AboutDetailPage() {
  const { section } = useParams();
  const page = ABOUT_PAGES[section];

  if (!page) {
    return <Navigate to="/about" replace />;
  }

  return (
    <div className="w-full bg-white text-black font-sans antialiased">
      {/* COMPACT HERO */}
      <section className="relative w-full h-[34vh] sm:h-[42vh] min-h-[260px] sm:min-h-[320px] bg-mittura-gradient text-white overflow-hidden select-none flex items-end pb-14 pt-28">
        <img
          src={page.heroImage}
          alt={page.title}
          className="absolute inset-0 w-full h-full object-cover opacity-45"
        />
        <div className="absolute inset-0 bg-mittura-overlay" />

        <HeroTextMotion key={page.slug} className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-12 lg:px-20 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <h1 className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-normal text-white capitalize">
            {page.title.toLowerCase()}
          </h1>
          <div className="flex items-center gap-2 text-xs text-white/85">
            <Link to="/" className="font-semibold text-white hover:underline">
              Home
            </Link>
            <span>&gt;</span>
            <Link to="/about" className="hover:underline">
              About
            </Link>
            <span>&gt;</span>
            <span className="capitalize">{page.title.toLowerCase()}</span>
          </div>
        </HeroTextMotion>
      </section>

      {/* SUB-NAV */}
      <div className="w-full bg-white border-b border-black/10">
        <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-20 py-5 flex items-center gap-8 sm:gap-10 overflow-x-auto no-scrollbar">
          <Link
            to="/about"
            className="text-xs uppercase tracking-[0.14em] pb-1 border-b border-transparent text-black/60 hover:text-black whitespace-nowrap"
          >
            Overview
          </Link>
          {aboutNavLinks.map((item) => {
            const active = item.slug === page.slug;
            return (
              <Link
                key={item.slug}
                to={`/about/${item.slug}`}
                aria-current={active ? "page" : undefined}
                className={`text-xs uppercase tracking-[0.14em] pb-1 border-b whitespace-nowrap transition-colors ${
                  active
                    ? "border-[#8b2626] text-[#8b2626] font-semibold"
                    : "border-transparent text-black/60 hover:text-black"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </div>
      </div>

      {/* MINIMAL CONTENT */}
      <section className="py-16 sm:py-24 lg:py-36 bg-white">
        <div className="max-w-6xl mx-auto px-6 sm:px-12 lg:px-20">
          <Reveal key={`intro-${page.slug}`} className="mb-20">
            <h2 className="font-editorial text-3xl sm:text-5xl font-normal text-black mb-6">
              {page.introTitle}
            </h2>
            <p className="text-sm sm:text-base text-black/70 leading-relaxed max-w-2xl">
              {page.subtitle}
            </p>
          </Reveal>

          {page.highlights && (
            <StaggerGrid className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12 py-12 border-y border-black/10 mb-20">
              {page.highlights.map((m) => (
                <StaggerItem key={m.label}>
                  <div className="font-editorial text-3xl sm:text-4xl text-black">
                    {m.value}
                  </div>
                  <div className="text-[11px] uppercase tracking-[0.14em] text-[#8b2626] mt-1">
                    {m.label}
                  </div>
                </StaggerItem>
              ))}
            </StaggerGrid>
          )}

          {page.timeline && (
            <StaggerGrid className="space-y-6 mb-20">
              {page.timeline.map((item) => (
                <StaggerItem
                  key={item.year}
                  className="grid grid-cols-1 md:grid-cols-12 gap-6 py-8 border-b border-black/10"
                >
                  <div className="md:col-span-3 font-sans text-sm font-semibold text-[#8b2626]">
                    {item.year}
                  </div>
                  <div className="md:col-span-9">
                    <h3 className="font-editorial text-2xl font-normal text-black mb-1">
                      {item.title}
                    </h3>
                    <p className="text-sm text-black/65 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGrid>
          )}

          {page.vision && page.mission && (
            <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-20">
              <StaggerItem className="p-6 sm:p-10 lg:p-12 bg-mittura-gradient text-white">
                <span className="text-[11px] font-sans text-white/80 uppercase tracking-[0.2em] block mb-4">
                  {page.vision.code} • Vision
                </span>
                <p className="font-editorial text-2xl sm:text-3xl leading-snug">
                  {page.vision.statement}
                </p>
              </StaggerItem>
              <StaggerItem className="p-6 sm:p-10 lg:p-12 bg-white text-black border border-[#8b2626]">
                <span className="text-[11px] font-sans text-[#8b2626] uppercase tracking-[0.2em] block mb-4">
                  {page.mission.code} • Mission
                </span>
                <p className="font-editorial text-2xl sm:text-3xl leading-snug">
                  {page.mission.statement}
                </p>
              </StaggerItem>
            </StaggerGrid>
          )}

          {page.valuesList && (
            <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10 mb-20">
              {page.valuesList.map((val) => (
                <StaggerItem
                  key={val.num}
                  className="p-8 sm:p-10 border border-black/10 hover:border-[#8b2626] transition-colors"
                >
                  <span className="font-sans text-xs text-[#8b2626] block mb-3">
                    {val.num}
                  </span>
                  <h3 className="font-editorial text-2xl text-black mb-3">
                    {val.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-black/65 leading-relaxed">
                    {val.desc}
                  </p>
                </StaggerItem>
              ))}
            </StaggerGrid>
          )}

          {page.cards && (
            <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10 mb-20">
              {page.cards.map((card, idx) => (
                <StaggerItem key={card.title} className="p-8 sm:p-10 bg-[#F7F7F7]">
                  <span className="font-sans text-xs text-[#8b2626] block mb-3">
                    0{idx + 1}
                  </span>
                  <h3 className="font-editorial text-2xl text-black mb-3">
                    {card.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-black/65 leading-relaxed">
                    {card.desc}
                  </p>
                </StaggerItem>
              ))}
            </StaggerGrid>
          )}

          <Reveal className="pt-10 border-t border-black/10 flex items-center justify-between">
            <Link
              to="/projects"
              className="text-xs uppercase tracking-[0.14em] text-black/70 hover:text-black"
            >
              View Projects
            </Link>
            <Link
              to="/contact"
              className="group inline-flex items-center gap-2 px-6 py-3 bg-[#8b2626] hover:bg-[#40181A] text-white text-xs font-semibold uppercase tracking-[0.16em] transition-colors"
            >
              <span>Contact Us</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
