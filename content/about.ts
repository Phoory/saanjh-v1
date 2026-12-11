import type { MediaAsset, StatItem, TestimonialItem } from "@content/home";

export interface TeamMember {
  name: string;
  role: string;
  quote?: string;
  bio: string;
  skills: string[];
  image: MediaAsset;
}

export interface AwardItem {
  organization: string;
  year: string;
  tier: string;
  category: string;
}

export const aboutContent = {
  hero: {
    eyebrow: "Our Story",
    headline: "Stories Remembered Forever",
    supportingLine:
      "Quietly observed wedding photography and cinema—crafted with restraint, warmth, and an eye for what endures.",
    // Stats intentionally empty per Section 1 ("Hide all stats and counters").
    stats: [] as StatItem[],
    slides: [
      {
        src: "/images/hero-light-colonnade.jpg",
        alt: "Bride smiling beneath sunlit sandstone palace colonnades",
        label: "[ABOUT HERO 01 — SUNLIT COLONNADE]",
      },
      {
        src: "/images/hero-2.jpg",
        alt: "Bride and groom walking quietly across a sunlit stone terrace at golden hour",
        label: "[ABOUT HERO 02 — GOLDEN HOUR WALK]",
      },
      {
        src: "/images/story-banner-light.jpg",
        alt: "Couple framed beneath sunlit carved sandstone arches",
        label: "[ABOUT HERO 03 — COURTYARD ARCHES]",
      },
    ] satisfies MediaAsset[],
  },

  philosophy: {
    eyebrow: "Our Philosophy",
    headingLead: "A quiet pursuit of",
    headingAccent: "truth,",
    headingTail: "shaped by presence and intent",
    pillars: [
      {
        number: "01",
        title: "Personal Planning",
        leadHighlight: "Thoughtful preparation",
        bodyBeforeHighlight: "We begin with ",
        bodyAfterHighlight:
          "—learning your family traditions, ceremony timings, and natural light windows long before the first ritual starts.",
      },
      {
        number: "02",
        title: "Fully Present",
        leadHighlight: "quietly present",
        bodyBeforeHighlight:
          "Your wedding should be lived deeply, never directed like a film set. Our crew stays ",
        bodyAfterHighlight:
          ", observing unscripted embraces, glances, and rituals without interrupting them.",
      },
    ],
    closingLine:
      "Guided by editorial restraint and deep respect for family, we craft photographs and films that feel honest, calm, and timeless.",
  },

  fullCoverage: {
    eyebrow: "Full Coverage",
    heading: "Every Detail, Thoughtfully Observed",
    image: {
      src: "/images/moment-01.jpg",
      alt: "Couple walking beneath sunlit carved sandstone arches in ivory couture",
      label: "[ABOUT COVERAGE PORTRAIT]",
    } satisfies MediaAsset,
    // Overlay stat hidden until real numbers exist.
    overlayStat: null as StatItem | null,
    leadPrefix: "Your story, unhurried.",
    leadBody:
      "From the earliest morning quiet to the final celebration toast, our photographers and filmmakers work as one cohesive unit.",
    pullQuote:
      "“Luxury in wedding imagery is stillness—knowing what to leave unposed so the emotion stays true.”",
    detailBody:
      "Based in Noida (Sector 63 A) and travelling across India and international destinations, we adapt our lighting, framing, and crew scale to honour the scale and soul of your venue.",
    pillars: [
      {
        title: "Custom Style",
        description: "Tailored colour, framing, and pacing for your story",
      },
      {
        title: "Destinations",
        description: "Noida, Delhi NCR, heritage palaces & worldwide",
      },
      {
        title: "Full Team",
        description: "Dedicated still photographers, cinematographers & aerials",
      },
      {
        title: "Full Coverage",
        description: "Every ritual from intimate beginnings to vidaai",
      },
    ],
  },

  // Client Love quote hidden until real client reviews are supplied (Section 0 & 1).
  clientLove: null as TestimonialItem | null,

  team: {
    eyebrow: "The Artisans",
    headingLead: "Meet the",
    headingMuted: "Team",
    subheading:
      "Photographers, filmmakers, and editors united by calm storytelling.",
    // [LIST] — Add real team names, roles, skills, and photos here when ready; cards hide while empty.
    members: [] as TeamMember[],
    ctaHeading: "Ready to bring your vision to life?",
    ctaLabel: "Schedule a Consultation",
    ctaHref: "/contact",
  },

  // Press and awards hidden until verified publications/accolades are provided (Section 0, 1, 5).
  pressAndAwards: {
    eyebrow: "Press & Recognition",
    heading: "Featured In...",
    publications: [] as string[],
    stats: [] as StatItem[],
    awardsHeading: "Awards & Accolades",
    awards: [] as AwardItem[],
  },

  whatMatters: {
    eyebrow: "What Matters",
    headingLines: ["The Quiet Rhythm", "Behind Every Frame"],
    leadLine: "Coordinating gently with families and planners",
    paragraphs: [
      "From elder blessings and sacred rituals to backstage sangeet moments, our team aligns closely with your family and wedding planners—working around ceremony flow and timelines so nothing ever feels rushed for a shot.",
      "Because every planner, decorator, and priest shares one goal, our calm presence ensures your celebration unfolds effortlessly while every meaningful detail is preserved.",
    ],
    ctaLabel: "Schedule a Consultation",
    ctaHref: "/contact",
    image: {
      src: "/images/moment-04.jpg",
      alt: "Sun-drenched heritage courtyard haldi celebration surrounded by family",
      label: "[ABOUT WHAT MATTERS PHOTO]",
    } satisfies MediaAsset,
  },

  // Three testimonials hidden until real client quotes are supplied (Section 0 & 1).
  testimonials: [] as TestimonialItem[],
} as const;
