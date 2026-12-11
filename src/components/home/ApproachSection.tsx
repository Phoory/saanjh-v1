"use client";

import Image from "next/image";
import { homeContent } from "@content/home";
import {
  EditorialButton,
  EyebrowLabel,
  MaskReveal,
  Reveal,
} from "@/components/ui/SectionPrimitives";

export function ApproachSection() {
  const { approach } = homeContent;

  return (
    <section
      aria-labelledby="approach-heading"
      className="section-pad border-t border-hairline bg-ivory-soft"
    >
      <div className="container-editorial grid grid-cols-1 items-start gap-16 lg:grid-cols-12 lg:gap-14">
        {/* Left: Coverage Philosophy */}
        <Reveal className="lg:col-span-6 lg:pr-4">
          <EyebrowLabel>{approach.eyebrow}</EyebrowLabel>

          <h2
            id="approach-heading"
            className="mt-7 font-serif text-4xl font-light leading-[1.08] text-ink sm:text-5xl lg:text-[54px]"
          >
            {approach.headingLead}{" "}
            <span className="text-stone">{approach.headingMuted}</span>
          </h2>

          <p className="mt-6 font-serif text-xl italic leading-relaxed text-ink/90">
            {approach.quoteLine}
          </p>

          <p className="mt-4 text-base leading-relaxed text-stone sm:text-[17px]">
            {approach.introText}
          </p>

          <div className="mt-8 rounded-2xl border border-hairline bg-ivory p-7">
            <p className="font-serif text-xl font-light leading-relaxed text-ink">
              {approach.calloutCardText}
            </p>
          </div>

          {/* Stats hidden per Section 1 until real numbers are supplied */}
          {approach.stats.length > 0 && (
            <div className="mt-8 grid grid-cols-3 gap-6 border-b border-hairline pb-8">
              {approach.stats.map((stat) => (
                <div key={stat.label}>
                  <p className="font-serif text-3xl font-light text-ink">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-[10px] uppercase tracking-[0.22em] text-stone">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          )}

          <div className="mt-10">
            <p className="font-serif text-3xl font-light leading-snug text-ink sm:text-4xl">
              {approach.signatureLead}
              <span className="block text-stone">
                {approach.signatureFollow}
              </span>
            </p>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-stone">
              {approach.editorialNote}
            </p>

            <div className="mt-8">
              <EditorialButton href={approach.cta.href} variant="secondary">
                {approach.cta.label}
              </EditorialButton>
            </div>
          </div>
        </Reveal>

        {/* Right: Multi-frame Photographic Composition */}
        <div className="space-y-8 lg:col-span-6">
          <div className="relative">
            <MaskReveal className="group relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-hairline bg-ivory-warm">
              <Image
                src={approach.mainImage.src}
                alt={approach.mainImage.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 ease-editorial group-hover:scale-105"
              />
            </MaskReveal>

            {/* Award badge intentionally omitted until verified awards exist */}
            {approach.awardBadge && (
              <div className="absolute bottom-6 left-6 bg-ink px-5 py-3 text-xs uppercase tracking-[0.2em] text-ivory">
                {approach.awardBadge}
              </div>
            )}
          </div>

          <div className="relative grid grid-cols-12 items-center gap-4 pt-2">
            <Reveal delay={0.12} className="col-span-5">
              <div className="group relative aspect-[4/5] overflow-hidden rounded-2xl border border-hairline bg-ivory-warm">
                <Image
                  src={approach.insetImage.src}
                  alt={approach.insetImage.alt}
                  fill
                  sizes="(max-width: 1024px) 42vw, 22vw"
                  className="object-cover transition-transform duration-700 ease-editorial group-hover:scale-105"
                />
              </div>
            </Reveal>

            <MaskReveal className="group relative col-span-7 aspect-square overflow-hidden rounded-2xl border border-hairline bg-ivory-warm">
              <Image
                src={approach.secondaryImage.src}
                alt={approach.secondaryImage.alt}
                fill
                sizes="(max-width: 1024px) 58vw, 30vw"
                className="object-cover transition-transform duration-700 ease-editorial group-hover:scale-105"
              />
            </MaskReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
