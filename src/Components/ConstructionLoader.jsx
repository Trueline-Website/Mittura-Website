import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import logoWhite from "../assets/mitturafooter.png";

export default function ConstructionLoader({ onComplete }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        const remaining = 100 - prev;
        const step = remaining > 20 ? (Math.random() > 0.35 ? 2 : 3) : 2;
        return Math.min(100, prev + step);
      });
    }, 24);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (progress === 100) {
      const exitTimer = setTimeout(() => {
        if (onComplete) onComplete();
      }, 320);
      return () => clearTimeout(exitTimer);
    }
  }, [progress, onComplete]);

  return (
    <motion.div
      initial={{ y: 0 }}
      exit={{
        y: "-100%",
        transition: { duration: 0.75, ease: [0.77, 0, 0.175, 1] },
      }}
      className="fixed inset-0 z-[9999] flex flex-col justify-between bg-mittura-gradient text-white p-6 sm:p-12 overflow-hidden select-none"
    >
      {/* TOP BAR */}
      <div className="flex items-center justify-between border-b border-white/20 pb-5">
        <div className="flex items-center gap-3">
          <span className="w-2 h-2 rounded-full bg-white" />
          <span className="text-[10px] sm:text-xs font-medium tracking-[0.25em] uppercase text-white/85">
            Mittura • Dubai, UAE
          </span>
        </div>
        <span className="text-xs font-sans tracking-widest text-white/50 uppercase">
          Est. 2018
        </span>
      </div>

      {/* CENTER STAGE */}
      <div className="max-w-3xl mx-auto w-full text-center flex flex-col items-center my-auto py-8">
        <motion.img
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          src={logoWhite}
          alt="Mittura"
          className="h-12 sm:h-16 w-auto object-contain mb-8"
        />

        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="font-editorial text-4xl sm:text-6xl font-normal text-white leading-tight mb-3"
        >
          Building Excellence.
        </motion.h1>

        <p className="text-xs sm:text-sm uppercase tracking-[0.2em] text-white/55">
          Turnkey Contracting &amp; Hospitality
        </p>
      </div>

      {/* BOTTOM PROGRESS */}
      <div className="w-full max-w-3xl mx-auto">
        <div className="flex items-end justify-between mb-2.5 text-xs font-sans">
          <span className="tracking-widest uppercase text-white/50">Loading</span>
          <span className="text-lg font-medium text-white">{progress}%</span>
        </div>
        <div className="w-full h-[2px] bg-white/25 overflow-hidden">
          <motion.div
            className="h-full bg-white"
            style={{ width: `${progress}%` }}
            transition={{ ease: "linear" }}
          />
        </div>
      </div>
    </motion.div>
  );
}
