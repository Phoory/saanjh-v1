"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Camera,
  Clock,
  Compass,
  Heart,
  Layers,
  MapPin,
  Sparkles,
  Star,
  Users,
  Wine,
} from "lucide-react";
import { servicesContent } from "@content/services";
import { EDITORIAL_EASE } from "@/lib/motion";
import { EyebrowLabel, Reveal } from "@/components/ui/SectionPrimitives";

const PILLAR_ICONS = {
  compass: Compass,
  clock: Clock,
  users: Users,
  camera: Camera,
};

const EVENT_ICONS = {
  heart: Heart,
  sparkles: Sparkles,
  glass: Wine,
};

const INSIGHT_ICONS = {
  clock: Clock,
  layers: Layers,
  star: Star,
};

export function ServicesArchitectureHub() {
  const prefersReduced = useReducedMotion();
  const { architectureHub } = servicesContent;
  const [activeRegion, setActiveRegion] = useState(0);
  const [activeQuote, setActiveQuote] = useState(0);

  const selectedRegion = architectureHub.locationsCard.regions[activeRegion];
  const currentQuote = architectureHub.insightQuotes[activeQuote];

  return (
    <section
      aria-labelledby="services-approach-heading"
      className="section-pad relative overflow-hidden border-t border-ivory/10 bg-ink text-ivory"
      style={{
        backgroundImage:
          "linear-gradient(to right, rgba(247,244,239,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(247,244,239,0.04) 1px, transparent 1px)",
        backgroundSize: "52px 52px",
      }}
    >
      <div className="container-editorial relative z-10">
        {/* Heading */}
        <Reveal className="flex flex-col items-center text-center">
          <div className="flex items-center gap-4">
            <span aria-hidden="true" className="h-px w-8 bg-ivory/30" />
            <span className="text-[11px] uppercase tracking-[0.28em] text-ivory/70">
              {architectureHub.eyebrow}
            </span>
            <span aria-hidden="true" className="h-px w-8 bg-ivory/30" />
          </div>

          <h2
            id="services-approach-heading"
            className="mt-6 font-serif text-4xl font-light leading-[1.08] text-ivory sm:text-5xl lg:text-6xl"
          >
            {architectureHub.headingLead}
            <span className="block text-stone">
              {architectureHub.headingMuted}
            </span>
          </h2>

          <p className="mt-5 max-w-xl text-base font-light text-ivory/70">
            {architectureHub.subtitle}
          </p>
        </Reveal>

        {/* 4-Pillar Hub with Central Circular Seal */}
        <Reveal className="relative mt-16">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center lg:gap-8">
            <div className="space-y-6 lg:col-span-5">
              {architectureHub.pillars.slice(0, 2).map((pillar) => {
                const Icon = PILLAR_ICONS[pillar.icon];
                return (
                  <div
                    key={pillar.id}
                    className="flex items-start gap-4 rounded-2xl border border-ivory/15 bg-ivory/[0.04] p-7 transition-colors duration-300 ease-editorial hover:border-gold/50 hover:bg-ivory/[0.07]"
                  >
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-ivory/20 bg-ivory/10 text-ivory">
                      <Icon className="h-4 w-4" strokeWidth={1.5} />
                    </span>
                    <div>
                      <h3 className="font-serif text-xl font-normal text-ivory">
                        {pillar.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-ivory/65">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Central Seal */}
            <div className="flex justify-center py-4 lg:col-span-2">
              <div className="relative flex h-36 w-36 items-center justify-center rounded-full border border-ivory/25 bg-ivory text-center text-ink shadow-[0_0_50px_rgba(247,244,239,0.18)]">
                <div className="px-3">
                  <p className="text-[9px] uppercase tracking-[0.24em] text-stone">
                    {architectureHub.sealLines[0]}
                  </p>
                  <p className="mt-1 font-serif text-lg font-medium tracking-wider text-ink">
                    {architectureHub.sealLines[1]}
                  </p>
                  <p className="mt-1 text-[9px] uppercase tracking-[0.2em] text-gold">
                    {architectureHub.sealLines[2]}
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-6 lg:col-span-5">
              {architectureHub.pillars.slice(2, 4).map((pillar) => {
                const Icon = PILLAR_ICONS[pillar.icon];
                return (
                  <div
                    key={pillar.id}
                    className="flex items-start gap-4 rounded-2xl border border-ivory/15 bg-ivory/[0.04] p-7 transition-colors duration-300 ease-editorial hover:border-gold/50 hover:bg-ivory/[0.07]"
                  >
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-ivory/20 bg-ivory/10 text-ivory">
                      <Icon className="h-4 w-4" strokeWidth={1.5} />
                    </span>
                    <div>
                      <h3 className="font-serif text-xl font-normal text-ivory">
                        {pillar.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-ivory/65">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Event Types We Specialize In */}
        <Reveal className="mt-14 rounded-2xl border border-ivory/15 bg-ivory/[0.04] p-8 sm:p-12">
          <p className="text-center text-[11px] uppercase tracking-[0.28em] text-ivory/75">
            {architectureHub.eventTypes.heading}
          </p>

          <div className="relative mt-10 grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-6">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-[16%] right-[16%] top-12 hidden h-px bg-ivory/20 md:block"
            />

            {architectureHub.eventTypes.items.map((item, idx) => {
              const Icon = EVENT_ICONS[item.icon];
              return (
                <div
                  key={item.id}
                  className="relative flex flex-col items-center text-center"
                >
                  <div className="relative z-10 flex h-24 w-24 items-center justify-center rounded-full border border-ivory/30 bg-ivory text-ink transition-transform duration-500 ease-editorial hover:scale-105">
                    <Icon className="h-7 w-7" strokeWidth={1.35} />
                  </div>

                  {idx < architectureHub.eventTypes.items.length - 1 && (
                    <ArrowRight
                      aria-hidden="true"
                      className="absolute -right-2 top-10 hidden h-4 w-4 text-ivory/50 md:block"
                    />
                  )}

                  <h3 className="mt-5 font-serif text-2xl font-light text-ivory">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 max-w-xs text-sm text-ivory/65">
                    {item.subtitle}
                  </p>
                </div>
              );
            })}
          </div>
        </Reveal>

        {/* Scale & Locations */}
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-2">
          <Reveal className="rounded-2xl border border-ivory/15 bg-ivory/[0.04] p-8 sm:p-10">
            <EyebrowLabel tone="dark">
              {architectureHub.scaleCard.eyebrow}
            </EyebrowLabel>

            <div className="mt-8 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
              <div>
                <p className="font-serif text-4xl font-light text-ivory">
                  {architectureHub.scaleCard.leftLabel}
                </p>
                <p className="text-[11px] uppercase tracking-[0.24em] text-gold">
                  {architectureHub.scaleCard.leftSub}
                </p>
                <p className="mt-2 max-w-[200px] text-xs leading-relaxed text-ivory/60">
                  {architectureHub.scaleCard.leftNote}
                </p>
              </div>

              <span className="font-serif text-lg italic text-ivory/50">
                to
              </span>

              <div>
                <p className="font-serif text-4xl font-light text-ivory">
                  {architectureHub.scaleCard.rightLabel}
                </p>
                <p className="text-[11px] uppercase tracking-[0.24em] text-gold">
                  {architectureHub.scaleCard.rightSub}
                </p>
                <p className="mt-2 max-w-[200px] text-xs leading-relaxed text-ivory/60">
                  {architectureHub.scaleCard.rightNote}
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal
            delay={0.1}
            className="rounded-2xl border border-ivory/15 bg-ivory/[0.04] p-8 sm:p-10"
          >
            <EyebrowLabel tone="dark">
              {architectureHub.locationsCard.eyebrow}
            </EyebrowLabel>

            <div className="mt-7 grid grid-cols-1 items-center gap-6 sm:grid-cols-12">
              <div className="sm:col-span-6">
                <p className="font-serif text-xl font-light leading-relaxed text-ivory/85">
                  {architectureHub.locationsCard.lead}{" "}
                  <span className="text-ivory">
                    {architectureHub.locationsCard.highlightOne}
                  </span>{" "}
                  {architectureHub.locationsCard.middle}{" "}
                  <span className="text-ivory">
                    {architectureHub.locationsCard.highlightTwo}
                  </span>{" "}
                  {architectureHub.locationsCard.tail}
                </p>
                <p className="mt-3 text-xs uppercase tracking-[0.2em] text-gold">
                  {selectedRegion.detail}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:col-span-6">
                {architectureHub.locationsCard.regions.map((region, idx) => {
                  const isActive = idx === activeRegion;
                  return (
                    <button
                      key={region.id}
                      type="button"
                      onClick={() => setActiveRegion(idx)}
                      className={`flex flex-col items-center justify-center rounded-xl border px-4 py-6 text-center transition-all duration-300 ease-editorial ${
                        isActive
                          ? "border-ivory bg-ivory text-ink"
                          : "border-ivory/20 bg-ivory/5 text-ivory hover:border-ivory/50"
                      }`}
                    >
                      <MapPin className="h-4 w-4" strokeWidth={1.5} />
                      <span className="mt-2.5 text-[11px] uppercase tracking-[0.22em]">
                        {region.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </Reveal>
        </div>

        {/* Interactive 3-Tab Quote Switcher */}
        <Reveal className="relative mt-8 rounded-2xl border border-ivory/15 bg-ivory/[0.05] px-8 py-12 text-center sm:px-14 sm:py-14">
          <span
            aria-hidden="true"
            className="absolute left-8 top-6 font-serif text-6xl leading-none text-ivory/15"
          >
            “
          </span>

          <div
            role="tablist"
            aria-label="SAANJH methodology highlights"
            className="flex items-center justify-center gap-4"
          >
            {architectureHub.insightQuotes.map((item, idx) => {
              const Icon = INSIGHT_ICONS[item.icon];
              const isSelected = idx === activeQuote;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-label={`Highlight ${idx + 1}`}
                  onClick={() => setActiveQuote(idx)}
                  className={`inline-flex h-11 w-11 items-center justify-center rounded-full border transition-all duration-300 ease-editorial ${
                    isSelected
                      ? "border-ivory bg-ivory text-ink"
                      : "border-ivory/25 bg-transparent text-ivory/75 hover:border-ivory/60"
                  }`}
                >
                  <Icon className="h-4 w-4" strokeWidth={1.5} />
                </button>
              );
            })}
          </div>

          <div className="mx-auto mt-8 min-h-[116px] max-w-2xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentQuote.id}
                initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -12 }}
                transition={{ duration: 0.4, ease: EDITORIAL_EASE }}
              >
                <p className="font-serif text-2xl font-light leading-snug text-ivory sm:text-3xl">
                  {currentQuote.quote}
                </p>
                <p className="mt-4 text-sm text-ivory/65 sm:text-base">
                  {currentQuote.subtext}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-6 flex items-center justify-center gap-2">
            {architectureHub.insightQuotes.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                aria-label={`View quote ${idx + 1}`}
                onClick={() => setActiveQuote(idx)}
                className={`h-1.5 rounded-full transition-all duration-300 ease-editorial ${
                  idx === activeQuote ? "w-5 bg-ivory" : "w-1.5 bg-ivory/35"
                }`}
              />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
