import React from "react";
import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, ArrowRight } from "lucide-react";
import logoWhite from "../assets/mitturafooter.png";
import { Reveal } from "./MotionPrimitives";

export default function Footer() {
  return (
    <footer className="w-full bg-mittura-gradient text-white border-t border-white/20 select-none">
      {/* MINIMAL TOP CTA STRIP */}
      <div className="border-b border-white/20 py-20 lg:py-28 px-6 sm:px-12 lg:px-20">
        <Reveal className="max-w-7xl mx-auto flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white/80 block mb-3">
              Start a Conversation
            </span>
            <h2 className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-normal text-white leading-[1.08]">
              Building Excellence.
              <br />
              Delivering Trust.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href="tel:+97142800334"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 border border-white/50 hover:border-white text-white text-xs font-medium tracking-[0.14em] uppercase transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-white" />
              <span>+971 4 280 0334</span>
            </a>

            <Link
              to="/contact"
              className="group inline-flex items-center gap-2.5 px-7 py-3.5 bg-white hover:bg-white/90 text-black text-xs font-semibold tracking-[0.16em] uppercase transition-colors"
            >
              <span>Get in Touch</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#8b2626] group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </Reveal>
      </div>

      {/* MAIN FOOTER COLUMNS */}
      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-20 py-20 lg:py-24">
        <Reveal delay={0.1} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-14 lg:gap-16">
          <div className="lg:col-span-5">
            <Link to="/" className="inline-block mb-6" aria-label="Mittura Home">
              <img
                src={logoWhite}
                alt="MITTURA"
                className="h-11 w-auto object-contain"
              />
            </Link>
            <p className="text-sm text-white/85 leading-relaxed max-w-sm">
              Mittura Building Contracting L.L.C. delivers turnkey civil, MEP, modular, and bespoke hospitality interiors across the UAE.
            </p>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/75 mb-5">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-xs uppercase tracking-[0.12em] text-white/90">
              <li>
                <Link to="/about/company-profile" className="hover:underline transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link to="/construction" className="hover:underline transition-colors">
                  Construction &amp; Contracting
                </Link>
              </li>
              <li>
                <Link to="/hospitality" className="hover:underline transition-colors">
                  Hospitality &amp; FF&amp;E
                </Link>
              </li>
              <li>
                <Link to="/expertise" className="hover:underline transition-colors">
                  Expertise
                </Link>
              </li>
              <li>
                <Link to="/projects" className="hover:underline transition-colors">
                  Projects
                </Link>
              </li>
              <li>
                <Link to="/careers" className="hover:underline transition-colors">
                  Careers
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-4 space-y-4 text-sm text-white/90">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/75 mb-5">
              Headquarters
            </h3>
            <div className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-white shrink-0 mt-1" />
              <span className="text-xs leading-relaxed">
                3504, Aspin Tower, P.O.Box 237763, Sheikh Zayed Road, Dubai, UAE
              </span>
            </div>
            <div className="flex items-center gap-3">
              <Phone className="w-4 h-4 text-white shrink-0" />
              <a href="tel:+97142800334" className="text-xs hover:underline transition-colors">
                +971 4 280 0334
              </a>
            </div>
            <div className="flex items-center gap-3">
              <Mail className="w-4 h-4 text-white shrink-0" />
              <a href="mailto:info@mittura.com" className="text-xs hover:underline transition-colors">
                info@mittura.com
              </a>
            </div>
          </div>
        </Reveal>

        <div className="mt-20 pt-8 border-t border-white/20 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-white/75">
          <span>&copy; 2026 Mittura Building Contracting L.L.C.</span>
          <span>Dubai Municipality Lic. No. 814920</span>
        </div>
      </div>
    </footer>
  );
}
