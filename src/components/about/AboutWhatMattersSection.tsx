"use client";

import Image from "next/image";
import { aboutContent } from "@content/about";
import {
  EditorialButton,
  MaskReveal,
  Reveal,
} from "@/components/ui/SectionPrimitives";

export function AboutWhatMattersSection() {
  const { whatMatters } = aboutContent;

  return (
    <section
      aria-labelledby="about-what-matters-heading"
      className="section-pad border-t border-hairline bg-ivory-soft"
    >
      <div className="container-editorial grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-6">
          <div className="flex items-center gap-4">
            <span aria-hidden="true" className="h-px w-8 bg-gold/60" />
            <span className="text-[11px] uppercase tracking-[0.28em] text-stone">
              {whatMatters.eyebrow}
            </span>
          </div>

          <h2
            id="about-what-matters-heading"
            className="mt-6 font-serif text-4xl font-light leading-[1.08] text-ink sm:text-5xl lg:text-[54px]"
          >
            {whatMatters.headingLines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h2>

          <p className="mt-6 font-serif text-2xl font-light text-ink/90">
            {whatMatters.leadLine}
          </p>

          <div className="mt-5 space-y-4 text-base leading-relaxed text-stone sm:text-[17px]">
            {whatMatters.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-9">
            <EditorialButton href={whatMatters.ctaHref} variant="secondary">
              {whatMatters.ctaLabel}
            </EditorialButton>
          </div>
        </Reveal>

        <div className="lg:col-span-6">
          <MaskReveal className="group relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-hairline bg-ivory-warm">
            <Image
              src={whatMatters.image.src}
              alt={whatMatters.image.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover transition-transform duration-700 ease-editorial group-hover:scale-105"
            />
          </MaskReveal>
        </div>
      </div>
    </section>
  );
}
