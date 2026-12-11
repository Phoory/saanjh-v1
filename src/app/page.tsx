import { homeContent } from "@content/home";
import { HeroSection } from "@/components/home/HeroSection";
import { CuratedMomentsSection } from "@/components/home/CuratedMomentsSection";
import { PhilosophySection } from "@/components/home/PhilosophySection";
import { ApproachSection } from "@/components/home/ApproachSection";
import { StoryCarouselSection } from "@/components/home/StoryCarouselSection";
import {
  ClosingTestimonialBand,
  FeaturedTestimonialSection,
} from "@/components/home/TestimonialsSection";
import { DualBannersSection } from "@/components/home/DualBannersSection";
import { FaqSection } from "@/components/home/FaqSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <CuratedMomentsSection />
      <PhilosophySection />
      <ApproachSection />
      <StoryCarouselSection />
      <FeaturedTestimonialSection item={homeContent.testimonials.featured} />
      <DualBannersSection />
      <ClosingTestimonialBand item={homeContent.testimonials.closingQuote} />
      <FaqSection />
    </>
  );
}
