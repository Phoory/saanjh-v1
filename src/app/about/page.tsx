import type { Metadata } from "next";
import { AboutHeroSection } from "@/components/about/AboutHeroSection";
import { AboutPhilosophySection } from "@/components/about/AboutPhilosophySection";
import { AboutCoverageSection } from "@/components/about/AboutCoverageSection";
import { AboutTeamSection } from "@/components/about/AboutTeamSection";
import { AboutPressAwardsSection } from "@/components/about/AboutPressAwardsSection";
import { AboutWhatMattersSection } from "@/components/about/AboutWhatMattersSection";
import {
  AboutClientLoveSection,
  AboutTestimonialsGridSection,
} from "@/components/about/AboutTestimonialsSection";

export const metadata: Metadata = {
  title: "About | SAANJH — Wedding Photography & Film",
  description:
    "Discover SAANJH's quiet, unhurried approach to wedding photography and cinema in Noida and across destinations.",
};

export default function AboutPage() {
  return (
    <>
      <AboutHeroSection />
      <AboutPhilosophySection />
      <AboutCoverageSection />
      <AboutClientLoveSection />
      <AboutTeamSection />
      <AboutPressAwardsSection />
      <AboutWhatMattersSection />
      <AboutTestimonialsGridSection />
    </>
  );
}
