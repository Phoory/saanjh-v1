"use client";

import { aboutContent } from "@content/about";
import { EyebrowLabel, Reveal } from "@/components/ui/SectionPrimitives";

export function AboutPhilosophySection() {
  const { philosophy } = aboutContent;

  return (
    <section
      aria-labelledby="about-philosophy-heading"
      className="section-pad border-t border-hairline bg-ivory-soft"
    >
      <div className="container-editorial">
        <Reveal className="flex flex-col items-center text-center">
          <EyebrowLabel>{philosophy.eyebrow}</EyebrowLabel>

          <h2
            id="about-philosophy-heading"
            className="mt-8 max-w-4xl font-serif text-4xl font-light leading-[1.12] text-ink sm:text-5xl lg:text-6xl"
          >
            {philosophy.headingLead}{" "}
            <span className="text-stone">{philosophy.headingAccent}</span>
            <span className="block">{philosophy.headingTail}</span>
          </h2>

          <div
            aria-hidden="true"
            className="mt-8 flex w-44 items-center gap-3"
          >
            <span className="h-px flex-1 bg-hairline" />
            <span className="h-1.5 w-1.5 bg-gold" />
            <span className="h-px flex-1 bg-hairline" />
          </div>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
          {philosophy.pillars.map((pillar, idx) => (
            <Reveal key={pillar.number} delay={idx * 0.12}>
              <article className="relative h-full overflow-hidden rounded-2xl border border-hairline bg-ivory p-8 sm:p-11">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-7 top-5 font-serif text-6xl font-light leading-none text-stone/15 sm:text-7xl"
                >
                  {pillar.number}
                </span>

                <h3 className="relative font-serif text-2xl font-normal text-ink sm:text-[26px]">
                  {pillar.title}
                </h3>

                <p className="relative mt-4 text-base leading-relaxed text-ink/75 sm:text-[17px]">
                  {pillar.bodyBeforeHighlight}
                  <span className="font-normal text-ink">
                    {pillar.leadHighlight}
                  </span>
                  {pillar.bodyAfterHighlight}
                </p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2} className="mt-12 text-center">
          <p className="mx-auto max-w-3xl font-serif text-xl font-light leading-relaxed text-ink/80 sm:text-2xl">
            {philosophy.closingLine}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
