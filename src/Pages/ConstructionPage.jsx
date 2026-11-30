import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import servicesData from "../data/services.json";

const metrics = [
  { value: "2018", label: "Established in Dubai" },
  { value: "40+", label: "Flagship Projects" },
  { value: "100+", label: "Direct Workforce" },
  { value: "24-MO", label: "Platinum Guarantee" },
];

const capabilities = [
  {
    num: "01",
    title: "Civil Construction",
    desc: "Structural foundations, reinforced concrete frames, and turnkey commercial & residential building works.",
  },
  {
    num: "02",
    title: "Interior Fit-out",
    desc: "High-precision corporate, retail, healthcare, and luxury residential interior execution.",
  },
  {
    num: "03",
    title: "MEP Services",
    desc: "Integrated HVAC, electrical, plumbing, and fire-fighting engineering with full authority compliance.",
  },
  {
    num: "04",
    title: "Aluminium & Glass",
    desc: "Architectural façades, unitized curtain walls, structural glazing, and bespoke metalworks.",
  },
  {
    num: "05",
    title: "Security Systems",
    desc: "Access control, CCTV, ELV integration, and smart building security infrastructure.",
  },
  {
    num: "06",
    title: "Maintenance",
    desc: "Preventive facility management, asset lifecycle care, and rapid-response technical support.",
  },
];

const processSteps = [
  {
    step: "01",
    title: "Feasibility & Engineering",
    desc: "Site surveys, value engineering, BOQ optimization, and technical method statements.",
  },
  {
    step: "02",
    title: "Authority Approvals",
    desc: "Seamless coordination with Dubai Municipality, DEWA, DCD, and master developers.",
  },
  {
    step: "03",
    title: "Turnkey Execution",
    desc: "Direct control of civil, MEP, and fit-out trades under strict QA/QC supervision.",
  },
  {
    step: "04",
    title: "Testing & Handover",
    desc: "Full commissioning, snag-free handover, and our 24-Month Platinum Guarantee.",
  },
];

const featuredWorks = [
  {
    title: "Commercial High-Rise & Core",
    sector: "Civil & Structural",
    location: "Dubai Marina",
    image: "/hero-highrise.png",
  },
  {
    title: "Urban Infrastructure & Bridges",
    sector: "Turnkey Infrastructure",
    location: "Sheikh Zayed Corridor",
    image: "/hero-bridge.png",
  },
  {
    title: "Aviation & Transit Terminals",
    sector: "Complex MEP & Civil",
    location: "Dubai Aviation Hub",
    image: "/hero-terminal.png",
  },
];

