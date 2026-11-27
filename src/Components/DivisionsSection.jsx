import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

const pillars = [
  { title: "BUILD", sub: "Civil / Fit-out" },
  { title: "ENGINEER", sub: "MEP / Technical" },
  { title: "CURATE", sub: "Hospitality / FF&E" },
  { title: "DELIVER", sub: "End-to-end" },
];

const constructionCapabilities = [
  "01  Civil Construction",
  "02  Interior Fit-out",
  "03  MEP Services",
  "04  Aluminium & Glass",
  "05  Security Systems",
  "06  Maintenance",
];

const hospitalityOfferings = [
  { title: "Hospitality Spaces", image: "/hero-villa.png" },
  { title: "Restaurants & Lounges", image: "/hero-fitout.png" },
  { title: "Furniture & Finishes", image: "/photo2.jpeg" },
  { title: "Bespoke Interiors", image: "/photo3.jpeg" },
];

export default function DivisionsSection() {
  return (
    <div id="divisions" className="w-full bg-[#F8F5EE] text-[#1A1918] select-none">
      {/* 01 / OUR DIVISIONS (PDF Page 3) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-24">
        <div className="mb-10">
          <span className="block text-[11px] font-bold tracking-[0.25em] text-[#7A1C2A] uppercase mb-3">
            01 / OUR DIVISIONS
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-[#1A1918] mb-3">
            Two disciplines. One standard of excellence.
          </h2>
          <p className="text-sm sm:text-base text-[#1A1918]/70 max-w-2xl">
            Move seamlessly from the built environment to the details that make a space exceptional.
          </p>
        </div>

        {/* Two Division Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            className="relative h-72 sm:h-80 overflow-hidden group rounded-[4px]"
          >
            <img
              src="/hero-highrise.png"
              alt="Construction & Contracting"
              className="w-full h-full object-cover grayscale contrast-125 transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1A1918] via-[#1A1918]/45 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
              <span className="block text-[10px] font-bold tracking-[0.25em] text-[#9A9A9A] uppercase mb-1">
                DIVISION 01
              </span>
              <h3 className="font-heading text-2xl sm:text-3xl font-black text-[#F5F4F2]">
                Construction &amp; Contracting
              </h3>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ delay: 0.1 }}
            className="relative h-72 sm:h-80 overflow-hidden group rounded-[4px]"
          >
            <img
              src="/hero-fitout.png"
              alt="Hospitality & FF&E"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#4A372D] via-[#4A372D]/45 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
              <span className="block text-[10px] font-bold tracking-[0.25em] text-[#EAE0D0] uppercase mb-1">
                DIVISION 02
              </span>
              <h3 className="font-heading text-2xl sm:text-3xl font-black text-[#F8F5EE]">
                Hospitality &amp; FF&amp;E
              </h3>
            </div>
          </motion.div>
        </div>

        {/* 4-Column Discipline Strip */}
        <div className="bg-white border border-[#1A1918]/10 grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-[#1A1918]/10">
          {pillars.map((pillar) => (
            <div key={pillar.title} className="p-5 sm:p-6">
              <span className="block text-xs font-black tracking-[0.18em] text-[#7A1C2A] uppercase mb-1">
                {pillar.title}
              </span>
              <span className="text-xs text-[#1A1918]/70">{pillar.sub}</span>
            </div>
          ))}
        </div>
      </section>

      {/* DIVISION 01: CONSTRUCTION & CONTRACTING (PDF Page 4) */}
      <section className="w-full bg-[#1A1918] text-[#F5F4F2]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-5 p-8 sm:p-12 lg:p-16 flex flex-col justify-center">
            <span className="text-[11px] font-bold tracking-[0.25em] text-[#9A9A9A] uppercase mb-3">
              DIVISION 01
            </span>
            <h3 className="font-heading text-3xl sm:text-4xl font-black text-[#F5F4F2] mb-4">
              Construction &amp; Contracting
            </h3>
            <p className="text-sm text-[#9A9A9A] leading-relaxed mb-6">
              Technical expertise, precision execution and reliable project delivery.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.18em] uppercase text-[#F5F4F2] hover:text-[#7A1C2A] transition-colors"
            >
              <span>Discuss a Building Project</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="lg:col-span-7 min-h-[260px] lg:min-h-[360px] overflow-hidden">
            <img
              src="/hero-bridge.png"
              alt="Construction & Contracting"
              className="w-full h-full object-cover grayscale contrast-125"
            />
          </div>
        </div>

        <div className="bg-[#F8F5EE] text-[#1A1918] py-14">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <span className="block text-[11px] font-bold tracking-[0.25em] text-[#7A1C2A] uppercase mb-2">
              CORE CAPABILITIES
            </span>
            <h4 className="font-heading text-2xl sm:text-3xl font-black mb-8">
              Building with purpose.
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-5">
              {constructionCapabilities.map((item) => (
                <div
                  key={item}
                  className="border-t border-[#1A1918]/15 pt-4 text-sm font-semibold text-[#1A1918]"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* DIVISION 02: HOSPITALITY & FF&E (PDF Page 5) */}
      <section className="w-full bg-[#4A372D] text-[#F8F5EE]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-5 p-8 sm:p-12 lg:p-16 flex flex-col justify-center">
            <span className="text-[11px] font-bold tracking-[0.25em] text-[#EAE0D0] uppercase mb-3">
              DIVISION 02
            </span>
            <h3 className="font-heading text-3xl sm:text-4xl font-black text-[#F8F5EE] mb-4">
              Hospitality &amp; FF&amp;E
            </h3>
            <p className="text-sm text-[#EAE0D0]/85 leading-relaxed mb-6">
              Where considered details create distinctive guest experiences.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.18em] uppercase text-[#F8F5EE] hover:text-[#B69973] transition-colors"
            >
              <span>Explore Hospitality Solutions</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="lg:col-span-7 min-h-[260px] lg:min-h-[360px] overflow-hidden">
            <img
              src="/hero-fitout.png"
              alt="Hospitality & FF&E"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <div className="bg-[#F8F5EE] text-[#1A1918] py-14">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <span className="block text-[11px] font-bold tracking-[0.25em] text-[#7A1C2A] uppercase mb-6">
              EXPLORE THE OFFERING
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {hospitalityOfferings.map((item) => (
                <div key={item.title} className="bg-white border border-[#1A1918]/10 overflow-hidden group">
                  <div className="h-44 overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-4">
                    <h5 className="font-heading text-sm font-bold text-[#1A1918]">
                      {item.title}
                    </h5>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
