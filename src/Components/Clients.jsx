import React from "react";
import { Reveal, StaggerGrid, StaggerItem } from "./MotionPrimitives";

const corporatePartners = [
  { name: "HSBC Corporate", tag: "Banking Fit-Out" },
  { name: "Etisalat Hub", tag: "Telecom & MEP" },
  { name: "Casa Lusso", tag: "Luxury Retail" },
  { name: "The 118 Downtown", tag: "Elite Residential" },
  { name: "Adria Medical Center", tag: "Clinical Healthcare" },
  { name: "SAJ Development", tag: "Private Villas" },
  { name: "Akoya Oxygen", tag: "Infrastructure" },
  { name: "Mira Oasis", tag: "Master Community" },
];

export default function Clients() {
  return (
    <section className="py-16 sm:py-24 lg:py-32 bg-[#F7F7F7] border-t border-black/10 select-none">
      <div className="max-w-7xl mx-auto px-5 sm:px-10 lg:px-20">
        <Reveal className="text-center mb-12 sm:mb-16">
          <span className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#8b2626] block mb-3">
            Trusted Across Dubai
          </span>
          <h3 className="font-editorial text-2xl sm:text-4xl font-normal text-black">
            Clients &amp; Developments
          </h3>
        </Reveal>

        <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6" stagger={0.05}>
          {corporatePartners.map((partner) => (
            <StaggerItem key={partner.name}>
              <div className="bg-white p-6 sm:p-8 border border-black/10 hover:border-[#8b2626] hover:-translate-y-0.5 transition-all duration-300">
                <h4 className="font-editorial text-xl font-normal text-black mb-1">
                  {partner.name}
                </h4>
                <p className="text-[11px] uppercase tracking-[0.14em] text-black/55">
                  {partner.tag}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
