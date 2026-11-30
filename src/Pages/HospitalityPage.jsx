import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

const metrics = [
  { value: "2018", label: "Established in Dubai" },
  { value: "5-STAR", label: "Hospitality Standard" },
  { value: "100%", label: "Bespoke FF&E" },
  { value: "TURNKEY", label: "Design to Handover" },
];

const offerings = [
  {
    num: "01",
    title: "Hospitality Spaces",
    desc: "Guestrooms, suites, lobbies, and public areas crafted for memorable guest experiences.",
  },
  {
    num: "02",
    title: "Restaurants & Lounges",
    desc: "Atmospheric dining rooms, bars, and lounges balancing acoustics, lighting, and flow.",
  },
  {
    num: "03",
    title: "Furniture & Finishes",
    desc: "Curated loose and fixed furniture, natural stone, veneers, and custom upholstery.",
  },
  {
    num: "04",
    title: "Bespoke Interiors",
    desc: "Tailored architectural millwork, decorative lighting, and signature art installations.",
  },
];

const hospitalityServices = [
  {
    id: "01",
    number: "01",
    title: "FF&E PROCUREMENT & SOURCING",
    lead: "Global Sourcing, Custom Fabrication, Quality Assurance",
    description:
      "End-to-end procurement and logistics for luxury hospitality furniture, fixtures, and equipment, ensuring brand-standard compliance and on-schedule delivery.",
    image: "/hero-fitout.png",
    items: [
      "Custom Guestroom & Suite Furniture",
      "Lobby & Public Area Seating",
      "Decorative Lighting & Chandeliers",
      "Drapery, Rugs & Soft Furnishings",
      "Factory Inspection & Global Logistics",
    ],
  },
  {
    id: "02",
    number: "02",
    title: "BESPOKE JOINERY & MILLWORK",
    lead: "Architectural Woodwork, Veneers, Metal Accents",
    description:
      "Precision-crafted joinery, wall paneling, reception desks, and custom cabinetry engineered in-house for durability and refined tactile finishes.",
    image: "/hero-villa.png",
    items: [
      "Feature Walls & Fluted Timber Paneling",
      "Custom Reception & Concierge Desks",
      "Wardrobes, Vanities & Minibar Units",
      "Brass, Bronze & Stainless Steel Inlays",
      "Acoustic Timber & Fabric Wall Systems",
    ],
  },
  {
    id: "03",
    number: "03",
    title: "F&B & LOUNGE FIT-OUT",
    lead: "Fine Dining, Bars, Lounges, Back-of-House",
    description:
      "Turnkey interior execution for restaurants, cafés, and lounges, integrating front-of-house ambiance with efficient back-of-house operations.",
    image: "/photo2.jpeg",
    items: [
      "Dining Room & Banquette Seating",
      "Bar Counters & Back-Bar Displays",
      "Specialty Kitchen & MEP Coordination",
      "Mood Lighting & Acoustic Treatment",
      "Outdoor Terrace & Shaded Lounges",
    ],
  },
  {
    id: "04",
    number: "04",
    title: "TURNKEY HOSPITALITY INTERIORS",
    lead: "Hotels, Resorts, Serviced Residences",
    description:
      "Complete interior contracting from mock-up room approval to final styling and handover, aligned with international hotel operator standards.",
    image: "/photo3.jpeg",
    items: [
      "Mock-Up Room Execution & Sign-Off",
      "Natural Stone, Marble & Terrazzo Works",
      "Spa, Wellness & Fitness Interiors",
      "Signage, Wayfinding & Art Installation",
      "Snag-Free Handover & Aftercare",
    ],
  },
];

const processSteps = [
  {
    step: "01",
    title: "Concept & Specification",
    desc: "Reviewing interior design packages, material boards, and FF&E schedules.",
  },
  {
    step: "02",
    title: "Sampling & Mock-Ups",
    desc: "Producing finish samples, shop drawings, and full-scale mock-up rooms for approval.",
  },
  {
    step: "03",
    title: "Production & Fit-Out",
    desc: "Coordinated manufacturing, site installation, and bespoke joinery execution.",
  },
  {
    step: "04",
    title: "Styling & Handover",
    desc: "Final FF&E placement, lighting focus, and operator-ready handover.",
  },
];

