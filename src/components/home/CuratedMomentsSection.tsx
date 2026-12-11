"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import { homeContent, type MomentSlide } from "@content/home";
import { EDITORIAL_EASE } from "@/lib/motion";
import { EyebrowLabel, Reveal } from "@/components/ui/SectionPrimitives";

export function CuratedMomentsSection() {
  const prefersReduced = useReducedMotion();
  const slides = homeContent.curatedMoments.slides;
  const stats = homeContent.curatedMoments.stats;

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [lightboxSlide, setLightboxSlide] = useState<MomentSlide | null>(null);

  const autoplayPlugin = useRef(
    Autoplay({
      delay: 5000,
      stopOnInteraction: false,
      stopOnMouseEnter: true,
    })
  );

  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      loop: true,
      align: "center",
      skipSnaps: false,
      duration: 32,
    },
    prefersReduced ? [] : [autoplayPlugin.current]
  );

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
      emblaApi.off("reInit", onSelect);
    };
  }, [emblaApi, onSelect]);

  useEffect(() => {
    if (!lightboxSlide) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxSlide(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxSlide]);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);
  const scrollTo = useCallback(
    (index: number) => emblaApi?.scrollTo(index),
    [emblaApi]
  );

  const formattedCurrent = String(selectedIndex + 1).padStart(2, "0");
  const formattedTotal = String(slides.length).padStart(2, "0");

  return (
    <section
      aria-labelledby="curated-moments-heading"
      className="section-pad bg-ivory-soft"
    >
      <div className="container-editorial">
        <Reveal className="flex flex-col items-center text-center">
          <EyebrowLabel>{homeContent.curatedMoments.eyebrow}</EyebrowLabel>

          <h2
            id="curated-moments-heading"
            className="mt-7 font-serif text-4xl font-light leading-[1.1] text-ink sm:text-5xl lg:text-6xl"
          >
            {homeContent.curatedMoments.headingLead}{" "}
            <span className="text-stone">
              {homeContent.curatedMoments.headingMuted}
            </span>
          </h2>

          <p className="mt-5 max-w-2xl text-base text-stone sm:text-[17px]">
            {homeContent.curatedMoments.subheading}
          </p>
        </Reveal>
      </div>

      <div
        className="relative mt-14 md:mt-16"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onTouchStart={() => setIsPaused(true)}
      >
        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex touch-pan-y">
            {slides.map((slide, idx) => {
              const isActive = idx === selectedIndex;
              return (
                <div
                  key={slide.id}
                  className="min-w-0 shrink-0 grow-0 basis-[82%] px-3 sm:basis-[54%] lg:basis-[34%] lg:px-4"
                >
                  <article
                    onClick={() => scrollTo(idx)}
                    className={`group relative cursor-pointer overflow-hidden rounded-2xl border transition-all duration-700 ease-editorial ${
                      isActive
                        ? "scale-100 border-ink/20 opacity-100"
                        : "scale-[0.94] border-hairline opacity-75 hover:opacity-95"
                    }`}
                  >
                    <div className="relative aspect-[4/5] w-full overflow-hidden bg-ivory-warm">
                      <Image
                        src={slide.image.src}
                        alt={slide.image.alt}
                        fill
                        sizes="(max-width: 640px) 82vw, (max-width: 1024px) 54vw, 34vw"
                        className="object-cover transition-transform duration-700 ease-editorial group-hover:scale-105"
                      />

                      <div
                        className={`absolute inset-0 bg-gradient-to-t from-ink/65 via-ink/10 to-transparent transition-opacity duration-500 ease-editorial ${
                          isActive
                            ? "opacity-100"
                            : "opacity-0 group-hover:opacity-100"
                        }`}
                      />

                      <div
                        className={`absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 text-ivory transition-all duration-500 ease-editorial ${
                          isActive
                            ? "translate-y-0 opacity-100"
                            : "translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100"
                        }`}
                      >
                        <div>
                          <p className="text-[10px] uppercase tracking-[0.28em] text-gold">
                            {slide.code}
                          </p>
                          <p className="mt-1.5 font-serif text-xl font-light leading-snug text-ivory">
                            {slide.caption}
                          </p>
                        </div>

                        <button
                          type="button"
                          aria-label={`Inspect ${slide.code} full view`}
                          onClick={(e) => {
                            e.stopPropagation();
                            setLightboxSlide(slide);
                          }}
                          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-ivory/40 bg-ink/35 text-ivory backdrop-blur-sm transition-colors duration-300 ease-editorial hover:border-ivory hover:bg-ivory hover:text-ink"
                        >
                          <Maximize2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </article>
                </div>
              );
            })}
          </div>
        </div>

        {/* Carousel Arrow Controls */}
        <div className="pointer-events-none absolute inset-y-0 left-0 right-0 hidden items-center justify-between px-4 md:flex lg:px-10">
          <button
            type="button"
            onClick={scrollPrev}
            aria-label="Previous moment"
            className="pointer-events-auto inline-flex h-11 w-11 items-center justify-center rounded-full border border-hairline bg-ivory/95 text-ink transition-colors duration-300 ease-editorial hover:border-ink hover:bg-ink hover:text-ivory focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={scrollNext}
            aria-label="Next moment"
            className="pointer-events-auto inline-flex h-11 w-11 items-center justify-center rounded-full border border-hairline bg-ivory/95 text-ink transition-colors duration-300 ease-editorial hover:border-ink hover:bg-ink hover:text-ivory focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        {/* Counter, Dots & Status */}
        <div className="container-editorial mt-9 flex flex-col items-center gap-4">
          <div className="flex items-center gap-4">
            <span className="font-serif text-sm tracking-[0.2em] text-ink">
              {formattedCurrent} / {formattedTotal}
            </span>

            <div
              role="tablist"
              aria-label="Curated moments pagination"
              className="flex items-center gap-2"
            >
              {slides.map((slide, idx) => {
                const isActive = idx === selectedIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Go to ${slide.code}`}
                    onClick={() => scrollTo(idx)}
                    className={`h-1.5 rounded-full transition-all duration-300 ease-editorial ${
                      isActive ? "w-5 bg-ink" : "w-1.5 bg-stone/40 hover:bg-stone"
                    }`}
                  />
                );
              })}
            </div>
          </div>

          <p className="text-[10px] uppercase tracking-[0.28em] text-stone">
            {prefersReduced
              ? "REDUCED MOTION · SWIPE OR TAP TO NAVIGATE"
              : isPaused
              ? "PAUSED · SWIPE TO NAVIGATE"
              : "AUTO-PLAYING · SWIPE TO NAVIGATE"}
          </p>
        </div>
      </div>

      {/* Stats row hidden per Section 1 until real numbers are provided */}
      {stats.length > 0 && (
        <div className="container-editorial mt-16 grid grid-cols-1 gap-6 md:grid-cols-3">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-hairline bg-ivory p-10 text-center"
            >
              <p className="font-serif text-5xl font-light text-ink">
                {stat.value}
              </p>
              <p className="mt-3 text-[11px] uppercase tracking-[0.24em] text-stone">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      )}

      {/* Clean Lightbox Modal matching reference expand icon */}
      <AnimatePresence>
        {lightboxSlide && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={lightboxSlide.caption}
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
            onClick={() => setLightboxSlide(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-ink/85 p-4 backdrop-blur-sm sm:p-8"
          >
            <motion.div
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl overflow-hidden rounded-2xl border border-ivory/15 bg-ink"
            >
              <button
                type="button"
                aria-label="Close expanded photograph"
                onClick={() => setLightboxSlide(null)}
                className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-ivory/30 bg-ink/50 text-ivory backdrop-blur-sm transition-colors hover:bg-ivory hover:text-ink"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="relative aspect-[4/5] w-full">
                <Image
                  src={lightboxSlide.image.src}
                  alt={lightboxSlide.image.alt}
                  fill
                  sizes="(max-width: 768px) 95vw, 672px"
                  className="object-cover"
                />
              </div>

              <div className="border-t border-ivory/15 px-6 py-5 text-ivory">
                <p className="text-[10px] uppercase tracking-[0.28em] text-gold">
                  {lightboxSlide.code}
                </p>
                <p className="mt-1 font-serif text-xl font-light">
                  {lightboxSlide.caption}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
