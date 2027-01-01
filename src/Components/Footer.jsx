import React from "react";
import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, ArrowRight } from "lucide-react";
import logoWhite from "../assets/mitturafooter.png";
import { Reveal } from "./MotionPrimitives";

export default function Footer() {
  return (
    <footer className="w-full bg-mittura-gradient text-white border-t border-white/20 select-none">
      {/* TOP CTA STRIP */}
      <div className="border-b border-white/15">
        <div className="max-w-7xl mx-auto px-5 sm:px-10 lg:px-16 xl:px-20 py-14 sm:py-16 lg:py-20">
          <Reveal className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white/75 mb-2.5">
                Honest Work. Built to Last.
              </p>
              <h2 className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-normal text-white leading-[1.1]">
                Let&apos;s Talk About Your Build
              </h2>
            </div>

            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 sm:gap-4 shrink-0">
              <a
                href="tel:+97142800334"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 border border-white/45 hover:border-white text-white text-xs font-medium tracking-[0.14em] uppercase transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-white" />
                <span>+971 4 280 0334</span>
              </a>

              <Link
                to="/contact"
                className="group inline-flex items-center justify-center gap-2.5 px-7 py-3.5 bg-white hover:bg-white/90 text-black text-xs font-semibold tracking-[0.16em] uppercase transition-colors"
              >
                <span>Get in Touch</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#8b2626] group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </Reveal>
        </div>
      </div>

      {/* BALANCED 4-COLUMN MAIN FOOTER */}
      <div className="max-w-7xl mx-auto px-5 sm:px-10 lg:px-16 xl:px-20 pt-14 sm:pt-16 lg:pt-20 pb-10">
        <Reveal delay={0.1} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-10">
          {/* BRAND COLUMN */}
          <div className="sm:col-span-2 lg:col-span-4 flex flex-col justify-between">
            <div>
              <Link to="/" className="inline-block mb-6" aria-label="Mittura Home">
                <img
                  src={logoWhite}
                  alt="MITTURA"
                  loading="lazy"
                  decoding="async"
                  className="h-16 sm:h-20 lg:h-[88px] w-auto object-contain object-left"
                />
              </Link>
              <p className="text-sm text-white/85 leading-relaxed max-w-sm mb-6">
                Mittura Building Contracting L.L.C. handles civil construction, MEP, modular units, and hotel fit-outs across the UAE.
              </p>
            </div>

            <a
              href="mailto:info@mittura.com"
              className="inline-flex items-center gap-2.5 text-xs font-medium tracking-[0.06em] text-white hover:underline transition-colors w-fit"
            >
              <Mail className="w-4 h-4 text-white shrink-0" />
              <span>info@mittura.com</span>
            </a>
          </div>

          {/* NAVIGATION */}
          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/70 mb-5">
              Pages
            </h3>
            <ul className="space-y-3 text-xs uppercase tracking-[0.12em] text-white/90">
              <li>
                <Link to="/about/company-profile" className="hover:text-white hover:underline transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link to="/construction" className="hover:text-white hover:underline transition-colors">
                  Construction
                </Link>
              </li>
              <li>
                <Link to="/hospitality" className="hover:text-white hover:underline transition-colors">
                  Hospitality
                </Link>
              </li>
              <li>
                <Link to="/expertise" className="hover:text-white hover:underline transition-colors">
                  Expertise
                </Link>
              </li>
              <li>
                <Link to="/projects" className="hover:text-white hover:underline transition-colors">
                  Projects
                </Link>
              </li>
              <li>
                <Link to="/careers" className="hover:text-white hover:underline transition-colors">
                  Careers
                </Link>
              </li>
            </ul>
          </div>

          {/* DUBAI HEADQUARTERS */}
          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/70 mb-5">
              Dubai Office
            </h3>
            <div className="space-y-3.5 text-xs text-white/90 leading-relaxed">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-white/85 shrink-0 mt-0.5" />
                <span>
                  3504, Aspin Commercial Tower, Sheikh Zayed Road, P.O Box 237763, Dubai, UAE
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-white/85 shrink-0" />
                <a href="tel:+97142800334" className="hover:underline transition-colors">
                  +971 4 280 0334 (Dubai)
                </a>
              </div>
            </div>
          </div>

          {/* ABU DHABI OFFICE */}
          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/70 mb-5">
              Abu Dhabi Office
            </h3>
            <div className="space-y-3.5 text-xs text-white/90 leading-relaxed">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-white/85 shrink-0 mt-0.5" />
                <span>
                  2103, ADCP Tower C, Al Zahiya, P.O 54471, Abu Dhabi, UAE
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-white/85 shrink-0" />
                <a href="tel:+97126444867" className="hover:underline transition-colors">
                  +971 2 644 4867 (Abu Dhabi)
                </a>
              </div>
            </div>
          </div>
        </Reveal>

        <div className="mt-12 sm:mt-16 pt-6 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-white/75 text-center sm:text-left">
          <span>&copy; 2026 Mittura Building Contracting L.L.C.</span>
          <span>Dubai Municipality Lic. No. 814920</span>
        </div>
      </div>
    </footer>
  );
}