const materials = [
  {
    title: "Natural Stone & Marble",
    desc: "Book-matched slabs, travertine, and custom terrazzo for lobbies, vanities, and dining counters.",
  },
  {
    title: "Architectural Timber & Veneers",
    desc: "Fluted walnut, smoked oak, and acoustic timber paneling finished to hospitality-grade durability.",
  },
  {
    title: "Brushed Brass & Upholstery",
    desc: "Patinated metal inlays, contract-grade bouclé, and full-grain leather for bespoke seating.",
  },
];

const hospitalityWorks = [
  {
    title: "Luxury Hotel Lobby & Lounge",
    sector: "Hospitality Spaces",
    location: "Downtown Dubai",
    image: "/hero-fitout.png",
  },
  {
    title: "Signature Fine Dining & Bar",
    sector: "F&B & Lounges",
    location: "DIFC",
    image: "/photo2.jpeg",
  },
  {
    title: "Private Resort Suites & Villas",
    sector: "Bespoke FF&E",
    location: "Palm Jumeirah",
    image: "/hero-villa.png",
  },
];

export default function HospitalityPage() {
  const [activeServiceIdx, setActiveServiceIdx] = useState(0);
  const activeService = hospitalityServices[activeServiceIdx];

  return (
    <div className="w-full bg-[#F8F5EE] text-[#4A372D] font-sans antialiased select-none">
      {/* 1. ASYMMETRIC SPLIT EDITORIAL HERO (OVERVIEW) */}
      <section id="overview" className="w-full bg-[#4A372D] text-[#F8F5EE] pt-24 lg:pt-28">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 min-h-[78vh]">
          <div className="lg:col-span-6 px-6 sm:px-10 lg:px-12 py-14 lg:py-20 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-8">
                <span className="w-8 h-[2px] bg-[#B69973]" />
                <span className="text-[11px] font-bold tracking-[0.28em] text-[#EAE0D0] uppercase">
                  DIVISION 02 &bull; DUBAI, UAE
                </span>
              </div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65 }}
                className="font-heading text-4xl sm:text-5xl xl:text-6xl font-black uppercase tracking-tight leading-[1.03] text-[#F8F5EE] mb-6"
              >
                Hospitality <br />
                <span className="text-[#B69973]">&amp;</span> FF&amp;E
              </motion.h1>

              <p className="text-base sm:text-lg text-[#EAE0D0]/85 max-w-lg leading-relaxed mb-10">
                Where considered details create distinctive guest experiences—delivering bespoke furniture, fixtures, equipment, and luxury hospitality interiors.
              </p>

              <div className="flex flex-wrap gap-4">
                <Link
                  to="/contact"
                  className="bg-[#B69973] hover:bg-[#9B7F5C] text-[#1E1410] px-7 py-3.5 text-xs font-bold tracking-[0.18em] uppercase transition-all rounded-[2px] inline-flex items-center gap-2"
                >
                  <span>Explore Hospitality Solutions</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/portfolio"
                  className="border border-[#EAE0D0]/35 hover:border-[#F8F5EE] text-[#F8F5EE] px-7 py-3.5 text-xs font-bold tracking-[0.18em] uppercase transition-all rounded-[2px]"
                >
                  Selected Works
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-12 mt-12 border-t border-[#EAE0D0]/15">
              {metrics.map((m) => (
                <div key={m.label}>
                  <div className="font-heading text-2xl font-black text-[#F8F5EE]">
                    {m.value}
                  </div>
                  <div className="text-[11px] text-[#EAE0D0]/75 uppercase tracking-wider mt-1">
                    {m.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 relative min-h-[360px] lg:min-h-full overflow-hidden">
            <img
              src="/hero-fitout.png"
              alt="Hospitality & FF&E"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#4A372D]/55 via-transparent to-transparent lg:bg-gradient-to-r lg:from-[#4A372D]/35 lg:via-transparent lg:to-transparent" />
          </div>
        </div>
      </section>

      {/* ARCHITECTURE SECTION NAV */}
      <nav className="w-full bg-white border-b border-[#4A372D]/10 sticky top-[68px] z-30">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 grid grid-cols-2 md:grid-cols-4 divide-x divide-[#4A372D]/10">
          {[
            { label: "Overview", href: "#overview" },
            { label: "Hospitality Solutions", href: "#hospitality-solutions" },
            { label: "FF&E Categories", href: "#ffe-categories" },
            { label: "Hospitality Projects", href: "#hospitality-projects" },
          ].map((nav) => (
            <a
              key={nav.href}
              href={nav.href}
              className="py-3.5 px-4 text-center text-xs font-bold tracking-[0.12em] uppercase text-[#4A372D]/75 hover:text-[#B69973] hover:bg-[#F8F5EE]/60 transition-colors"
            >
              {nav.label}
            </a>
          ))}
        </div>
      </nav>

      {/* 2. EXPLORE THE OFFERING (HOSPITALITY SOLUTIONS) */}
      <section id="hospitality-solutions" className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-14">
          <div className="lg:col-span-5">
            <span className="block text-[11px] font-bold tracking-[0.25em] text-[#B69973] uppercase mb-3">
              EXPLORE THE OFFERING
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-black text-[#4A372D] leading-tight">
              Curated for distinction.
            </h2>
          </div>
          <div className="lg:col-span-7 flex items-end">
            <p className="text-base text-[#4A372D]/75 max-w-xl leading-relaxed">
              From boutique lounges to full-scale hotels, every surface, fixture, and piece of furniture is sourced and finished with editorial precision.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {offerings.map((item) => (
            <div key={item.num} className="border-t border-[#4A372D]/20 pt-6 group">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-black tracking-[0.2em] text-[#B69973]">
                  {item.num}
                </span>
                <ArrowUpRight className="w-4 h-4 text-[#4A372D]/40 group-hover:text-[#B69973] transition-colors" />
              </div>
              <h3 className="font-heading text-xl font-bold text-[#4A372D] mb-2">
                {item.title}
              </h3>
              <p className="text-sm text-[#4A372D]/75 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. HOSPITALITY & FF&E SERVICES (FF&E CATEGORIES) */}
      <section id="ffe-categories" className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 pb-20 lg:pb-28">
        <div className="border-t border-[#4A372D]/15 pt-16 mb-10">
          <span className="block text-[11px] font-bold tracking-[0.25em] text-[#B69973] uppercase mb-2">
            DETAIL-LED EXECUTION
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl font-black text-[#4A372D]">
            Hospitality &amp; FF&amp;E Services
          </h2>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 border-b border-[#4A372D]/15 mb-12">
          {hospitalityServices.map((service, idx) => {
            const isActive = idx === activeServiceIdx;
            return (
              <button
                key={service.id}
                type="button"
                onClick={() => setActiveServiceIdx(idx)}
                className={`text-left py-4 px-4 sm:px-6 border-b-2 transition-all ${
                  isActive
                    ? "border-[#B69973] text-[#4A372D]"
                    : "border-transparent text-[#4A372D]/45 hover:text-[#4A372D]"
                }`}
              >
                <span className="block text-[10px] font-bold tracking-[0.22em] text-[#B69973] mb-1">
                  {service.number}
                </span>
                <span className="font-heading text-xs sm:text-sm font-bold uppercase tracking-wide block truncate">
                  {service.title}
                </span>
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6 relative h-80 sm:h-[420px] overflow-hidden bg-[#4A372D]">
            <img
              src={activeService.image}
              alt={activeService.title}
              className="w-full h-full object-cover transition-all duration-700"
            />
            <div className="absolute bottom-4 left-4 bg-[#4A372D]/90 text-[#F8F5EE] px-3 py-1.5 text-[10px] font-bold tracking-[0.22em] uppercase">
              {activeService.number} / 0{hospitalityServices.length}
            </div>
          </div>

          <div className="lg:col-span-6">
            <span className="block text-[11px] font-bold tracking-[0.22em] text-[#B69973] uppercase mb-2">
              {activeService.lead}
            </span>
            <h3 className="font-heading text-2xl sm:text-3xl font-black text-[#4A372D] mb-4">
              {activeService.title}
            </h3>
            <p className="text-sm sm:text-base text-[#4A372D]/75 leading-relaxed mb-8">
              {activeService.description}
            </p>

            <div className="divide-y divide-[#4A372D]/10 border-y border-[#4A372D]/10 mb-8">
              {activeService.items.map((item, i) => (
                <div
                  key={item}
                  className="py-3 flex items-center justify-between text-sm text-[#4A372D]"
                >
                  <span>{item}</span>
                  <span className="text-[11px] font-bold text-[#B69973]">
                    0{i + 1}
                  </span>
                </div>
              ))}
            </div>

            <Link
              to="/contact"
              className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.18em] uppercase text-[#4A372D] hover:text-[#B69973] transition-colors"
            >
              <span>Inquire About This Service</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. DELIVERY PROCESS */}
      <section className="w-full bg-[#4A372D] text-[#F8F5EE] py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
          <div className="mb-12">
            <span className="block text-[11px] font-bold tracking-[0.25em] text-[#EAE0D0] uppercase mb-3">
              HOW WE CURATE
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-black text-[#F8F5EE]">
              From Concept to Guest-Ready Handover
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {processSteps.map((item) => (
              <div key={item.step} className="border-l-2 border-[#B69973] pl-5">
                <span className="block text-[11px] font-bold tracking-[0.2em] text-[#EAE0D0]/75 uppercase mb-1">
                  PHASE {item.step}
                </span>
                <h3 className="font-heading text-lg font-bold text-[#F8F5EE] mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-[#EAE0D0]/80 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. MATERIALITY & CRAFTSMANSHIP */}
      <section className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 py-20 lg:py-24">
        <div className="mb-12">
          <span className="block text-[11px] font-bold tracking-[0.25em] text-[#B69973] uppercase mb-2">
            MATERIALITY &amp; FINISHES
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl font-black text-[#4A372D]">
            Tactile Details Built to Endure
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {materials.map((mat, i) => (
            <div key={mat.title} className="border-t border-[#4A372D]/20 pt-6">
              <span className="block text-xs font-black tracking-[0.2em] text-[#B69973] mb-3">
                0{i + 1}
              </span>
              <h3 className="font-heading text-xl font-bold text-[#4A372D] mb-2">
                {mat.title}
              </h3>
              <p className="text-sm text-[#4A372D]/75 leading-relaxed">
                {mat.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 6. SELECTED HOSPITALITY WORKS (HOSPITALITY PROJECTS) */}
      <section id="hospitality-projects" className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 pb-20 lg:pb-28">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4 border-t border-[#4A372D]/15 pt-16">
          <div>
            <span className="block text-[11px] font-bold tracking-[0.25em] text-[#B69973] uppercase mb-2">
              SELECTED WORKS
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-black text-[#4A372D]">
              Hospitality &amp; FF&amp;E Portfolio
            </h2>
          </div>
          <Link
            to="/portfolio"
            className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.18em] uppercase text-[#4A372D] hover:text-[#B69973] transition-colors"
          >
            <span>Explore Full Portfolio</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {hospitalityWorks.map((work) => (
            <div key={work.title} className="group">
              <div className="h-72 overflow-hidden mb-4 bg-[#4A372D]">
                <img
                  src={work.image}
                  alt={work.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="flex items-center justify-between text-[11px] font-bold tracking-[0.18em] uppercase text-[#B69973] mb-1">
                <span>{work.sector}</span>
                <span className="text-[#4A372D]/50">{work.location}</span>
              </div>
              <h3 className="font-heading text-lg font-bold text-[#4A372D]">
                {work.title}
              </h3>
            </div>
          ))}
        </div>
      </section>

      {/* 7. CTA BAND */}
      <section className="w-full bg-[#EAE0D0] text-[#4A372D] py-16">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <span className="block text-[11px] font-bold tracking-[0.25em] text-[#4A372D]/70 uppercase mb-2">
              HOSPITALITY &amp; FF&amp;E DIVISION
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl font-black">
              Planning a hotel, restaurant, or bespoke interior project?
            </h2>
          </div>
          <Link
            to="/contact"
            className="bg-[#4A372D] hover:bg-[#33251E] text-[#F8F5EE] px-8 py-4 text-xs font-bold tracking-[0.18em] uppercase transition-all rounded-[2px] inline-flex items-center gap-2 shrink-0"
          >
            <span>Request Consultation</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
