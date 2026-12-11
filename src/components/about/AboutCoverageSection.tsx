"use client";

import Image from "next/image";
import { aboutContent } from "@content/about";
import { MaskReveal, Reveal } from "@/components/ui/SectionPrimitives";

export function AboutCoverageSection() {
  const { fullCoverage } = aboutContent;

  return (
    <section
      aria-labelledby="about-coverage-heading"
      className="section-pad border-t border-hairline bg-ivory"
    >
      <div className="container-editorial">
        <Reveal className="flex flex-col items-center text-center">
          <div className="flex items-center gap-4">
            <span aria-hidden="true" className="h-px w-8 bg-gold/60" />
            <span className="text-[11px] uppercase tracking-[0.28em] text-stone">
              {fullCoverage.eyebrow}
            </span>
            <span aria-hidden="true" className="h-px w-8 bg-gold/60" />
          </div>

          <h2
            id="about-coverage-heading"
            className="mt-5 font-serif text-4xl font-light leading-[1.1] text-ink sm:text-5xl lg:text-6xl"
          >
            {fullCoverage.heading}
          </h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="relative lg:col-span-5">
            <MaskReveal className="group relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-hairline bg-ivory-warm">
              <Image
                src={fullCoverage.image.src}
                alt={fullCoverage.image.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover transition-transform duration-700 ease-editorial group-hover:scale-105"
              />
            </MaskReveal>

            {fullCoverage.overlayStat && (
              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-ink/90 px-6 py-3 text-center text-ivory">
                <p className="font-serif text-3xl font-light">
                  {fullCoverage.overlayStat.value}
                </p>
                <p className="text-[10px] uppercase tracking-[0.24em] text-gold">
                  {fullCoverage.overlayStat.label}
                </p>
              </div>
            )}
          </div>

          <Reveal className="lg:col-span-7">
            <p className="text-base leading-relaxed text-ink/80 sm:text-lg">
              <span className="font-normal text-ink">
                {fullCoverage.leadPrefix}
              </span>{" "}
              {fullCoverage.leadBody}
            </p>

            <blockquote className="my-8 border-l border-gold pl-6 font-serif text-2xl font-light italic leading-snug text-ink sm:text-3xl">
              {fullCoverage.pullQuote}
            </blockquote>

            <p className="text-base leading-relaxed text-stone sm:text-[17px]">
              {fullCoverage.detailBody}
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {fullCoverage.pillars.map((pillar, idx) => (
            <Reveal key={pillar.title} delay={idx * 0.08}>
              <div className="h-full rounded-2xl border border-hairline bg-ivory-soft px-6 py-7 text-center">
                <p className="text-[11px] font-normal uppercase tracking-[0.24em] text-ink">
                  {pillar.title}
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-stone">
                  {pillar.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
