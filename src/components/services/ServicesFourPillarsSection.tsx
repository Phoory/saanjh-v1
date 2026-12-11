"use client";

import Image from "next/image";
import { servicesContent } from "@content/services";
import {
  EditorialButton,
  EyebrowLabel,
  MaskReveal,
  Reveal,
} from "@/components/ui/SectionPrimitives";

export function ServicesFourPillarsSection() {
  const { fourPillars, functionsCovered, bookingBanner } = servicesContent;

  return (
    <>
      {/* Four Pillars of Craft */}
      <section
        aria-labelledby="four-pillars-heading"
        className="section-pad border-t border-hairline bg-ivory-soft"
      >
        <div className="container-editorial">
          <Reveal className="flex flex-col items-center text-center">
            <EyebrowLabel>{fourPillars.eyebrow}</EyebrowLabel>

            <h2
              id="four-pillars-heading"
              className="mt-7 font-serif text-4xl font-light text-ink sm:text-5xl lg:text-6xl"
            >
              {fourPillars.headingLead}{" "}
              <span className="text-stone">{fourPillars.headingMuted}</span>
            </h2>

            <p className="mt-4 max-w-2xl text-base text-stone sm:text-[17px]">
              {fourPillars.subtitle}
            </p>
          </Reveal>

          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {fourPillars.cards.map((card, idx) => (
              <Reveal key={card.number} delay={idx * 0.08}>
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-hairline bg-ivory transition-colors duration-300 ease-editorial hover:border-ink/25">
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-ivory-warm">
                    <Image
                      src={card.image.src}
                      alt={card.image.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover transition-transform duration-700 ease-editorial group-hover:scale-105"
                    />
                    <span className="absolute left-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-ivory/95 font-serif text-sm text-ink">
                      {card.number}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-7">
                    <h3 className="font-serif text-2xl font-light leading-tight text-ink">
                      <span className="block">{card.titleTop}</span>
                      <span className="text-base uppercase tracking-[0.22em] text-stone">
                        {card.titleBottom}
                      </span>
                    </h3>

                    <p className="mt-4 text-sm leading-relaxed text-stone">
                      {card.description}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Complete Functions Covered 3x4 Grid */}
      <section
        aria-labelledby="functions-covered-heading"
        className="section-pad relative overflow-hidden border-t border-ivory/10 bg-ink text-ivory"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(247,244,239,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(247,244,239,0.04) 1px, transparent 1px)",
          backgroundSize: "52px 52px",
        }}
      >
        <div className="container-editorial relative z-10">
          <Reveal className="flex flex-col items-center text-center">
            <EyebrowLabel tone="dark">
              {functionsCovered.eyebrow}
            </EyebrowLabel>

            <h2
              id="functions-covered-heading"
              className="mt-7 font-serif text-4xl font-light text-ivory sm:text-5xl lg:text-6xl"
            >
              {functionsCovered.heading}
            </h2>

            <p className="mt-4 max-w-2xl text-base font-light text-ivory/75">
              {functionsCovered.subtitle}
            </p>
          </Reveal>

          <Reveal className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {functionsCovered.functions.map((fn) => (
              <div
                key={fn}
                className="group flex items-center gap-3.5 rounded-xl border border-ivory/15 bg-ivory/[0.04] px-6 py-5 transition-all duration-300 ease-editorial hover:border-gold/55 hover:bg-ivory/[0.08]"
              >
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 shrink-0 rounded-full bg-gold transition-transform duration-300 ease-editorial group-hover:scale-125"
                />
                <span className="font-serif text-lg font-light tracking-wide text-ivory/90">
                  {fn}
                </span>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Quiet Editorial Strip */}
      <div className="border-t border-hairline bg-ivory py-14 text-center">
        <p className="container-editorial font-serif text-3xl font-light text-ink sm:text-4xl">
          “{functionsCovered.closingLine}”
        </p>
      </div>

      {/* Booking Window Banner */}
      <section
        aria-label="Seasonal Booking Window"
        className="relative flex min-h-[440px] items-center justify-center overflow-hidden bg-ink py-20 text-center text-ivory sm:min-h-[500px]"
      >
        <MaskReveal className="absolute inset-0">
          <Image
            src={bookingBanner.image.src}
            alt={bookingBanner.image.alt}
            fill
            sizes="100vw"
            className="object-cover"
          />
        </MaskReveal>

        <div aria-hidden="true" className="absolute inset-0 bg-ink/45" />

        <Reveal className="container-editorial relative z-10 flex flex-col items-center">
          <h2 className="max-w-3xl font-serif text-3xl font-light leading-snug text-ivory sm:text-4xl lg:text-[42px]">
            {bookingBanner.heading}
          </h2>
          <p className="mt-5 max-w-2xl text-base font-light leading-relaxed text-ivory/85 sm:text-[17px]">
            {bookingBanner.subtext}
          </p>
          <div className="mt-8">
            <EditorialButton href={bookingBanner.ctaHref} variant="light">
              {bookingBanner.ctaLabel}
            </EditorialButton>
          </div>
        </Reveal>
      </section>
    </>
  );
}
