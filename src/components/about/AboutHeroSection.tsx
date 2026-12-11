"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { aboutContent } from "@content/about";
import { EDITORIAL_EASE, heroLineVariants } from "@/lib/motion";
import { EyebrowLabel } from "@/components/ui/SectionPrimitives";

export function AboutHeroSection() {
  const prefersReduced = useReducedMotion();
  const { hero } = aboutContent;
  const slides = hero.slides;
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (prefersReduced || slides.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [prefersReduced, slides.length]);

  const currentSlide = slides[activeIndex];

  return (
    <section
      aria-label="About SAANJH Hero"
      className="relative flex min-h-[82vh] w-full flex-col justify-between overflow-hidden bg-ink pt-20 text-ivory sm:min-h-[88vh]"
    >
      <AnimatePresence mode="sync">
        <motion.div
          key={currentSlide.src}
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0, scale: 1.06 }}
          animate={prefersReduced ? { opacity: 1, scale: 1 } : { opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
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

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-ink/30 via-ink/25 to-ink/50"
      />

      <div className="container-editorial relative z-10 flex flex-1 flex-col justify-between py-12 sm:py-16">
        <div>
          <EyebrowLabel tone="dark">{hero.eyebrow}</EyebrowLabel>
        </div>

        <div className="mx-auto my-auto flex max-w-4xl flex-col items-center py-12 text-center">
          <h1 className="font-serif text-5xl font-light leading-[1.06] tracking-tight text-ivory sm:text-6xl lg:text-[76px]">
            <span className="block overflow-hidden">
              <motion.span
                custom={0}
                initial={prefersReduced ? false : "hidden"}
                animate="visible"
                variants={heroLineVariants}
                className="block"
              >
                {hero.headline}
              </motion.span>
            </span>
          </h1>

          <motion.p
            initial={prefersReduced ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.18, ease: EDITORIAL_EASE }}
            className="mt-6 max-w-2xl text-base font-light leading-relaxed text-ivory/85 sm:text-lg"
          >
            {hero.supportingLine}
          </motion.p>

          {/* Stats hidden per Section 1 until real numbers exist */}
          {hero.stats.length > 0 && (
            <div className="mt-12 grid grid-cols-1 gap-8 border-t border-ivory/20 pt-10 sm:grid-cols-3 sm:gap-12">
              {hero.stats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <p className="font-serif text-4xl font-light text-ivory">
                    {stat.value}
                  </p>
                  <p className="mt-1.5 text-[11px] uppercase tracking-[0.26em] text-ivory/70">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="flex items-center justify-end">
          {slides.length > 1 && (
            <div
              role="tablist"
              aria-label="About hero rotating photographs"
              className="flex items-center gap-2"
            >
              {slides.map((slide, idx) => {
                const isCurrent = idx === activeIndex;
                return (
                  <button
                    key={slide.src}
                    type="button"
                    role="tab"
                    aria-selected={isCurrent}
                    aria-label={`View frame ${idx + 1}`}
                    onClick={() => setActiveIndex(idx)}
                    className={`h-0.5 transition-all duration-500 ease-editorial ${
                      isCurrent
                        ? "w-8 bg-ivory"
                        : "w-3.5 bg-ivory/40 hover:bg-ivory/75"
                    }`}
                  />
                );
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
