import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight, MapPin } from "lucide-react";
import projects from "../data/projects.json";
import { HeroTextMotion, Reveal } from "../Components/MotionPrimitives";

export default function ProjectDetail() {
  const { id } = useParams();
  const reduce = useReducedMotion();
  const project = projects.find((p) => p.id === parseInt(id));
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  const images =
    project?.images && project.images.length > 0
      ? project.images
      : project?.gallery && project.gallery.length > 0
      ? [project.mainImage, ...project.gallery.filter((g) => g !== project.mainImage)]
      : project?.mainImage
      ? [project.mainImage]
      : [];

  const hasMultiple = images.length > 1;

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white text-black pt-24">
        <div className="text-center p-8">
          <h1 className="font-editorial text-4xl text-black mb-4">
            Project Not Found
          </h1>
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 bg-[#8b2626] hover:bg-[#40181A] text-white px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Projects
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white text-black min-h-screen pt-36 lg:pt-44 pb-32 font-sans antialiased">
      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-20">
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 text-black/60 hover:text-[#8b2626] text-xs font-semibold uppercase tracking-[0.14em] transition-colors mb-14"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to Projects
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-20 items-start mb-20">
          <HeroTextMotion className="lg:col-span-5">
            <div className="flex items-center gap-3 mb-4 text-[11px] font-semibold uppercase tracking-[0.16em]">
              <span className="text-[#8b2626]">{project.status || project.category}</span>
              <span className="text-black/30">•</span>
              <span className="text-black/60">{project.timeline}</span>
            </div>

            <h1 className="font-editorial text-4xl sm:text-5xl font-normal text-black leading-[1.08] mb-4">
              {project.name}
            </h1>

            <p className="text-sm text-black/60 mb-6 flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5 text-[#8b2626]" />
              <span>{project.location}</span>
            </p>

            <p className="text-sm sm:text-base text-black/75 leading-relaxed mb-8">
              {project.description}
            </p>

            <div className="py-5 border-y border-black/10 space-y-2 mb-8">
              <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#8b2626] block">
                Scope
              </span>
              <p className="text-sm font-medium text-black">{project.scope}</p>
            </div>

            <Link
              to="/contact"
              className="group inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#8b2626] hover:bg-[#40181A] text-white text-xs font-semibold uppercase tracking-[0.16em] transition-colors"
            >
              <span>Inquire About Similar Scope</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </HeroTextMotion>

          <Reveal delay={0.1} className="lg:col-span-7">
            <div className="relative aspect-[4/3] bg-[#F7F7F7] overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.img
                  key={images[activeImageIndex] || project.mainImage}
                  src={images[activeImageIndex] || project.mainImage}
                  alt={project.name}
                  initial={reduce ? { opacity: 1 } : { opacity: 0, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  decoding="async" loading="lazy" className="w-full h-full object-cover"
                />
              </AnimatePresence>

              {hasMultiple && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveImageIndex((prev) =>
                        prev === 0 ? images.length - 1 : prev - 1
                      )
                    }
                    aria-label="Previous image"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-[#8b2626]/85 hover:bg-[#40181A] text-white flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveImageIndex((prev) =>
                        prev === images.length - 1 ? 0 : prev + 1
                      )
                    }
                    aria-label="Next image"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-[#8b2626]/85 hover:bg-[#40181A] text-white flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
