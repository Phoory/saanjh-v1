"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Minus, Plus } from "lucide-react";
import { faqContent, type FaqItem } from "@content/faq";
import { EDITORIAL_EASE } from "@/lib/motion";
import { Reveal } from "@/components/ui/SectionPrimitives";

interface FaqSectionProps {
  items?: readonly FaqItem[];
  headingLines?: readonly string[];
  subheading?: string;
}

export function FaqSection({
  items = faqContent.items,
  headingLines = faqContent.headingLines,
  subheading = faqContent.subheading,
}: FaqSectionProps) {
  const prefersReduced = useReducedMotion();
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      aria-labelledby="faq-heading"
      className="section-pad border-t border-hairline bg-ivory-warm"
    >
      <div className="container-editorial grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <h2
              id="faq-heading"
              className="font-serif text-4xl font-light leading-[1.08] text-ink sm:text-5xl"
            >
              {headingLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </h2>
            {subheading && (
              <p className="mt-4 text-base text-stone sm:text-[17px]">
                {subheading}
              </p>
            )}
          </div>
        </Reveal>

        <div className="border-t border-ink/20 lg:col-span-8">
          {items.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            const buttonId = `faq-button-${item.id}`;

            return (
              <div key={item.id} className="border-b border-ink/20">
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleItem(item.id)}
                  className="group flex w-full items-center justify-between gap-6 py-7 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                >
                  <span className="font-serif text-2xl font-light leading-snug text-ink transition-colors duration-300 ease-editorial group-hover:text-stone sm:text-[25px]">
                    {item.question}
                  </span>

                  <span
                    aria-hidden="true"
                    className="inline-flex h-8 w-8 shrink-0 items-center justify-center text-ink transition-transform duration-[400ms] ease-editorial"
                  >
                    {isOpen ? (
                      <Minus className="h-5 w-5" strokeWidth={1.25} />
                    ) : (
                      <Plus className="h-5 w-5" strokeWidth={1.25} />
                    )}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      initial={
                        prefersReduced
                          ? { opacity: 1, height: "auto" }
                          : { opacity: 0, height: 0 }
                      }
                      animate={{ opacity: 1, height: "auto" }}
                      exit={
                        prefersReduced
                          ? { opacity: 0 }
                          : { opacity: 0, height: 0 }
                      }
                      transition={{ duration: 0.4, ease: EDITORIAL_EASE }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-3xl pb-8 pr-8 text-base leading-relaxed text-ink/80 sm:text-[17px]">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
