"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { servicesContent } from "@content/services";
import { EDITORIAL_EASE } from "@/lib/motion";
import {
  EditorialButton,
  EyebrowLabel,
  Reveal,
} from "@/components/ui/SectionPrimitives";

export function ServicesCatalogueSection() {
  const prefersReduced = useReducedMotion();
  const { fullServiceList, differenceCarousel } = servicesContent;
  const [diffIndex, setDiffIndex] = useState(0);

  const currentDiff = differenceCarousel.slides[diffIndex];

  const prevDiff = () => {
    setDiffIndex(
      (prev) =>
        (prev - 1 + differenceCarousel.slides.length) %
        differenceCarousel.slides.length
    );
  };

  const nextDiff = () => {
    setDiffIndex((prev) => (prev + 1) % differenceCarousel.slides.length);
  };

  return (
    <>
      {/* Full Service List — Elegant Editorial Text Cards */}
      <section
        aria-labelledby="full-service-list-heading"
        className="section-pad border-t border-hairline bg-ivory"
      >
        <div className="container-editorial">
          <Reveal className="mx-auto max-w-3xl text-center">
            <h2
              id="full-service-list-heading"
              className="font-serif text-3xl font-light leading-snug text-ink sm:text-4xl lg:text-[42px]"
            >
              {fullServiceList.heading}
            </h2>
          </Reveal>

          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
            {fullServiceList.categories.map((category, idx) => (
              <Reveal
                key={category.number}
                delay={idx * 0.06}
                className={
                  idx === fullServiceList.categories.length - 1
                    ? "md:col-span-2"
                    : ""
                }
              >
                <article className="relative h-full overflow-hidden rounded-2xl border border-hairline bg-ivory-soft p-8 sm:p-11">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute right-8 top-5 font-serif text-6xl font-light leading-none text-stone/15 sm:text-7xl"
                  >
                    {category.number}
                  </span>

                  <p className="font-serif text-lg italic text-stone">
                    {category.eyebrow}
                  </p>

                  <h3 className="mt-1 font-serif text-3xl font-normal uppercase tracking-wide text-ink">
                    {category.title}
                  </h3>

                  <div className="my-6 h-px w-full bg-hairline" />

                  <ul
                    className={`space-y-3 text-base text-ink/80 ${
                      idx === fullServiceList.categories.length - 1
                        ? "sm:grid sm:grid-cols-2 sm:gap-x-8 sm:space-y-0 sm:gap-y-3 lg:grid-cols-3"
                        : ""
                    }`}
                  >
                    {category.items.map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <span
                          aria-hidden="true"
                          className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-12 flex flex-col items-center gap-10">
            <EditorialButton href={fullServiceList.ctaHref} variant="secondary">
              {fullServiceList.ctaLabel}
            </EditorialButton>

            <div className="w-full max-w-3xl rounded-2xl border border-hairline bg-ivory-warm px-8 py-10 text-center sm:px-14">
              <p className="font-serif text-2xl font-light leading-relaxed text-ink sm:text-3xl">
                {fullServiceList.calloutLine}
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* "The Difference" Atmospheric Split Carousel */}
      <section
        aria-label="What Sets SAANJH Apart"
        className="section-pad relative overflow-hidden border-t border-hairline bg-ink text-ivory"
      >
        <Image
          src={differenceCarousel.image.src}
          alt={differenceCarousel.image.alt}
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-ink/55 backdrop-blur-[1px]"
        />

        <div className="container-editorial relative z-10 grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-6">
            <EyebrowLabel tone="dark">
              {differenceCarousel.eyebrow}
            </EyebrowLabel>

            <h2 className="mt-7 font-serif text-4xl font-light leading-[1.08] text-ivory sm:text-5xl lg:text-[54px]">
              {differenceCarousel.headingLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
              <span className="italic text-gold">
                {differenceCarousel.headingAccent}
              </span>
            </h2>
          </Reveal>

          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-ivory/25 bg-ink/45 p-8 backdrop-blur-md sm:p-11">
              <div className="min-h-[210px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentDiff.number}
                    initial={
                      prefersReduced ? { opacity: 1 } : { opacity: 0, x: 18 }
                    }
                    animate={{ opacity: 1, x: 0 }}
                    exit={
                      prefersReduced ? { opacity: 0 } : { opacity: 0, x: -18 }
                    }
                    transition={{ duration: 0.4, ease: EDITORIAL_EASE }}
                  >
                    <p className="font-serif text-5xl font-light text-ivory/50">
                      {currentDiff.number}
                    </p>
                    <h3 className="mt-3 font-serif text-2xl font-normal text-ivory sm:text-3xl">
                      {currentDiff.title}
                    </h3>
                    <p className="mt-4 text-base leading-relaxed text-ivory/85">
                      {currentDiff.description}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="mt-8 flex items-center justify-between border-t border-ivory/15 pt-6">
                <div className="flex items-center gap-2">
                  {differenceCarousel.slides.map((slide, idx) => (
                    <button
                      key={slide.number}
                      type="button"
                      aria-label={`View difference ${slide.number}`}
                      onClick={() => setDiffIndex(idx)}
                      className={`h-1.5 rounded-full transition-all duration-300 ease-editorial ${
                        idx === diffIndex
                          ? "w-6 bg-ivory"
                          : "w-1.5 bg-ivory/35 hover:bg-ivory/65"
                      }`}
                    />
                  ))}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Previous point"
                    onClick={prevDiff}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-ivory/30 text-ivory transition-colors hover:border-ivory hover:bg-ivory hover:text-ink"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next point"
                    onClick={nextDiff}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-ivory/30 text-ivory transition-colors hover:border-ivory hover:bg-ivory hover:text-ink"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
