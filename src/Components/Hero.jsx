import React, { useState, useEffect, useCallback, useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Phone, Mail, MapPin, Pause, Play } from "lucide-react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

const SLIDES = [
  {
    id: "legacy",
    line1: "A Legacy",
    line2: "Built on Quality.",
    to: "/about/legacy",
    linkLabel: "Discover Our Story",
    image: "/mittura-projects/the118-2.png",
  },
  {
    id: "construction",
    line1: "Precision Civil",
    line2: "& MEP Delivery.",
    to: "/construction",
    linkLabel: "Construction & Contracting",
    image: "/hero-highrise.png",
  },
  {
    id: "hospitality",
    line1: "Bespoke Spaces.",
    line2: "Turnkey Craft.",
    to: "/hospitality",
    linkLabel: "Hospitality & FF&E",
    image: "/mittura-projects/casa-lusso-1.png",
  },
  {
    id: "infrastructure",
    line1: "Engineering Dubai’s",
    line2: "Next Landmarks.",
    to: "/projects",
    linkLabel: "Explore Projects",
    image: "/generated/about-legacy.jpg",
  },
];

const SLIDE_DURATION_MS = 5500;

export default function Hero({ isLoaded = true }) {
  const shouldReduceMotion = useReducedMotion();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [controlsHovered, setControlsHovered] = useState(false);
  const [announcement, setAnnouncement] = useState("");
  const touchStartX = useRef(null);

  const totalSlides = SLIDES.length;
  const activeSlide = SLIDES[currentIndex];
  const effectivelyPaused = isPaused || controlsHovered;

  const goToSlide = useCallback(
    (nextIndex, announce = true) => {
      const normalized = (nextIndex + totalSlides) % totalSlides;
      setCurrentIndex(normalized);
      if (announce) {
        setAnnouncement(
          `Slide ${normalized + 1} of ${totalSlides}: ${SLIDES[normalized].line1} ${SLIDES[normalized].line2}`
        );
      }
    },
    [totalSlides]
  );

  // Auto-advance timer once page loader completes
  useEffect(() => {
    if (!isLoaded || effectivelyPaused || shouldReduceMotion) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % totalSlides);
    }, SLIDE_DURATION_MS);
    return () => clearInterval(timer);
  }, [isLoaded, effectivelyPaused, shouldReduceMotion, totalSlides, currentIndex]);

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const deltaX = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(deltaX) > 48) {
      goToSlide(deltaX < 0 ? currentIndex + 1 : currentIndex - 1, true);
    }
    touchStartX.current = null;
  };

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Mittura Featured Showcase"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative w-full h-screen min-h-[640px] bg-mittura-gradient text-white overflow-hidden select-none"
    >
      {/* FULL-SCREEN ANIMATED IMAGE WITH KEN BURNS ZOOM STARTING ON REVEAL */}
      <AnimatePresence mode="sync">
        <motion.div
          key={activeSlide.id}
          role="group"
          aria-roledescription="slide"
          aria-label={`${currentIndex + 1} of ${totalSlides}`}
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0 w-full h-full"
        >
          <motion.img
            src={activeSlide.image}
            alt={`${activeSlide.line1} ${activeSlide.line2}`}
            initial={
              shouldReduceMotion ? { scale: 1 } : { scale: 1.12 }
            }
            animate={
              shouldReduceMotion
                ? { scale: 1 }
                : isLoaded
                ? { scale: 1 }
                : { scale: 1.12 }
            }
            transition={{
              duration: shouldReduceMotion ? 0 : 7,
              ease: "easeOut",
            }}
            className="w-full h-full object-cover object-center will-change-transform"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#2A0D0E]/60 via-[#40181A]/25 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1E0809]/45 via-transparent to-transparent" />
        </motion.div>
      </AnimatePresence>

      {/* MINIMAL LEFT EDITORIAL HEADLINE */}
      <div className="relative z-10 w-full h-full px-6 sm:px-10 lg:px-16 xl:px-24 flex flex-col justify-center">
        <div className="max-w-2xl pt-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSlide.id}
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 28 }}
              animate={
                isLoaded
                  ? { opacity: 1, y: 0 }
                  : shouldReduceMotion
                  ? { opacity: 1 }
                  : { opacity: 0, y: 28 }
              }
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -14 }}
              transition={{
                duration: 0.7,
                delay: isLoaded && currentIndex === 0 ? 0.22 : 0,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <h1 className="font-editorial text-4xl sm:text-6xl lg:text-[68px] font-normal leading-[1.05] tracking-[-0.01em] text-white mb-6">
                {activeSlide.line1}
                <br />
                {activeSlide.line2}
              </h1>

              <Link
                to={activeSlide.to}
                className="inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/90 hover:text-[#8b2626] transition-colors group"
              >
                <motion.span
                  initial={shouldReduceMotion ? { scaleX: 1 } : { scaleX: 0 }}
                  animate={isLoaded ? { scaleX: 1 } : { scaleX: 0 }}
                  transition={{
                    duration: 0.55,
                    delay: isLoaded && currentIndex === 0 ? 0.42 : 0.15,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="w-6 h-[1.5px] origin-left bg-white group-hover:w-10 transition-all duration-300"
                />
                <span>{activeSlide.linkLabel}</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* ARCHITECTURAL QUICK-CONNECT DOCK (HERO RIGHT EDGE - DOES NOT OVERLAP LOWER SECTIONS) */}
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, x: 20 }}
        animate={isLoaded ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }}
        transition={{ duration: 0.65, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className="hidden md:flex flex-col items-end gap-2 absolute right-6 lg:right-10 top-1/2 -translate-y-1/2 z-20"
      >
        {[
          {
            href: "tel:+97142800334",
            label: "+971 4 280 0334",
            icon: Phone,
            isExternal: true,
          },
          {
            href: "mailto:info@mittura.com",
            label: "info@mittura.com",
            icon: Mail,
            isExternal: true,
          },
          {
            to: "/contact",
            label: "Sheikh Zayed Rd",
            icon: MapPin,
            isExternal: false,
          },
        ].map((item) => {
          const IconComp = item.icon;
          const inner = (
            <>
              <span className="max-w-0 overflow-hidden whitespace-nowrap text-[10px] font-semibold uppercase tracking-[0.16em] text-white opacity-0 group-hover:max-w-[160px] group-hover:opacity-100 group-hover:pl-3.5 group-hover:pr-2 transition-all duration-300">
                {item.label}
              </span>
              <span className="w-9 h-9 rounded-full flex items-center justify-center text-white group-hover:bg-white group-hover:text-[#8b2626] transition-colors shrink-0">
                <IconComp className="w-3.5 h-3.5" />
              </span>
            </>
          );

          return item.isExternal ? (
            <a
              key={item.label}
              href={item.href}
              aria-label={item.label}
              className="group flex items-center rounded-full bg-[#5c1c1c]/80 hover:bg-[#8b2626] backdrop-blur-md border border-white/25 p-0.5 shadow-lg transition-all duration-300"
            >
              {inner}
            </a>
          ) : (
            <Link
              key={item.label}
              to={item.to}
              aria-label={item.label}
              className="group flex items-center rounded-full bg-[#5c1c1c]/80 hover:bg-[#8b2626] backdrop-blur-md border border-white/25 p-0.5 shadow-lg transition-all duration-300"
            >
              {inner}
            </Link>
          );
        })}
      </motion.div>

      {/* MINIMAL CENTERED BOTTOM DASH INDICATORS + PAUSE CONTROL */}
      <div
        onMouseEnter={() => setControlsHovered(true)}
        onMouseLeave={() => setControlsHovered(false)}
        className="absolute inset-x-0 bottom-7 z-20 flex items-center justify-center gap-4 px-6"
      >
        <nav aria-label="Choose a slide" className="flex items-center gap-2.5">
          {SLIDES.map((slide, idx) => {
            const isActive = idx === currentIndex;
            return (
              <button
                key={slide.id}
                type="button"
                onClick={() => goToSlide(idx, true)}
                aria-label={`Go to slide ${idx + 1}: ${slide.line1} ${slide.line2}`}
                aria-current={isActive ? "true" : undefined}
                className="py-3 px-1 cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
              >
                <span
                  className={`relative block h-[2px] overflow-hidden transition-all duration-300 ${
                    isActive
                      ? "w-10 bg-white/35"
                      : "w-5 bg-white/45 hover:bg-white/80"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      key={`fill-${currentIndex}-${isLoaded}-${effectivelyPaused}`}
                      initial={{
                        scaleX:
                          shouldReduceMotion || !isLoaded || effectivelyPaused
                            ? 1
                            : 0,
                      }}
                      animate={{ scaleX: 1 }}
                      transition={{
                        duration:
                          shouldReduceMotion || !isLoaded || effectivelyPaused
                            ? 0
                            : SLIDE_DURATION_MS / 1000,
                        ease: "linear",
                      }}
                      className="block h-full w-full origin-left bg-white"
                    />
                  )}
                </span>
              </button>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={() => setIsPaused((p) => !p)}
          aria-label={isPaused ? "Play slideshow" : "Pause slideshow"}
          className="p-1.5 text-white/70 hover:text-white transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
        >
          {isPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
        </button>
      </div>

      <p className="sr-only" role="status" aria-live="polite">
        {announcement}
      </p>
    </section>
  );
}
