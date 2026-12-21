import React from "react";
import Hero from "../Components/Hero";
import CapabilitiesShowcase from "../Components/CapabilitiesShowcase";
import ProminentProjects from "../Components/ProminentProjects";
import InnovationTimeline from "../Components/InnovationTimeline";
import Clients from "../Components/Clients";

export default function Home({ isLoaded = true }) {
  return (
    <div className="w-full bg-white text-black font-sans antialiased">
      {/* FULL-SCREEN ANIMATED SLIDER */}
      <Hero isLoaded={isLoaded} />

      {/* INTERACTIVE PORTFOLIO / CAPABILITIES SHOWCASE */}
      <CapabilitiesShowcase />

      {/* PROMINENT PROJECTS (MONOCHROME TO COLOR) */}
      <ProminentProjects />

      {/* INNOVATION & EXPERTISE TIMELINE */}
      <InnovationTimeline />

      {/* STRATEGIC PARTNERS */}
      <Clients />
    </div>
  );
}
