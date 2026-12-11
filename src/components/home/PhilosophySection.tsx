"use client";

import Image from "next/image";
import { homeContent } from "@content/home";
import {
  EditorialButton,
  EyebrowLabel,
  MaskReveal,
  Reveal,
} from "@/components/ui/SectionPrimitives";

export function PhilosophySection() {
  const { philosophy } = homeContent;

  return (
    <section
      aria-labelledby="philosophy-heading"
      className="section-pad border-t border-hairline bg-ivory"
    >
      <div className="container-editorial grid grid-cols-1 items-center gap-16 lg:grid-cols-12 lg:gap-14">
        {/* Left: Layered Editorial Portrait Composition */}
        <div className="relative lg:col-span-6">
          <MaskReveal className="group relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-hairline bg-ivory-warm">
            <Image
              src={philosophy.mainImage.src}
              alt={philosophy.mainImage.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover transition-transform duration-700 ease-editorial group-hover:scale-105"
            />
          </MaskReveal>

          <Reveal
            delay={0.18}
            className="relative z-10 -mt-16 ml-auto w-[44%] max-w-[230px] overflow-hidden rounded-2xl border-4 border-ivory bg-ivory-warm sm:-bottom-8 sm:right-6 sm:mt-0 sm:w-[40%] lg:absolute"
          >
            <div className="group relative aspect-[4/5] overflow-hidden rounded-xl border border-hairline">
              <Image
                src={philosophy.insetImage.src}
                alt={philosophy.insetImage.alt}
                fill
                sizes="230px"
                className="object-cover transition-transform duration-700 ease-editorial group-hover:scale-105"
              />
            </div>
          </Reveal>
        </div>

        {/* Right: Editorial Narrative */}
        <Reveal className="lg:col-span-6 lg:pl-6">
          <EyebrowLabel>{philosophy.eyebrow}</EyebrowLabel>

          <h2
            id="philosophy-heading"
            className="mt-7 font-serif text-4xl font-light leading-[1.08] text-ink sm:text-5xl lg:text-[54px]"
          >
            {philosophy.headingLead}{" "}
            <span className="italic text-gold">{philosophy.headingAccent}</span>
          </h2>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-ink/80 sm:text-[18px]">
            {philosophy.bodyLead}{" "}
            <span className="font-normal text-ink">
              {philosophy.bodyHighlightOne}
            </span>{" "}
            {philosophy.bodyMiddle}{" "}
            <span className="font-normal text-ink">
              {philosophy.bodyHighlightTwo}
            </span>
          </p>

          {/* Stats hidden per Section 1 until real numbers are supplied */}
          {philosophy.stats.length > 0 && (
            <div className="mt-8 grid grid-cols-2 gap-4">
              {philosophy.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="border border-hairline bg-ivory-soft p-6"
                >
                  <p className="font-serif text-4xl font-light text-ink">
                    {stat.value}
                  </p>
                  <p className="mt-1.5 text-[11px] uppercase tracking-[0.22em] text-stone">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          )}

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <EditorialButton href={philosophy.primaryCta.href} variant="primary">
              {philosophy.primaryCta.label}
            </EditorialButton>
            <EditorialButton
              href={philosophy.secondaryCta.href}
              variant="secondary"
            >
              {philosophy.secondaryCta.label}
            </EditorialButton>
          </div>

          <div className="mt-10 border-t border-hairline pt-6">
            <p className="text-[11px] uppercase tracking-[0.28em] text-stone">
              {philosophy.footnote}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
