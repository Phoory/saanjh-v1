"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { servicesContent } from "@content/services";
import { EDITORIAL_EASE, heroLineVariants } from "@/lib/motion";
import { Reveal } from "@/components/ui/SectionPrimitives";

export function ServicesHeroAndWatermark() {
  const prefersReduced = useReducedMotion();
  const { hero, watermarkBand } = servicesContent;

  return (
    <>
      <section
        aria-label="SAANJH Services Hero"
        className="relative flex min-h-[82vh] w-full flex-col justify-between overflow-hidden bg-ink pt-20 text-ivory sm:min-h-[86vh]"
      >
        <motion.div
          initial={prefersReduced ? { scale: 1 } : { scale: 1.07 }}
          animate={{ scale: 1 }}
          transition={{ duration: 6, ease: EDITORIAL_EASE }}
          className="absolute inset-0"
        >
          <Image
            src={hero.image.src}
            alt={hero.image.alt}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </motion.div>

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-ink/35 via-ink/25 to-ink/50"
        />

        <div className="container-editorial relative z-10 flex flex-1 flex-col justify-between py-12 sm:py-16">
          <div>
            <p className="text-[11px] uppercase tracking-[0.3em] text-ivory/85">
              {hero.eyebrow}
            </p>
          </div>

          <div className="my-auto py-12 text-center">
            <h1 className="font-serif text-5xl font-light leading-[1.06] tracking-tight text-ivory drop-shadow-sm sm:text-6xl lg:text-[78px]">
              <span className="block overflow-hidden">
                <motion.span
                  custom={0}
                  initial={prefersReduced ? false : "hidden"}
                  animate="visible"
                  variants={heroLineVariants}
                  className="block"
                >
                  {hero.title}
                </motion.span>
              </span>
            </h1>
          </div>

          {/* Scroll prompt matching Section 5A & reference hero */}
          <div className="flex flex-col items-center gap-3">
            <span className="text-[10px] uppercase tracking-[0.34em] text-ivory/80">
              {hero.scrollLabel}
            </span>
            <motion.span
              aria-hidden="true"
              animate={
                prefersReduced
                  ? undefined
                  : { scaleY: [0.45, 1, 0.45], opacity: [0.45, 1, 0.45] }
              }
              transition={
                prefersReduced
                  ? undefined
                  : { duration: 2.2, repeat: Infinity, ease: "easeInOut" }
              }
              className="block h-10 w-px origin-top bg-ivory/75"
            />
          </div>
        </div>
      </section>

      {/* Watermark Statement Band */}
      <section
        aria-label="Service Philosophy Intro"
        className="relative overflow-hidden border-t border-hairline bg-ivory-soft py-24 sm:py-32"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden select-none"
        >
          <span className="whitespace-nowrap font-serif text-[13vw] font-light uppercase tracking-[0.08em] text-ink/[0.04]">
            {watermarkBand.watermark}
          </span>
        </div>

        <Reveal className="container-editorial relative z-10 text-center">
          <p className="text-[11px] uppercase tracking-[0.3em] text-stone">
            {watermarkBand.eyebrow}
          </p>
          <h2 className="mt-4 font-serif text-4xl font-light text-ink sm:text-5xl lg:text-[54px]">
            {watermarkBand.heading}
          </h2>
        </Reveal>
      </section>
    </>
  );
}
