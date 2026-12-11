"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { homeContent } from "@content/home";
import { EDITORIAL_EASE, heroLineVariants } from "@/lib/motion";

export function HeroSection() {
  const prefersReduced = useReducedMotion();
  const slides = homeContent.hero.slides;
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (prefersReduced || slides.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, [prefersReduced, slides.length]);

  const currentSlide = slides[activeIndex];

  return (
    <section
      aria-label="Hero"
      className="relative flex min-h-[92vh] w-full items-center justify-center overflow-hidden bg-ink text-ivory sm:min-h-screen"
    >
      <AnimatePresence mode="sync">
        <motion.div
          key={currentSlide.src}
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0, scale: 1.08 }}
          animate={prefersReduced ? { opacity: 1, scale: 1 } : { opacity: 1, scale: 1 }}
          exit={prefersReduced ? { opacity: 0 } : { opacity: 0 }}
          transition={{
            opacity: { duration: 1.2, ease: EDITORIAL_EASE },
            scale: { duration: 6, ease: EDITORIAL_EASE },
          }}
          className="absolute inset-0"
        >
          <Image
            src={currentSlide.src}
            alt={currentSlide.alt}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </motion.div>
      </AnimatePresence>

      {/* Soft editorial veil for readability while keeping sunlit tones bright */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-ink/30 via-ink/25 to-ink/50"
      />

      <div className="container-editorial relative z-10 flex flex-col items-center py-28 text-center">
        <motion.p
          initial={prefersReduced ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EDITORIAL_EASE }}
          className="mb-6 text-[11px] uppercase tracking-[0.34em] text-ivory/80"
        >
          {homeContent.hero.eyebrow}
        </motion.p>

        <h1 className="max-w-4xl font-serif text-5xl font-light leading-[1.06] tracking-tight text-ivory sm:text-6xl md:text-7xl lg:text-[82px]">
          {homeContent.hero.headlineLines.map((line, index) => (
            <span key={line} className="block overflow-hidden">
              <motion.span
                custom={index}
                initial={prefersReduced ? false : "hidden"}
                animate="visible"
                variants={heroLineVariants}
                className="block"
              >
                {line}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p
          initial={prefersReduced ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.28, ease: EDITORIAL_EASE }}
          className="mt-7 max-w-2xl text-base font-light leading-relaxed text-ivory/85 sm:text-lg"
        >
          {homeContent.hero.supportingLine}
        </motion.p>

        {/* Slide progress bars matching reference hero indicator */}
        {slides.length > 1 && (
          <div
            role="tablist"
            aria-label="Hero showcase frames"
            className="mt-12 flex items-center gap-2.5"
          >
            {slides.map((slide, idx) => {
              const isCurrent = idx === activeIndex;
              return (
                <button
                  key={slide.src}
                  type="button"
                  role="tab"
                  aria-selected={isCurrent}
                  aria-label={`View hero frame ${idx + 1}`}
                  onClick={() => setActiveIndex(idx)}
                  className={`h-0.5 transition-all duration-500 ease-editorial ${
                    isCurrent
                      ? "w-10 bg-ivory"
                      : "w-4 bg-ivory/40 hover:bg-ivory/70"
                  }`}
                />
              );
            })}
          </div>
        )}
      </div>

      <div className="pointer-events-none absolute bottom-7 left-1/2 z-10 -translate-x-1/2">
        <span className="text-[10px] uppercase tracking-[0.3em] text-ivory/65">
          {homeContent.hero.scrollLabel}
        </span>
      </div>
    </section>
  );
}
