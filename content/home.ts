export interface MediaAsset {
  src: string;
  alt: string;
  label: string;
}

export interface StatItem {
  value: string;
  label: string;
}

export interface MomentSlide {
  id: string;
  code: string;
  caption: string;
  image: MediaAsset;
}

export interface StoryStep {
  number: string;
  title: string;
  subtitle: string;
  headline: string;
  description: string;
}

export interface TestimonialItem {
  quote: string;
  couple: string;
  venue: string;
  image?: MediaAsset;
  rating?: number;
}

export const homeContent = {
  hero: {
    eyebrow: "SAANJH · NOIDA",
    headlineLines: ["Weddings, remembered", "beautifully."],
    supportingLine:
      "From intimate vows to multi-day celebrations, we craft editorial photographs and films that honour every quiet glance, ritual, and gesture.",
    scrollLabel: "Scroll to explore",
    slides: [
      {
        src: "/images/hero-2.jpg",
        alt: "Bride and groom walking quietly across a sunlit heritage stone terrace at golden hour",
        label: "[HERO PHOTO 01 — GOLDEN HOUR TERRACE]",
      },
      {
        src: "/images/hero-light-colonnade.jpg",
        alt: "Bride in ivory and blush lehenga moving gently beneath sunlit sandstone colonnades",
        label: "[HERO PHOTO 02 — SUNLIT COLONNADE]",
      },
      {
        src: "/images/hero-light-haldi.jpg",
        alt: "Bride laughing with family during sunlit haldi ceremony amid marigold garlands",
        label: "[HERO PHOTO 03 — HALDI COURTYARD]",
      },
    ] satisfies MediaAsset[],
  },

  curatedMoments: {
    eyebrow: "Curated Moments",
    headingLead: "Where Quiet Grace",
    headingMuted: "Meets Frame",
    subheading:
      "Every celebration carries its own rhythm—from unhurried mornings to sunlit vows.",
    // Stats intentionally empty per Section 1 ("Hide all stats and counters").
    stats: [] as StatItem[],
    slides: [
      {
        id: "moment-01",
        code: "MOMENT 01",
        caption: "Quiet footsteps through sunlit courtyard arches",
        image: {
          src: "/images/moment-01.jpg",
          alt: "Bride and groom walking through sunlit stone arches in ivory and gold attire",
          label: "[CURATED MOMENT 01 — COURTYARD WALK]",
        },
      },
      {
        id: "moment-02",
        code: "MOMENT 02",
        caption: "Morning stillness, sheer silk, and heirloom gold",
        image: {
          src: "/images/moment-02.jpg",
          alt: "Bridal morning detail with sheer ivory veil, gold jewelry, and mehendi hands",
          label: "[CURATED MOMENT 02 — BRIDAL MORNING]",
        },
      },
      {
        id: "moment-03",
        code: "MOMENT 03",
        caption: "Haldi warmth and sunlit marigold courtyards",
        image: {
          src: "/images/moment-04.jpg",
          alt: "Sun-drenched heritage courtyard with marigold blooms and candid celebration laughter",
          label: "[CURATED MOMENT 03 — HALDI COURTYARD]",
        },
      },
      {
        id: "moment-04",
        code: "MOMENT 04",
        caption: "Graceful motion beneath sandstone colonnades",
        image: {
          src: "/images/banner-services.jpg",
          alt: "Bride in ivory-blush lehenga beneath sunlit palace colonnades",
          label: "[CURATED MOMENT 04 — BRIDAL PORTRAIT]",
        },
      },
      {
        id: "moment-05",
        code: "MOMENT 05",
        caption: "Golden hour walks overlooking historic gardens",
        image: {
          src: "/images/moment-light-terrace.jpg",
          alt: "Couple walking hand in hand across a sunlit sandstone terrace",
          label: "[CURATED MOMENT 05 — TERRACE WALK]",
        },
      },
      {
        id: "moment-06",
        code: "MOMENT 06",
        caption: "Handcrafted embroidery, mehendi, and soft morning light",
        image: {
          src: "/images/moment-light-jhumka.jpg",
          alt: "Close detail of bridal mehendi hands, embroidered veil, and gold jhumkas",
          label: "[CURATED MOMENT 06 — BRIDAL DETAILS]",
        },
      },
      {
        id: "moment-07",
        code: "MOMENT 07",
        caption: "Unscripted family joy in the heritage courtyard",
        image: {
          src: "/images/philosophy-main.jpg",
          alt: "Joyful couple dancing surrounded by clapping family in ivory attire",
          label: "[CURATED MOMENT 07 — FAMILY CELEBRATION]",
        },
      },
      {
        id: "moment-08",
        code: "MOMENT 08",
        caption: "Soft afternoon light across carved sandstone",
        image: {
          src: "/images/story-banner-light.jpg",
          alt: "Couple beneath sunlit heritage arches looking toward one another",
          label: "[CURATED MOMENT 08 — ARCHWAY GLANCE]",
        },
      },
      {
        id: "moment-09",
        code: "MOMENT 09",
        caption: "Unhurried morning light and sheer organza",
        image: {
          src: "/images/hero-light-colonnade.jpg",
          alt: "Smiling bride moving beneath warm sandstone colonnades",
          label: "[CURATED MOMENT 09 — MORNING LIGHT]",
        },
      },
      {
        id: "moment-10",
        code: "MOMENT 10",
        caption: "Shared laughter framed by marigold garlands",
        image: {
          src: "/images/hero-light-haldi.jpg",
          alt: "Bride surrounded by smiling family and friends at haldi",
          label: "[CURATED MOMENT 10 — MARIGOLD LAUGHTER]",
        },
      },
      {
        id: "moment-11",
        code: "MOMENT 11",
        caption: "Quiet terraces bathed in late afternoon warmth",
        image: {
          src: "/images/hero-2.jpg",
          alt: "Couple strolling across sunlit palace terrace gardens",
          label: "[CURATED MOMENT 11 — LATE AFTERNOON]",
        },
      },
    ] satisfies MomentSlide[],
  },

  philosophy: {
    eyebrow: "Our Philosophy",
    headingLead: "Welcome to",
    headingAccent: "SAANJH",
    bodyLead: "Crafting wedding stories that balance",
    bodyHighlightOne: "editorial restraint",
    bodyMiddle: "with feeling—frames meant to be",
    bodyHighlightTwo: "felt, not merely staged.",
    // Stats intentionally empty per Section 1 ("Hide all stats and counters").
    stats: [] as StatItem[],
    primaryCta: { label: "Our Services", href: "/services" },
    secondaryCta: { label: "Start Planning", href: "/contact" },
    footnote: "WEDDING PHOTOGRAPHY & FILM · NOIDA & DESTINATIONS",
    mainImage: {
      src: "/images/moment-01.jpg",
      alt: "Bride and groom in ivory couture walking through sunlit heritage arches",
      label: "[PHILOSOPHY MAIN PHOTO — VERTICAL 4:5]",
    },
    insetImage: {
      src: "/images/moment-light-jhumka.jpg",
      alt: "Soft morning window light on bridal mehendi hands and embroidered silk veil",
      label: "[PHILOSOPHY INSET PHOTO]",
    },
  },

  approach: {
    eyebrow: "Our Approach",
    headingLead: "Because Every",
    headingMuted: "In-Between Moment Matters",
    quoteLine:
      "“Quiet direction when it serves you; complete invisibility when the moment belongs only to you.”",
    introText:
      "From pre-wedding portraits to final reception toasts, we study the light, rituals, and family rhythms of your celebration before we ever lift a camera.",
    calloutCardText:
      "Our focus is preserving your celebration as it truly felt—composed with intention, paced without rush, and delivered as heirloom photographs and cinema.",
    // Stats intentionally empty per Section 1 ("Hide all stats and counters").
    stats: [] as StatItem[],
    signatureLead: "You celebrate.",
    signatureFollow: "We preserve every detail.",
    editorialNote:
      "We do not interrupt traditions to manufacture moments; we observe light, emotion, and architecture so your photographs and films stay honest decades from now.",
    cta: { label: "View Services", href: "/services" },
    // Award badge intentionally null per Section 1 ("Real reviews, awards, press: [ONLY IF REAL]").
    awardBadge: null as string | null,
    mainImage: {
      src: "/images/banner-services.jpg",
      alt: "Bride moving gracefully through sunlit sandstone palace colonnades",
      label: "[APPROACH MAIN PHOTO — PORTRAIT]",
    },
    secondaryImage: {
      src: "/images/moment-04.jpg",
      alt: "Joyful haldi celebration in a sun-drenched courtyard",
      label: "[APPROACH SECONDARY PHOTO]",
    },
    insetImage: {
      src: "/images/moment-light-terrace.jpg",
      alt: "Couple walking hand in hand across sunlit stone terrace",
      label: "[APPROACH DETAIL INSET]",
    },
  },

  storySection: {
    bannerImage: {
      src: "/images/story-banner-light.jpg",
      alt: "Couple framed beneath warm sunlit carved sandstone arches",
      label: "[FULL-BLEED EDITORIAL BANNER PHOTO]",
    },
    bannerHeadline: "EVERY CELEBRATION TELLS ITS OWN STORY",
    bannerSubtext:
      "Each family, venue, and hour of light calls for its own visual language—documented gently from the first ritual to the final dance.",
    steps: [
      {
        number: "01",
        title: "Vision",
        subtitle: "CREATIVE DIRECTION",
        headline: "Seeing the light before the day begins",
        description:
          "We align on mood, timeline, light windows, and family dynamics early on, shaping a cohesive visual direction across still photography and cinema.",
      },
      {
        number: "02",
        title: "Experience",
        subtitle: "UNHURRIED PRESENCE",
        headline: "Present, calm, and never intrusive",
        description:
          "On your wedding days, our crew moves softly alongside your families and planners—guiding portraits effortlessly while keeping rituals completely uninterrupted.",
      },
      {
        number: "03",
        title: "Craft",
        subtitle: "TIMELESS FINISH",
        headline: "Edited to outlast passing trends",
        description:
          "True-to-life colour grading, tactile sound design, and archival sequencing turn fleeting days into curated galleries, films, and heirloom albums.",
      },
    ] satisfies StoryStep[],
    cta: { label: "Let's plan your shoot", href: "/contact" },
  },

  // Testimonials intentionally empty per Section 0 & 1 ("Hide a section until I give real content for it").
  testimonials: {
    featured: null as TestimonialItem | null,
    closingQuote: null as TestimonialItem | null,
  },

  dualBanners: [
    {
      eyebrow: "Bespoke Coverage",
      title: "Photography & Film Services",
      subtitle: "From intimate ceremonies to multi-day destination weddings.",
      ctaLabel: "Explore Services",
      href: "/services",
      image: {
        src: "/images/moment-02.jpg",
        alt: "Bridal veil, antique gold jewelry, and morning light editorial study",
        label: "[BANNER 01 — SERVICES PHOTO]",
      },
    },
    {
      eyebrow: "Portfolio",
      title: "Latest Celebrations",
      subtitle: "Explore selected wedding stories, portraits, and films.",
      ctaLabel: "Visit Portfolio",
      href: "/portfolio",
      image: {
        src: "/images/moment-light-terrace.jpg",
        alt: "Bride and groom strolling across a sunlit sandstone terrace at golden hour",
        label: "[BANNER 02 — PORTFOLIO PHOTO]",
      },
    },
  ],
} as const;
