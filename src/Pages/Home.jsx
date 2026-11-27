import React from "react";
import Hero from "../Components/Hero";
import DivisionsSection from "../Components/DivisionsSection";
import Services from "../Components/Services";
import About from "../Components/About";
import Portfolio from "../Components/Portfolio";
import Clients from "../Components/Clients";

export default function Home({ isLoaded = true }) {
  return (
    <div className="w-full bg-white font-sans antialiased">
      {/* SPLIT HERO HEADER */}
      <Hero isLoaded={isLoaded} />

      {/* OUR DIVISIONS & CAPABILITIES (PDF PAGES 3-5) */}
      <DivisionsSection />

      {/* SECTION 01: 'OUR SERVICES' (STAGGERED EDITORIAL GRID) */}
      <Services />

      {/* SECTION 02: 'ABOUT COMPANY' (EDITORIAL NARRATIVE & METRICS) */}
      <About />

      {/* SECTION 03: 'OUR PORTFOLIO' (GALLERY GRID WITH DELIVERY TIMELINES) */}
      <Portfolio />

      {/* PROVEN TRACK RECORD & PARTNERS */}
      <Clients />
    </div>
  );
}
