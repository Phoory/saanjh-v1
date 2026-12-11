import type { Metadata } from "next";
import { servicesContent } from "@content/services";
import { ServicesHeroAndWatermark } from "@/components/services/ServicesHeroAndWatermark";
import { ServicesArchitectureHub } from "@/components/services/ServicesArchitectureHub";
import { ServicesCatalogueSection } from "@/components/services/ServicesCatalogueSection";
import { ServicesFourPillarsSection } from "@/components/services/ServicesFourPillarsSection";
import { ServicesMethodologySection } from "@/components/services/ServicesMethodologySection";
import { FaqSection } from "@/components/home/FaqSection";

export const metadata: Metadata = {
  title: "Services | SAANJH — Wedding Photography & Film",
  description:
    "Explore SAANJH wedding photography, cinema, couple shoots, event setups, functions covered, and bespoke collections in Noida and destinations.",
};

export default function ServicesPage() {
  return (
    <>
      <ServicesHeroAndWatermark />
      <ServicesArchitectureHub />
      <ServicesCatalogueSection />
      <ServicesFourPillarsSection />
      <ServicesMethodologySection />
      <FaqSection
        items={servicesContent.servicesFaq}
        headingLines={["Frequently", "Asked Questions"]}
        subheading="Answers on our coverage style, timelines, and bespoke collections."
      />
    </>
  );
}
