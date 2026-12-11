"use client";

import Image from "next/image";
import { Star } from "lucide-react";
import type { TestimonialItem } from "@content/home";
import { MaskReveal, Reveal } from "@/components/ui/SectionPrimitives";

interface FeaturedTestimonialProps {
  item: TestimonialItem | null;
}

export function FeaturedTestimonialSection({ item }: FeaturedTestimonialProps) {
  if (!item) return null;

  return (
    <section
      aria-label="Couple Testimonial"
      className="section-pad border-t border-hairline bg-ivory"
    >
      <div className="container-editorial grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
        {item.image && (
          <div className="lg:col-span-5">
            <MaskReveal className="relative aspect-[3/4] w-full overflow-hidden border border-hairline bg-ink">
              <Image
                src={item.image.src}
                alt={item.image.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </MaskReveal>
          </div>
        )}

        <Reveal className={item.image ? "lg:col-span-7" : "lg:col-span-10 lg:col-start-2"}>
          <span
            aria-hidden="true"
            className="block font-serif text-6xl leading-none text-stone/35"
          >
            “
          </span>

          <blockquote className="mt-2 font-serif text-2xl font-light leading-relaxed text-ink sm:text-3xl">
            {item.quote}
          </blockquote>

          <div className="mt-8 border-t border-hairline pt-6">
            <p className="font-serif text-2xl font-light italic text-ink">
              {item.couple}
            </p>
            <p className="mt-1 text-[11px] uppercase tracking-[0.26em] text-stone">
              {item.venue}
            </p>

            {item.rating && item.rating > 0 && (
              <div
                aria-label={`${item.rating} out of 5 stars`}
                className="mt-3 flex items-center gap-1 text-gold"
              >
                {Array.from({ length: item.rating }).map((_, idx) => (
                  <Star key={idx} className="h-4 w-4 fill-current" />
                ))}
              </div>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function ClosingTestimonialBand({ item }: FeaturedTestimonialProps) {
  if (!item) return null;

  return (
    <section
      aria-label="Client Reflections"
      className="border-t border-hairline bg-ink py-20 text-ivory md:py-28"
    >
      <Reveal className="container-editorial flex flex-col items-center text-center">
        <blockquote className="max-w-3xl font-serif text-xl font-light leading-relaxed text-ivory/90 sm:text-2xl">
          “{item.quote}”
        </blockquote>
        <p className="mt-6 text-[11px] uppercase tracking-[0.28em] text-gold">
          {item.couple} · {item.venue}
        </p>
      </Reveal>
    </section>
  );
}
