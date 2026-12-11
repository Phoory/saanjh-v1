"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { homeContent } from "@content/home";
import {
  EditorialButton,
  EyebrowLabel,
  Reveal,
} from "@/components/ui/SectionPrimitives";

function ParallaxBannerCard({
  banner,
}: {
  banner: (typeof homeContent.dualBanners)[number];
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 768px)");
    const update = () => setIsDesktop(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"],
  });

  const parallaxEnabled = isDesktop && !prefersReduced;
  const y = useTransform(scrollYProgress, [0, 1], ["-5%", "5%"]);

  return (
    <div
      ref={cardRef}
      className="group relative min-h-[440px] overflow-hidden rounded-2xl border border-hairline bg-ivory-warm sm:min-h-[540px] lg:min-h-[600px]"
    >
      <motion.div
        style={parallaxEnabled ? { y } : undefined}
        className="absolute -inset-y-8 inset-x-0"
      >
        <Image
          src={banner.image.src}
          alt={banner.image.alt}
          fill
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover transition-transform duration-700 ease-editorial group-hover:scale-105"
        />
      </motion.div>

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-ink/65 via-ink/15 to-transparent"
      />

      <div className="relative z-10 flex h-full min-h-[440px] flex-col justify-end p-8 text-ivory sm:min-h-[540px] sm:p-10 lg:min-h-[600px] lg:p-12">
        <div>
          <EyebrowLabel tone="dark">{banner.eyebrow}</EyebrowLabel>

          <h2 className="mt-5 font-serif text-4xl font-light leading-tight text-ivory sm:text-5xl">
            {banner.title}
          </h2>

          <p className="mt-3 max-w-md text-base font-light text-ivory/80">
            {banner.subtitle}
          </p>

          <div className="mt-7">
            <EditorialButton href={banner.href} variant="light">
              {banner.ctaLabel}
            </EditorialButton>
          </div>
        </div>
      </div>
    </div>
  );
}

export function DualBannersSection() {
  return (
    <section
      aria-label="Explore Services and Portfolio"
      className="section-pad border-t border-hairline bg-ivory"
    >
      <Reveal className="container-editorial">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
          {homeContent.dualBanners.map((banner) => (
            <ParallaxBannerCard key={banner.href} banner={banner} />
          ))}
        </div>
      </Reveal>
    </section>
  );
}
