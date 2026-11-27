import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

const divisions = [
  {
    id: "construction",
    badge: "DIVISION 01",
    title: "CONSTRUCTION & CONTRACTING",
    subtitle:
      "Civil engineering, structural works, turnkey fit-out, and integrated MEP across landmark developments.",
    image: "/hero-highrise.png",
    imageClass: "grayscale contrast-125",
    overlayClass:
      "bg-gradient-to-t from-[#1A1918] via-[#1A1918]/50 to-[#1A1918]/20",
    accentBorder: "border-[#7A1C2A]",
    badgeText: "text-[#9A9A9A]",
    titleText: "text-[#F5F4F2]",
    subtitleText: "text-[#F5F4F2]/80",
    primaryBtnClass: "bg-[#7A1C2A] hover:bg-[#5E1520] text-[#F5F4F2]",
    secondaryBtnClass:
      "border border-white/30 hover:border-white bg-black/30 hover:bg-black/60 text-[#F5F4F2]",
    primaryCta: { label: "EXPLORE CONSTRUCTION", to: "/construction" },
    secondaryCta: { label: "INQUIRE NOW", to: "/contact" },
    delay: 0.15,
  },
  {
    id: "hospitality",
    badge: "DIVISION 02",
    title: "HOSPITALITY & FF&E",
    subtitle:
      "Bespoke furniture, fixtures, equipment, and curated interior experiences for luxury hospitality spaces.",
    image: "/hero-fitout.png",
    imageClass: "",
    overlayClass:
      "bg-gradient-to-t from-[#4A372D] via-[#4A372D]/45 to-[#4A372D]/15",
    accentBorder: "border-[#B69973]",
    badgeText: "text-[#EAE0D0]",
    titleText: "text-[#F8F5EE]",
    subtitleText: "text-[#EAE0D0]/90",
    primaryBtnClass: "bg-[#B69973] hover:bg-[#9B7F5C] text-[#1E1410]",
    secondaryBtnClass:
      "border border-[#EAE0D0]/35 hover:border-[#F8F5EE] bg-[#4A372D]/40 hover:bg-[#4A372D]/75 text-[#F8F5EE]",
    primaryCta: { label: "EXPLORE HOSPITALITY", to: "/hospitality" },
    secondaryCta: { label: "INQUIRE NOW", to: "/contact" },
    delay: 0.25,
  },
];

export default function Hero({ isLoaded = true }) {
  return (
    <section className="relative w-full min-h-screen bg-[#1A1918] text-white flex flex-col lg:flex-row pt-20 lg:pt-0 overflow-hidden select-none">
      {divisions.map((division, idx) => (
        <div
          key={division.id}
          className={`relative flex-1 lg:hover:flex-[1.12] min-h-[75vh] lg:min-h-screen flex flex-col justify-end p-8 sm:p-12 lg:p-16 transition-all duration-700 ease-out overflow-hidden group ${
            idx === 0 ? "border-b lg:border-b-0 lg:border-r border-white/15" : ""
          }`}
        >
          {/* Background Image */}
          <img
            src={division.image}
            alt={division.title}
            className={`absolute inset-0 w-full h-full object-cover object-center transition-transform duration-1000 ease-out group-hover:scale-105 ${division.imageClass}`}
          />

          {/* Clean Bottom-Up Gradient Overlay */}
          <div className={`absolute inset-0 ${division.overlayClass}`} />

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={isLoaded ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
            transition={{
              duration: 0.75,
              delay: division.delay,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="relative z-10 max-w-xl"
          >
            <div className={`border-l-[3px] ${division.accentBorder} pl-5 mb-5`}>
              <span
                className={`block text-[11px] font-bold tracking-[0.28em] ${division.badgeText} uppercase mb-2.5`}
              >
                {division.badge}
              </span>
              <h1
                className={`font-heading text-3xl sm:text-4xl xl:text-[42px] font-black tracking-[-0.02em] leading-[1.1] ${division.titleText} uppercase lg:min-h-[92px] flex items-end`}
              >
                {division.title}
              </h1>
            </div>

            <p
              className={`font-body ${division.subtitleText} text-sm sm:text-[15px] leading-relaxed mb-8 max-w-md lg:min-h-[48px]`}
            >
              {division.subtitle}
            </p>

            {/* Two Buttons per Side */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
              <Link
                to={division.primaryCta.to}
                className={`${division.primaryBtnClass} px-7 py-3.5 text-[11px] font-bold tracking-[0.18em] uppercase transition-all duration-300 flex items-center justify-center gap-2.5 shadow-lg active:scale-95 rounded-[2px]`}
              >
                <span>{division.primaryCta.label}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>

              <Link
                to={division.secondaryCta.to}
                className={`${division.secondaryBtnClass} px-6 py-3.5 text-[11px] font-bold tracking-[0.18em] uppercase transition-all duration-300 flex items-center justify-center gap-2 backdrop-blur-sm rounded-[2px]`}
              >
                <span>{division.secondaryCta.label}</span>
              </Link>
            </div>
          </motion.div>
        </div>
      ))}
    </section>
  );
}
