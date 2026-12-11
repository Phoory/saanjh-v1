"use client";

import { useState } from "react";
import Image from "next/image";
import { servicesContent } from "@content/services";
import {
  EditorialButton,
  EyebrowLabel,
  MaskReveal,
  Reveal,
} from "@/components/ui/SectionPrimitives";

export function ServicesMethodologySection() {
  const { methodology, collections, commitmentAndProcess, investmentSplit } =
    servicesContent;
  const [activeStep, setActiveStep] = useState(0);

  return (
    <>
      {/* Our Signature Bespoke Method — Interactive 4-Step Flow */}
      <section
        aria-labelledby="services-method-heading"
        className="section-pad border-t border-hairline bg-ivory"
      >
        <div className="container-editorial grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <MaskReveal className="group relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-hairline bg-ivory-warm">
              <Image
                src={methodology.image.src}
                alt={methodology.image.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover transition-transform duration-700 ease-editorial group-hover:scale-105"
              />
            </MaskReveal>
          </div>

          <Reveal className="lg:col-span-7">
            <h2
              id="services-method-heading"
              className="font-serif text-4xl font-light leading-[1.1] text-ink sm:text-5xl"
            >
              {methodology.headingLead}{" "}
              <span className="block text-stone">
                {methodology.headingMuted}
              </span>
            </h2>

            {/* Connected 4-node flow matching reference diagram */}
            <div className="relative mt-10 grid grid-cols-4 gap-2">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-[12%] right-[12%] top-7 h-px bg-hairline"
              />

              {methodology.steps.map((step, idx) => {
                const isSelected = idx === activeStep;
                return (
                  <button
                    key={step.number}
                    type="button"
                    onClick={() => setActiveStep(idx)}
                    className="relative z-10 flex flex-col items-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold"
                  >
                    <span
                      className={`flex h-14 w-14 items-center justify-center rounded-full border text-[9px] uppercase tracking-[0.14em] transition-all duration-300 ease-editorial sm:h-16 sm:w-16 sm:text-[10px] ${
                        isSelected
                          ? "border-ink bg-ink text-ivory shadow-[0_0_0_5px_rgba(23,20,18,0.08)]"
                          : "border-hairline bg-ivory-soft text-stone hover:border-ink/40 hover:text-ink"
                      }`}
                    >
                      {step.label}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Interactive Step List Synced to Above Nodes */}
            <div className="mt-8 space-y-3">
              {methodology.steps.map((step, idx) => {
                const isSelected = idx === activeStep;
                return (
                  <button
                    key={step.number}
                    type="button"
                    onClick={() => setActiveStep(idx)}
                    onMouseEnter={() => setActiveStep(idx)}
                    className={`w-full rounded-xl border px-6 py-5 text-left transition-all duration-300 ease-editorial ${
                      isSelected
                        ? "border-ink bg-ink text-ivory"
                        : "border-hairline bg-ivory-soft text-ink hover:border-ink/30"
                    }`}
                  >
                    <div className="flex items-start gap-5">
                      <span
                        className={`font-serif text-lg ${
                          isSelected ? "text-gold" : "text-stone"
                        }`}
                      >
                        {step.number}
                      </span>
                      <div className="flex-1">
                        <p className="font-serif text-xl font-normal">
                          {step.title}
                        </p>
                        <p
                          className={`mt-1 text-sm leading-relaxed ${
                            isSelected ? "text-ivory/85" : "text-stone"
                          }`}
                        >
                          {isSelected ? step.detail : step.summary}
                        </p>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="mt-8">
              <EditorialButton href={methodology.ctaHref} variant="secondary">
                {methodology.ctaLabel}
              </EditorialButton>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Collections: Signature, Heritage, Royale */}
      <section
        aria-labelledby="collections-heading"
        className="section-pad border-t border-hairline bg-ivory-soft"
      >
        <div className="container-editorial">
          <Reveal className="flex flex-col items-center text-center">
            <EyebrowLabel>{collections.eyebrow}</EyebrowLabel>

            <h2
              id="collections-heading"
              className="mt-7 font-serif text-4xl font-light text-ink sm:text-5xl lg:text-6xl"
            >
              {collections.headingLead}{" "}
              <span className="text-stone">{collections.headingMuted}</span>
            </h2>

            <p className="mt-4 max-w-2xl text-base text-stone sm:text-[17px]">
              {collections.subtitle}
            </p>
          </Reveal>

          <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-8">
            {collections.tiers.map((tier, idx) => {
              const isFeatured = idx === 1;
              return (
                <Reveal key={tier.name} delay={idx * 0.1}>
                  <article
                    className={`flex h-full flex-col justify-between rounded-2xl border p-8 sm:p-10 ${
                      isFeatured
                        ? "border-ink/25 bg-ivory"
                        : "border-hairline bg-ivory/75"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="font-serif text-3xl font-light text-stone/60">
                          {tier.number}
                        </span>
                        <span className="text-[10px] uppercase tracking-[0.26em] text-gold">
                          {tier.priceLabel}
                        </span>
                      </div>

                      <h3 className="mt-5 font-serif text-3xl font-light text-ink">
                        {tier.name}
                      </h3>
                      <p className="mt-1.5 text-sm text-stone">
                        {tier.tagline}
                      </p>

                      <div className="my-6 h-px w-full bg-hairline" />

                      <ul className="space-y-3 text-[15px] text-ink/80">
                        {tier.highlights.map((item) => (
                          <li key={item} className="flex items-start gap-3">
                            <span
                              aria-hidden="true"
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-8 border-t border-hairline pt-6">
                      <EditorialButton
                        href="/contact"
                        variant={isFeatured ? "primary" : "secondary"}
                        className="w-full justify-center"
                      >
                        Inquire About {tier.name}
                      </EditorialButton>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Commitment Dark Band */}
      <section
        aria-label="Our Commitment to Craft"
        className="section-pad border-t border-ivory/10 bg-ink text-ivory"
      >
        <div className="container-editorial grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            {commitmentAndProcess.commitments.map((item, idx) => (
              <Reveal
                key={item.title}
                delay={idx * 0.06}
                className={
                  idx === commitmentAndProcess.commitments.length - 1
                    ? "sm:col-span-2"
                    : ""
                }
              >
                <div className="h-full rounded-2xl border border-ivory/15 bg-ivory text-ink p-7">
                  <h3 className="font-serif text-2xl font-normal text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-stone">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className="flex flex-col items-center text-center lg:col-span-5">
            <h2 className="font-serif text-4xl font-light text-ivory sm:text-5xl">
              {commitmentAndProcess.monogramHeading}
              <span className="mt-1 block text-lg uppercase tracking-[0.26em] text-stone">
                {commitmentAndProcess.monogramSubheading}
              </span>
            </h2>

            <div className="mt-8 w-full max-w-md rounded-2xl border border-hairline bg-ivory p-9 text-ink">
              <p className="font-serif text-2xl font-light tracking-[0.28em] text-ink">
                SAANJH
              </p>
              <p className="mt-5 font-serif text-lg italic leading-relaxed text-ink/85">
                {commitmentAndProcess.monogramQuote}
              </p>
              <p className="mt-5 text-[10px] uppercase tracking-[0.28em] text-stone">
                — SAANJH STUDIO, NOIDA
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* How We Craft + Begin Your Wedding Story */}
      <section
        aria-labelledby="how-we-craft-heading"
        className="section-pad border-t border-hairline bg-ivory-soft"
      >
        <div className="container-editorial">
          <Reveal className="flex flex-col items-center text-center">
            <EyebrowLabel>{commitmentAndProcess.processEyebrow}</EyebrowLabel>

            <h2
              id="how-we-craft-heading"
              className="mt-7 font-serif text-4xl font-light text-ink sm:text-5xl"
            >
              {commitmentAndProcess.processHeading}
              <span className="mt-1 block text-stone">
                {commitmentAndProcess.processHeadingSub}
              </span>
            </h2>
          </Reveal>

          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8">
            {commitmentAndProcess.processCards.map((card, idx) => (
              <Reveal key={card.number} delay={idx * 0.08}>
                <article className="relative h-full rounded-2xl border border-hairline bg-ivory p-8 sm:p-10">
                  <span className="absolute right-6 top-6 inline-flex h-8 w-8 items-center justify-center rounded-full border border-hairline font-serif text-xs text-stone">
                    {card.number}
                  </span>

                  <h3 className="font-serif text-3xl font-light text-ink">
                    {card.title}
                  </h3>
                  <p className="mt-1 text-[10px] uppercase tracking-[0.26em] text-gold">
                    {card.subtitle}
                  </p>
                  <p className="mt-5 text-[15px] leading-relaxed text-stone">
                    {card.description}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>

          {/* Begin Your Wedding Story Dark Inset Panel */}
          <Reveal className="mt-12 rounded-2xl bg-ink p-8 text-ivory sm:p-12 lg:p-14">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <h3 className="font-serif text-4xl font-light text-ivory sm:text-5xl">
                  {commitmentAndProcess.reflectionTitle}
                  <span className="mt-1 block text-2xl uppercase tracking-[0.2em] text-stone sm:text-3xl">
                    {commitmentAndProcess.reflectionSubtitle}
                  </span>
                </h3>
                <p className="mt-4 text-base text-ivory/75">
                  {commitmentAndProcess.reflectionLead}
                </p>
              </div>

              <div className="space-y-4 lg:col-span-7">
                {commitmentAndProcess.reflectionQuestions.map((q) => (
                  <div
                    key={q.question}
                    className="rounded-xl border border-ivory/15 bg-ivory/[0.05] p-6"
                  >
                    <p className="font-serif text-xl font-normal text-ivory">
                      {q.question}
                    </p>
                    <p className="mt-1.5 text-sm text-ivory/65">{q.hint}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Investment / Tailoring Split */}
      <section
        aria-labelledby="investment-split-heading"
        className="border-t border-hairline bg-ink text-ivory"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2">
          <div className="relative min-h-[380px] overflow-hidden lg:min-h-[540px]">
            <Image
              src={investmentSplit.image.src}
              alt={investmentSplit.image.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>

          <Reveal className="flex flex-col justify-center px-6 py-16 sm:px-14 lg:px-20 lg:py-24">
            <h2
              id="investment-split-heading"
              className="font-serif text-4xl font-light text-ivory sm:text-5xl"
            >
              {investmentSplit.heading}
            </h2>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-ivory/80 sm:text-[17px]">
              {investmentSplit.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>

            <div className="mt-9">
              <EditorialButton href={investmentSplit.ctaHref} variant="light">
                {investmentSplit.ctaLabel}
              </EditorialButton>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
