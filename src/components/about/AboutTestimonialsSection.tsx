"use client";

import Image from "next/image";
import { Star } from "lucide-react";
import { aboutContent } from "@content/about";
import { MaskReveal, Reveal } from "@/components/ui/SectionPrimitives";

export function AboutClientLoveSection() {
  const { clientLove } = aboutContent;
  if (!clientLove) return null;

  return (
    <section
      aria-label="Client Love"
      className="section-pad border-t border-hairline bg-ivory"
    >
      <div className="container-editorial grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
        {clientLove.image && (
          <div className="lg:col-span-5">
            <MaskReveal className="relative aspect-[4/5] w-full overflow-hidden border border-hairline bg-ink">
              <Image
                src={clientLove.image.src}
                alt={clientLove.image.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </MaskReveal>
          </div>
        )}

        <Reveal
          className={
            clientLove.image ? "lg:col-span-7" : "lg:col-span-10 lg:col-start-2"
          }
        >
          <p className="text-[11px] uppercase tracking-[0.28em] text-stone">
            Client Love
          </p>
          <h2 className="mt-4 font-serif text-4xl font-light text-ink sm:text-5xl">
            Our Favorite Compliment
          </h2>
          <blockquote className="mt-6 font-serif text-2xl font-light italic leading-relaxed text-ink">
            “{clientLove.quote}”
          </blockquote>
          <div className="mt-6 border-t border-hairline pt-5">
            <p className="font-serif text-2xl font-light text-ink">
              {clientLove.couple}
            </p>
            <p className="mt-1 text-[11px] uppercase tracking-[0.24em] text-stone">
              {clientLove.venue}
            </p>
            {clientLove.rating && clientLove.rating > 0 && (
              <div className="mt-3 flex items-center gap-1 text-gold">
                {Array.from({ length: clientLove.rating }).map((_, idx) => (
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

export function AboutTestimonialsGridSection() {
  const { testimonials } = aboutContent;
  if (testimonials.length === 0) return null;

  return (
    <section
      aria-label="Couple Testimonials"
      className="section-pad border-t border-hairline bg-ivory"
    >
      <div className="container-editorial grid grid-cols-1 gap-8 md:grid-cols-3">
        {testimonials.map((item) => (
          <Reveal key={item.couple}>
            <article className="flex h-full flex-col justify-between border border-hairline bg-ivory-soft p-8">
              <blockquote className="font-serif text-xl font-light leading-relaxed text-ink">
                “{item.quote}”
              </blockquote>
              <div className="mt-6 border-t border-hairline pt-4">
                <p className="font-serif text-xl italic text-ink">
                  {item.couple}
                </p>
                <p className="mt-1 text-[10px] uppercase tracking-[0.24em] text-stone">
                  {item.venue}
                </p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
