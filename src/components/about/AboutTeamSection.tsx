"use client";

import Image from "next/image";
import { aboutContent } from "@content/about";
import {
  EditorialButton,
  MaskReveal,
  Reveal,
} from "@/components/ui/SectionPrimitives";

export function AboutTeamSection() {
  const { team } = aboutContent;
  const hasMembers = team.members.length > 0;

  return (
    <section
      aria-label="SAANJH Team and Consultation"
      className={`section-pad border-t ${
        hasMembers
          ? "border-ivory/10 bg-ink text-ivory"
          : "border-hairline bg-ivory-warm text-ink"
      }`}
    >
      <div className="container-editorial">
        {hasMembers && (
          <>
            <Reveal className="flex flex-col items-center text-center">
              <div className="flex items-center gap-4">
                <span aria-hidden="true" className="h-px w-8 bg-gold/60" />
                <span className="text-[11px] uppercase tracking-[0.28em] text-stone">
                  {team.eyebrow}
                </span>
                <span aria-hidden="true" className="h-px w-8 bg-gold/60" />
              </div>

              <h2 className="mt-5 font-serif text-4xl font-light text-ivory sm:text-5xl lg:text-6xl">
                {team.headingLead}{" "}
                <span className="text-stone">{team.headingMuted}</span>
              </h2>

              <p className="mt-4 max-w-xl text-base text-ivory/70">
                {team.subheading}
              </p>
            </Reveal>

            <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2">
              {team.members.map((member) => (
                <article
                  key={member.name}
                  className="border border-ivory/15 bg-ivory/[0.03]"
                >
                  <MaskReveal className="group relative aspect-[4/5] w-full overflow-hidden border-b border-ivory/15">
                    <Image
                      src={member.image.src}
                      alt={member.image.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover transition-transform duration-700 ease-editorial group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-transparent"
                    />
                    <div className="absolute inset-x-0 bottom-0 p-7">
                      <h3 className="font-serif text-3xl font-light uppercase tracking-wide text-ivory">
                        {member.name}
                      </h3>
                      <p className="mt-1 text-[11px] uppercase tracking-[0.26em] text-gold">
                        {member.role}
                      </p>
                    </div>
                  </MaskReveal>

                  <div className="p-7 sm:p-9">
                    {member.quote && (
                      <p className="mb-4 font-serif text-lg italic text-ivory/85">
                        “{member.quote}”
                      </p>
                    )}

                    <p className="text-[15px] leading-relaxed text-ivory/75">
                      {member.bio}
                    </p>

                    {member.skills.length > 0 && (
                      <div className="mt-7 border-t border-ivory/15 pt-6">
                        <p className="text-[10px] uppercase tracking-[0.26em] text-stone">
                          Expertise
                        </p>
                        <div className="mt-3 flex flex-wrap gap-2">
                          {member.skills.map((skill) => (
                            <span
                              key={skill}
                              className="border border-ivory/20 px-3 py-1.5 text-[10px] uppercase tracking-[0.2em] text-ivory/80"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </>
        )}

        <Reveal
          className={`flex flex-col items-center text-center ${
            hasMembers ? "mt-16 border-t border-ivory/15 pt-16" : ""
          }`}
        >
          <p
            className={`font-serif text-3xl font-light sm:text-4xl ${
              hasMembers ? "text-ivory" : "text-ink"
            }`}
          >
            {team.ctaHeading}
          </p>
          <div className="mt-8">
            <EditorialButton
              href={team.ctaHref}
              variant={hasMembers ? "light" : "primary"}
            >
              {team.ctaLabel}
            </EditorialButton>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
