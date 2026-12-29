import React, { useState } from "react";
import { Link } from "react-router-dom";
import { CheckCircle2, Send } from "lucide-react";
import { CAREERS_OPENINGS } from "../data/sitePagesData";
import { HeroTextMotion, Reveal, StaggerGrid, StaggerItem } from "../Components/MotionPrimitives";

export default function CareersPage() {
  const [selectedRole, setSelectedRole] = useState(CAREERS_OPENINGS[0].title);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    note: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setFormData({ name: "", email: "", phone: "", note: "" });
  };

  return (
    <div className="w-full bg-white text-black font-sans antialiased">
      {/* COMPACT HERO */}
      <section className="relative w-full h-[34vh] sm:h-[42vh] min-h-[260px] sm:min-h-[320px] bg-mittura-gradient text-white overflow-hidden select-none flex items-end pb-14 pt-28">
        <img
          src="/generated/careers-team.jpg"
          alt="Careers at Mittura"
          className="absolute inset-0 w-full h-full object-cover opacity-45"
        />
        <div className="absolute inset-0 bg-mittura-overlay" />

        <HeroTextMotion className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-12 lg:px-20 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <h1 className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-normal text-white">
            Careers
          </h1>
          <div className="flex items-center gap-2 text-xs text-white/85">
            <Link to="/" className="font-semibold text-white hover:underline">
              Home
            </Link>
            <span>&gt;</span>
            <span>Careers</span>
          </div>
        </HeroTextMotion>
      </section>

      {/* ROLES & APPLICATION */}
      <section className="py-16 sm:py-24 lg:py-36 bg-white">
        <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-20 grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-start">
          <div className="lg:col-span-7">
            <Reveal>
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8b2626] block mb-2">
                Dubai, UAE
              </span>
              <h2 className="font-editorial text-3xl sm:text-4xl font-normal text-black mb-8">
                Open Positions
              </h2>
            </Reveal>

            <StaggerGrid className="divide-y divide-black/10 border-t border-black/10">
              {CAREERS_OPENINGS.map((role) => {
                const isSelected = selectedRole === role.title;
                return (
                  <StaggerItem key={role.id} className="py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <span className="text-[10px] font-sans text-[#8b2626] uppercase tracking-widest block mb-1">
                        {role.department} • {role.experience}
                      </span>
                      <h3 className="font-editorial text-2xl text-black mb-1">
                        {role.title}
                      </h3>
                      <p className="text-xs text-black/60 max-w-lg">
                        {role.summary}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedRole(role.title);
                        setSubmitted(false);
                      }}
                      className={`px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] border shrink-0 cursor-pointer transition-colors ${
                        isSelected
                          ? "bg-[#8b2626] border-[#8b2626] text-white"
                          : "bg-white border-black text-black hover:bg-[#8b2626] hover:border-[#8b2626] hover:text-white"
                      }`}
                    >
                      {isSelected ? "Selected" : "Apply"}
                    </button>
                  </StaggerItem>
                );
              })}
            </StaggerGrid>
          </div>

          <Reveal delay={0.1} className="lg:col-span-5 bg-[#F7F7F7] p-6 sm:p-10 lg:p-12 border border-black/10">
            <h3 className="font-editorial text-3xl font-normal text-black mb-6">
              Apply Now
            </h3>

            {submitted ? (
              <div className="p-6 bg-white border border-black/10">
                <div className="flex items-center gap-2 font-editorial text-2xl text-black mb-2">
                  <CheckCircle2 className="w-5 h-5 text-[#8b2626]" />
                  <span>Application Received</span>
                </div>
                <p className="text-xs text-black/65 mb-4">
                  Thank you for applying for <strong>{selectedRole}</strong>.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8b2626] hover:underline cursor-pointer"
                >
                  Apply for another role
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-black/70 mb-1.5">
                    Position
                  </label>
                  <select
                    value={selectedRole}
                    onChange={(e) => setSelectedRole(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-white border border-black/20 text-sm focus:outline-none focus:border-[#8b2626]"
                  >
                    {CAREERS_OPENINGS.map((r) => (
                      <option key={r.id} value={r.title}>
                        {r.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-black/70 mb-1.5">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-white border border-black/20 text-sm focus:outline-none focus:border-[#8b2626]"
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-black/70 mb-1.5">
                    Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-white border border-black/20 text-sm focus:outline-none focus:border-[#8b2626]"
                    placeholder="name@email.com"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-black/70 mb-1.5">
                    Phone *
                  </label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-white border border-black/20 text-sm focus:outline-none focus:border-[#8b2626]"
                    placeholder="+971 50 ..."
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-black/70 mb-1.5">
                    Experience / CV Link
                  </label>
                  <textarea
                    rows={3}
                    value={formData.note}
                    onChange={(e) => setFormData({ ...formData, note: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-white border border-black/20 text-sm focus:outline-none focus:border-[#8b2626]"
                    placeholder="Key UAE projects or portfolio link..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#8b2626] hover:bg-[#40181A] text-white py-3.5 text-xs font-semibold uppercase tracking-[0.16em] transition-colors cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Submit Application</span>
                </button>
              </form>
            )}
          </Reveal>
        </div>
      </section>
    </div>
  );
}
