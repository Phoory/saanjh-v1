"use client";

import { aboutContent } from "@content/about";
import { Reveal } from "@/components/ui/SectionPrimitives";

export function AboutPressAwardsSection() {
  const { pressAndAwards } = aboutContent;
  const hasPress = pressAndAwards.publications.length > 0;
  const hasStats = pressAndAwards.stats.length > 0;
  const hasAwards = pressAndAwards.awards.length > 0;

  if (!hasPress && !hasStats && !hasAwards) {
    return null;
  }

  return (
    <section
      aria-label="Press and Recognition"
      className="border-t border-ivory/10"
    >
      {(hasPress || hasStats) && (
        <div className="section-pad bg-ink text-ivory">
          <div className="container-editorial">
            <Reveal className="flex flex-col items-center text-center">
              <div className="flex items-center gap-4">
                <span aria-hidden="true" className="h-px w-8 bg-gold/60" />
                <span className="text-[11px] uppercase tracking-[0.28em] text-stone">
                  {pressAndAwards.eyebrow}
                </span>
                <span aria-hidden="true" className="h-px w-8 bg-gold/60" />
              </div>

              <h2 className="mt-5 font-serif text-4xl font-light text-ivory sm:text-5xl">
                {pressAndAwards.heading}
              </h2>
            </Reveal>

            {hasPress && (
              <div className="mt-12 flex flex-wrap items-center justify-center gap-10 border border-ivory/15 bg-ivory/5 px-8 py-6">
                {pressAndAwards.publications.map((pub) => (
                  <span
                    key={pub}
                    className="font-serif text-xl uppercase tracking-[0.22em] text-ivory/85"
                  >
                    {pub}
                  </span>
                ))}
              </div>
            )}

            {hasStats && (
              <div className="mt-12 grid grid-cols-2 border border-ivory/15 lg:grid-cols-4">
                {pressAndAwards.stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="border-b border-r border-ivory/15 p-8 text-center last:border-r-0 lg:border-b-0"
                  >
                    <p className="font-serif text-4xl font-light text-ivory">
                      {stat.value}
                    </p>
                    <p className="mt-2 text-[10px] uppercase tracking-[0.24em] text-stone">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {hasAwards && (
        <div className="bg-ivory-soft">
          <div className="grid grid-cols-1 md:grid-cols-3">
            <div className="flex items-center justify-center border-b border-hairline bg-ink p-12 text-center text-ivory md:border-r">
              <h3 className="font-serif text-3xl font-light sm:text-4xl">
                {pressAndAwards.awardsHeading}
              </h3>
            </div>

            {pressAndAwards.awards.map((award, idx) => (
              <div
                key={`${award.organization}-${award.year}-${idx}`}
                className={`flex flex-col items-center justify-center border-b border-hairline p-12 text-center md:border-r ${
                  idx % 2 === 1 ? "bg-ink text-ivory" : "bg-ivory text-ink"
                }`}
              >
                <p className="font-serif text-2xl font-light tracking-wide">
                  {award.organization}
                </p>
                <p className="mt-2 text-xs uppercase tracking-[0.24em] text-gold">
                  {award.year} · {award.tier}
                </p>
                <p className="mt-4 max-w-xs text-sm opacity-80">
                  {award.category}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
