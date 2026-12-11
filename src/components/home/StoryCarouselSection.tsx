"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { homeContent } from "@content/home";
import {
  EditorialButton,
  MaskReveal,
  Reveal,
} from "@/components/ui/SectionPrimitives";

export function StoryCarouselSection() {
  const { storySection } = homeContent;
  const steps = storySection.steps;

  // Start on step 2 (index 1: "Experience") on desktop to match reference center focus
  const [selectedIndex, setSelectedIndex] = useState(1);

  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: "center",
    startIndex: 1,
    duration: 32,
  });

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

  const scrollTo = useCallback(
    (index: number) => emblaApi?.scrollTo(index),
    [emblaApi]
  );

  return (
    <section
      aria-labelledby="story-banner-heading"
      className="border-t border-hairline bg-ivory"
    >
      {/* Full-bleed Atmospheric Banner Band */}
      <div className="relative flex min-h-[340px] items-center justify-center overflow-hidden bg-ink py-20 text-center text-ivory sm:min-h-[420px]">
        <MaskReveal className="absolute inset-0">
          <Image
            src={storySection.bannerImage.src}
            alt={storySection.bannerImage.alt}
            fill
            sizes="100vw"
            className="object-cover"
          />
        </MaskReveal>

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-ink/35"
        />

        <Reveal className="container-editorial relative z-10 flex flex-col items-center">
          <h2
            id="story-banner-heading"
            className="max-w-3xl font-serif text-3xl font-light uppercase leading-tight tracking-[0.14em] text-ivory sm:text-4xl lg:text-[44px]"
          >
            {storySection.bannerHeadline}
          </h2>
          <p className="mt-5 max-w-2xl text-base font-light leading-relaxed text-ivory/85 sm:text-[17px]">
            {storySection.bannerSubtext}
          </p>
        </Reveal>
      </div>

      {/* Three-Step Endless-Loop Story Carousel */}
      <div className="section-pad bg-ivory-soft">
        <div className="container-editorial">
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex touch-pan-y">
              {steps.map((step, idx) => {
                const isActive = idx === selectedIndex;
                return (
                  <div
                    key={step.number}
                    className="min-w-0 shrink-0 grow-0 basis-[88%] px-2.5 sm:basis-[60%] lg:basis-1/3 lg:px-3.5"
                  >
                    <article
                      onClick={() => scrollTo(idx)}
                      className={`flex h-full cursor-pointer flex-col justify-between rounded-2xl border p-8 transition-all duration-500 ease-editorial sm:p-10 ${
                        isActive
                          ? "border-ink/25 bg-ivory opacity-100"
                          : "border-hairline bg-ivory/60 opacity-80 hover:opacity-100"
                      }`}
                    >
                      <div>
                        <p className="font-serif text-5xl font-light leading-none text-stone/60">
                          {step.number}
                        </p>

                        <h3 className="mt-4 font-serif text-3xl font-light text-ink">
                          {step.title}
                        </h3>

                        <p className="mt-1.5 text-[11px] uppercase tracking-[0.26em] text-gold">
                          {step.subtitle}
                        </p>

                        <div className="my-6 h-px w-full bg-hairline" />

                        <p className="font-serif text-xl font-light leading-snug text-ink">
                          {step.headline}
                        </p>

                        <p className="mt-3 text-[15px] leading-relaxed text-stone">
                          {step.description}
                        </p>
                      </div>
                    </article>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-10 flex flex-col items-center gap-7">
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => emblaApi?.scrollPrev()}
                aria-label="Previous step"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-hairline bg-ivory text-ink transition-colors duration-300 ease-editorial hover:border-ink"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>

              <div className="flex items-center gap-2" role="tablist" aria-label="Story steps">
                {steps.map((step, idx) => (
                  <button
                    key={step.number}
                    type="button"
                    role="tab"
                    aria-selected={idx === selectedIndex}
                    aria-label={`Select step ${step.number}: ${step.title}`}
                    onClick={() => scrollTo(idx)}
                    className={`h-1.5 rounded-full transition-all duration-300 ease-editorial ${
                      idx === selectedIndex
                        ? "w-6 bg-ink"
                        : "w-1.5 bg-stone/40 hover:bg-stone"
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={() => emblaApi?.scrollNext()}
                aria-label="Next step"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-hairline bg-ivory text-ink transition-colors duration-300 ease-editorial hover:border-ink"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>

            <EditorialButton href={storySection.cta.href} variant="secondary">
              {storySection.cta.label}
            </EditorialButton>
          </div>
        </div>
      </div>
    </section>
  );
}