export default function ConstructionPage() {
  const [activeServiceIdx, setActiveServiceIdx] = useState(0);
  const activeService = servicesData[activeServiceIdx];

  return (
    <div className="w-full bg-[#F5F4F2] text-[#1A1918] font-sans antialiased select-none">
      {/* 1. ASYMMETRIC SPLIT ARCHITECTURAL HERO (OVERVIEW) */}
      <section id="overview" className="w-full bg-[#1A1918] text-[#F5F4F2] pt-24 lg:pt-28">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 min-h-[78vh]">
          {/* Left Editorial Column */}
          <div className="lg:col-span-6 px-6 sm:px-10 lg:px-12 py-14 lg:py-20 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-8">
                <span className="w-8 h-[2px] bg-[#7A1C2A]" />
                <span className="text-[11px] font-bold tracking-[0.28em] text-[#9A9A9A] uppercase">
                  DIVISION 01 &bull; DUBAI, UAE
                </span>
              </div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65 }}
                className="font-heading text-4xl sm:text-5xl xl:text-6xl font-black uppercase tracking-tight leading-[1.03] text-[#F5F4F2] mb-6"
              >
                Construction <br />
                <span className="text-[#9A9A9A]">&amp;</span> Contracting
              </motion.h1>

              <p className="text-base sm:text-lg text-[#9A9A9A] max-w-lg leading-relaxed mb-10">
                Technical expertise, precision execution, and reliable project delivery across civil engineering, turnkey fit-out, and integrated MEP.
              </p>

              <div className="flex flex-wrap gap-4">
                <Link
                  to="/contact"
                  className="bg-[#7A1C2A] hover:bg-[#5E1520] text-[#F5F4F2] px-7 py-3.5 text-xs font-bold tracking-[0.18em] uppercase transition-all rounded-[2px] inline-flex items-center gap-2"
                >
                  <span>Discuss a Project</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/portfolio"
                  className="border border-white/25 hover:border-white text-[#F5F4F2] px-7 py-3.5 text-xs font-bold tracking-[0.18em] uppercase transition-all rounded-[2px]"
                >
                  Selected Works
                </Link>
              </div>
            </div>

            {/* Clean Hairline Metrics */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-12 mt-12 border-t border-white/10">
              {metrics.map((m) => (
                <div key={m.label}>
                  <div className="font-heading text-2xl font-black text-[#F5F4F2]">
                    {m.value}
                  </div>
                  <div className="text-[11px] text-[#9A9A9A] uppercase tracking-wider mt-1">
                    {m.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Full-Bleed Architectural Image */}
          <div className="lg:col-span-6 relative min-h-[360px] lg:min-h-full overflow-hidden">
            <img
              src="/hero-highrise.png"
              alt="Construction & Contracting"
              className="w-full h-full object-cover grayscale contrast-125"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1A1918]/60 via-transparent to-transparent lg:bg-gradient-to-r lg:from-[#1A1918]/40 lg:via-transparent lg:to-transparent" />
          </div>
        </div>
      </section>

      {/* ARCHITECTURE SECTION NAV */}
      <nav className="w-full bg-white border-b border-[#1A1918]/10 sticky top-[68px] z-30">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 grid grid-cols-2 md:grid-cols-4 divide-x divide-[#1A1918]/10">
          {[
            { label: "Overview", href: "#overview" },
            { label: "Services & Capabilities", href: "#services-capabilities" },
            { label: "Construction Projects", href: "#construction-projects" },
            { label: "Quality & Safety", href: "#quality-safety" },
          ].map((nav) => (
            <a
              key={nav.href}
              href={nav.href}
              className="py-3.5 px-4 text-center text-xs font-bold tracking-[0.12em] uppercase text-[#1A1918]/75 hover:text-[#7A1C2A] hover:bg-[#F5F4F2]/60 transition-colors"
            >
              {nav.label}
            </a>
          ))}
        </div>
      </nav>

      {/* 2. EDITORIAL CAPABILITIES LIST (SERVICES & CAPABILITIES) */}
      <section id="services-capabilities" className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 py-20 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-14">
          <div className="lg:col-span-5">
            <span className="block text-[11px] font-bold tracking-[0.25em] text-[#7A1C2A] uppercase mb-3">
              CORE CAPABILITIES
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-black text-[#1A1918] leading-tight">
              Building with purpose.
            </h2>
          </div>
          <div className="lg:col-span-7 flex items-end">
            <p className="text-base text-[#1A1918]/70 max-w-xl leading-relaxed">
              End-to-end technical delivery backed by in-house engineering teams, certified trades, and strict quality control across every phase.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-10">
          {capabilities.map((cap) => (
            <div
              key={cap.num}
              className="border-t border-[#1A1918]/20 pt-6 group"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-black tracking-[0.2em] text-[#7A1C2A]">
                  {cap.num}
                </span>
                <ArrowUpRight className="w-4 h-4 text-[#9A9A9A] group-hover:text-[#7A1C2A] transition-colors" />
              </div>
              <h3 className="font-heading text-xl font-bold text-[#1A1918] mb-2">
                {cap.title}
              </h3>
              <p className="text-sm text-[#1A1918]/70 leading-relaxed">
                {cap.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 2B. ALL CONSTRUCTION SERVICES (INTERACTIVE ARCHITECTURAL SHOWCASE) */}
      <section className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 pb-20 lg:pb-28">
        <div className="border-t border-[#1A1918]/15 pt-16 mb-10">
          <span className="block text-[11px] font-bold tracking-[0.25em] text-[#7A1C2A] uppercase mb-2">
            TECHNICAL SCOPE
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl font-black text-[#1A1918]">
            Construction &amp; Contracting Services
          </h2>
        </div>

        {/* Service Selector Tabs */}
        <div className="grid grid-cols-2 lg:grid-cols-4 border-b border-[#1A1918]/15 mb-12">
          {servicesData.map((service, idx) => {
            const isActive = idx === activeServiceIdx;
            return (
              <button
                key={service.id}
                type="button"
                onClick={() => setActiveServiceIdx(idx)}
                className={`text-left py-4 px-4 sm:px-6 border-b-2 transition-all ${
                  isActive
                    ? "border-[#7A1C2A] text-[#1A1918]"
                    : "border-transparent text-[#9A9A9A] hover:text-[#1A1918]"
                }`}
              >
                <span className="block text-[10px] font-bold tracking-[0.22em] text-[#7A1C2A] mb-1">
                  {service.number}
                </span>
                <span className="font-heading text-xs sm:text-sm font-bold uppercase tracking-wide block truncate">
                  {service.title}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Service Editorial Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6 relative h-80 sm:h-[420px] overflow-hidden bg-[#1A1918]">
            <img
              src={activeService.images[0]}
              alt={activeService.title}
              className="w-full h-full object-cover grayscale contrast-125 transition-all duration-700"
              className="w-full h-full object-cover transition-all duration-700"
            />
            <div className="absolute bottom-4 left-4 bg-[#1A1918]/90 text-[#F5F4F2] px-3 py-1.5 text-[10px] font-bold tracking-[0.22em] uppercase">
              {activeService.number} / 0{servicesData.length}
            </div>
          </div>

          <div className="lg:col-span-6">
            <span className="block text-[11px] font-bold tracking-[0.22em] text-[#7A1C2A] uppercase mb-2">
              {activeService.lead}
            </span>
            <h3 className="font-heading text-2xl sm:text-3xl font-black text-[#1A1918] mb-4">
              {activeService.title}
            </h3>
            <p className="text-sm sm:text-base text-[#1A1918]/75 leading-relaxed mb-8">
              {activeService.description}
            </p>

            <div className="divide-y divide-[#1A1918]/10 border-y border-[#1A1918]/10 mb-8">
              {activeService.items.map((item, i) => (
                <div
                  key={item}
                  className="py-3 flex items-center justify-between text-sm text-[#1A1918]"
                >
                  <span>{item}</span>
                  <span className="text-[11px] font-bold text-[#9A9A9A]">
                    0{i + 1}
                  </span>
                </div>
              ))}
            </div>

            <Link
              to="/contact"
              className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.18em] uppercase text-[#7A1C2A] hover:text-[#1A1918] transition-colors"
            >
              <span>Inquire About This Service</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 3. EXECUTION METHODOLOGY (QUALITY & SAFETY) */}
      <section id="quality-safety" className="w-full bg-[#1A1918] text-[#F5F4F2]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-5 relative min-h-[320px] lg:min-h-full overflow-hidden">
            <img
              src="/hero-bridge.png"
              alt="Structured Execution"
              className="w-full h-full object-cover grayscale contrast-125"
            />
          </div>
          <div className="lg:col-span-7 px-6 sm:px-10 lg:px-14 py-16 lg:py-24">
            <span className="block text-[11px] font-bold tracking-[0.25em] text-[#9A9A9A] uppercase mb-3">
              HOW WE DELIVER
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-black text-[#F5F4F2] mb-12">
              Structured Execution Lifecycle
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {processSteps.map((item) => (
                <div key={item.step} className="border-l-2 border-[#7A1C2A] pl-5">
                  <span className="block text-[11px] font-bold tracking-[0.2em] text-[#9A9A9A] uppercase mb-1">
                    PHASE {item.step}
                  </span>
                  <h3 className="font-heading text-lg font-bold text-[#F5F4F2] mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#9A9A9A] leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. SELECTED WORKS (CONSTRUCTION PROJECTS) */}
      <section id="construction-projects" className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 py-20 lg:py-28">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
          <div>
            <span className="block text-[11px] font-bold tracking-[0.25em] text-[#7A1C2A] uppercase mb-2">
              SELECTED WORKS
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-black text-[#1A1918]">
              Landmark Delivery
            </h2>
          </div>
          <Link
            to="/portfolio"
            className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.18em] uppercase text-[#7A1C2A] hover:text-[#1A1918] transition-colors"
          >
            <span>Explore Full Portfolio</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featuredWorks.map((work) => (
            <div key={work.title} className="group">
              <div className="h-72 overflow-hidden mb-4 bg-[#1A1918]">
                <img
                  src={work.image}
                  alt={work.title}
                  className="w-full h-full object-cover grayscale contrast-125 transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="flex items-center justify-between text-[11px] font-bold tracking-[0.18em] uppercase text-[#7A1C2A] mb-1">
                <span>{work.sector}</span>
                <span className="text-[#9A9A9A]">{work.location}</span>
              </div>
              <h3 className="font-heading text-lg font-bold text-[#1A1918]">
                {work.title}
              </h3>
            </div>
          ))}
        </div>
      </section>

      {/* 5. CTA BAND */}
      <section className="w-full bg-[#1A1918] text-[#F5F4F2] border-t border-white/10 py-16">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <span className="block text-[11px] font-bold tracking-[0.25em] text-[#9A9A9A] uppercase mb-2">
              DUBAI MUNICIPALITY &bull; DEWA &bull; DCD APPROVED
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl font-black">
              Ready to discuss your next construction tender?
            </h2>
          </div>
          <Link
            to="/contact"
            className="bg-[#7A1C2A] hover:bg-[#5E1520] text-[#F5F4F2] px-8 py-4 text-xs font-bold tracking-[0.18em] uppercase transition-all rounded-[2px] inline-flex items-center gap-2 shrink-0"
          >
            <span>Request Consultation</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
