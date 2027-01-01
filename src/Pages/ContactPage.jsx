import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, CheckCircle2, Send, ArrowRight } from "lucide-react";
import { CAREERS_OPENINGS } from "../data/sitePagesData";
import { HeroTextMotion, Reveal, StaggerGrid, StaggerItem } from "../Components/MotionPrimitives";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    division: "Construction & Contracting",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setFormData({
      name: "",
      email: "",
      phone: "",
      division: "Construction & Contracting",
      message: "",
    });
  };

  return (
    <div className="w-full bg-white text-black font-sans antialiased">
      {/* COMPACT HERO BANNER */}
      <section className="relative w-full h-[34vh] sm:h-[42vh] min-h-[260px] sm:min-h-[320px] bg-mittura-gradient text-white overflow-hidden select-none flex items-end pb-14 pt-28">
        <img
          src="/hero-bg-5.jpg"
          alt="Contact Mittura Dubai"
          className="absolute inset-0 w-full h-full object-cover opacity-45"
        />
        <div className="absolute inset-0 bg-mittura-overlay" />

        <HeroTextMotion className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-12 lg:px-20 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <h1 className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-normal text-white">
            Contact
          </h1>

          <div className="flex items-center gap-2 text-xs text-white/85">
            <Link to="/" className="font-semibold text-white hover:underline">
              Home
            </Link>
            <span>&gt;</span>
            <span>Contact</span>
          </div>
        </HeroTextMotion>
      </section>

      {/* MINIMAL ASYMMETRIC CONTACT DIRECTORY */}
      <section className="py-16 sm:py-24 lg:py-36 bg-white border-b border-black/10">
        <div className="max-w-5xl mx-auto px-6 sm:px-12 lg:px-20 grid grid-cols-1 md:grid-cols-12 gap-14 items-start">
          <Reveal x={-18} y={0} className="md:col-span-5">
            <h2 className="font-editorial text-3xl sm:text-4xl font-normal text-black">
              Get in touch:
            </h2>
          </Reveal>

          <StaggerGrid className="md:col-span-7 space-y-10">
            <StaggerItem className="flex items-start gap-4">
              <Mail className="w-5 h-5 text-[#8b2626] stroke-[1.5] mt-1 shrink-0" />
              <div>
                <span className="font-editorial text-xl text-black/55 block mb-0.5">
                  Drop us a line on
                </span>
                <a
                  href="mailto:info@mittura.com"
                  className="text-sm font-medium text-black hover:text-[#8b2626] transition-colors"
                >
                  info@mittura.com
                </a>
              </div>
            </StaggerItem>

            <StaggerItem className="flex items-start gap-4">
              <Phone className="w-5 h-5 text-[#8b2626] stroke-[1.5] mt-1 shrink-0" />
              <div>
                <span className="font-editorial text-xl text-black/55 block mb-0.5">
                  Call us on
                </span>
                <div className="space-y-1.5">
                  <a
                    href="tel:+97142800334"
                    className="block text-sm font-medium text-black hover:text-[#8b2626] transition-colors"
                  >
                    +971 4 280 0334 (Dubai)
                  </a>
                  <a
                    href="tel:+97126444867"
                    className="block text-sm font-medium text-black hover:text-[#8b2626] transition-colors"
                  >
                    +971 2 644 4867 (Abu Dhabi)
                  </a>
                </div>
              </div>
            </StaggerItem>

            <StaggerItem className="flex items-start gap-4">
              <MapPin className="w-5 h-5 text-[#8b2626] stroke-[1.5] mt-1 shrink-0" />
              <div>
                <span className="font-editorial text-xl text-black/55 block mb-0.5">
                  Dubai Headquarters
                </span>
                <p className="text-sm text-black">
                  3504, Aspin Commercial Tower, Sheikh Zayed Road, P.O Box 237763, Dubai, UAE
                </p>
              </div>
            </StaggerItem>

            <StaggerItem className="flex items-start gap-4">
              <MapPin className="w-5 h-5 text-[#8b2626] stroke-[1.5] mt-1 shrink-0" />
              <div>
                <span className="font-editorial text-xl text-black/55 block mb-0.5">
                  Abu Dhabi Office
                </span>
                <p className="text-sm text-black leading-relaxed">
                  2103, ADCP Tower C, Al Zahiya, P.O 54471, Abu Dhabi, UAE
                </p>
                <a
                  href="tel:+97126444867"
                  className="inline-block text-sm font-medium text-black hover:text-[#8b2626] transition-colors mt-1"
                >
                  +971 2 644 4867 (Abu Dhabi)
                </a>
              </div>
            </StaggerItem>
          </StaggerGrid>
        </div>
      </section>

      {/* CLEAN MINIMAL INQUIRY FORM */}
      <section className="py-16 sm:py-24 lg:py-36 bg-[#F7F7F7]">
        <Reveal className="max-w-3xl mx-auto px-6 sm:px-12">
          <div className="mb-12">
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8b2626] block mb-2">
              Project Inquiry
            </span>
            <h2 className="font-editorial text-3xl sm:text-4xl font-normal text-black">
              Tell us about your project
            </h2>
          </div>

          {submitted ? (
            <div className="p-8 bg-white border border-black/15">
              <div className="flex items-center gap-2.5 text-black font-editorial text-2xl mb-2">
                <CheckCircle2 className="w-5 h-5 text-[#8b2626]" />
                <span>Message Sent</span>
              </div>
              <p className="text-sm text-black/65 mb-5">
                Thanks for reaching out. Someone from our Dubai office will get back to you within one working day.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8b2626] hover:underline cursor-pointer"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-7 bg-white p-6 sm:p-10 lg:p-12 border border-black/10">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-black/70 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-3.5 py-2.5 border border-black/20 text-sm focus:outline-none focus:border-[#8b2626]"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-black/70 mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-3.5 py-2.5 border border-black/20 text-sm focus:outline-none focus:border-[#8b2626]"
                    placeholder="name@company.com"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-black/70 mb-2">
                    Phone
                  </label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-3.5 py-2.5 border border-black/20 text-sm focus:outline-none focus:border-[#8b2626]"
                    placeholder="+971 ..."
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-black/70 mb-2">
                    Division
                  </label>
                  <select
                    value={formData.division}
                    onChange={(e) => setFormData({ ...formData, division: e.target.value })}
                    className="w-full px-3.5 py-2.5 border border-black/20 bg-white text-sm focus:outline-none focus:border-[#8b2626]"
                  >
                    <option>Construction &amp; Contracting</option>
                    <option>Hospitality &amp; FF&amp;E</option>
                    <option>MEP &amp; Infrastructure</option>
                    <option>General Inquiry / RFP</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-black/70 mb-2">
                  Project Brief *
                </label>
                <textarea
                  rows={4}
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-3.5 py-2.5 border border-black/20 text-sm focus:outline-none focus:border-[#8b2626]"
                  placeholder="Scope, location, and timeline..."
                />
              </div>

              <button
                type="submit"
                className="inline-flex items-center gap-2.5 px-8 py-3.5 bg-[#8b2626] hover:bg-[#40181A] text-white text-xs font-semibold uppercase tracking-[0.16em] transition-colors cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Submit Inquiry</span>
              </button>
            </form>
          )}
        </Reveal>
      </section>

      {/* CAREERS SECTION INSIDE CONTACT PAGE */}
      <section id="careers" className="border-t border-black/10 py-20 lg:py-24 px-6 sm:px-12 lg:px-20 bg-[#F7F7F7]">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8b2626] block mb-2">
                Join Our Team
              </span>
              <h2 className="font-editorial text-3xl sm:text-4xl font-normal text-black">
                Careers at Mittura
              </h2>
            </div>
            <Link
              to="/careers"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#8b2626] hover:text-black transition-colors"
            >
              <span>View All Openings &amp; Apply</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {CAREERS_OPENINGS.slice(0, 4).map((role) => (
              <Link
                key={role.title}
                to="/careers"
                className="bg-white border border-black/10 p-5 hover:border-[#8b2626] transition-colors flex items-center justify-between gap-4"
              >
                <div>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#8b2626] block mb-1">
                    {role.department} &bull; {role.location}
                  </span>
                  <h3 className="text-sm font-bold text-black">{role.title}</h3>
                </div>
                <ArrowRight className="w-4 h-4 text-black/40 shrink-0" />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
