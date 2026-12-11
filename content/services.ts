import type { MediaAsset } from "@content/home";
import type { FaqItem } from "@content/faq";

export interface ServiceCategoryCard {
  number: string;
  eyebrow: string;
  title: string;
  items: string[];
}

export interface MethodStep {
  number: string;
  label: string;
  title: string;
  summary: string;
  detail: string;
}

export interface CollectionTier {
  number: string;
  name: string;
  tagline: string;
  priceLabel: string;
  highlights: string[];
}

export const servicesContent = {
  hero: {
    eyebrow: "Wedding Photography & Film",
    title: "Our Services",
    scrollLabel: "Scroll",
    image: {
      src: "/images/hero-2.jpg",
      alt: "Couple strolling across a sunlit sandstone palace terrace overlooking gardens",
      label: "[SERVICES HERO PHOTO]",
    } satisfies MediaAsset,
  },

  watermarkBand: {
    watermark: "CRAFTING TIMELESS",
    eyebrow: "Bespoke Coverage",
    heading: "Every Detail Matters",
  },

  architectureHub: {
    eyebrow: "Our Approach",
    headingLead: "We Don't Just Document",
    headingMuted: "We Compose",
    subtitle:
      "Shaping your wedding imagery through quiet direction, timeline clarity, and effortless presence.",
    sealLines: ["COMPLETE", "COVERAGE", "STILLS & FILM"],
    pillars: [
      {
        id: "direction",
        title: "Creative Direction",
        description: "Cohesive visual mood and lighting crafted to suit your venues",
        icon: "compass" as const,
      },
      {
        id: "timeline",
        title: "Planning the Timeline",
        description: "Light windows and portrait pacing mapped with zero rush",
        icon: "clock" as const,
      },
      {
        id: "coordination",
        title: "Coordination",
        description: "Calm alignment with families, elders, priests, and planners",
        icon: "users" as const,
      },
      {
        id: "equipment",
        title: "Team & Equipment",
        description: "Dedicated stills, cinema, aerial, and multi-camera craft",
        icon: "camera" as const,
      },
    ],
    eventTypes: {
      heading: "Event Types We Cover",
      // Edit or remove Corporate & Social below if you focus strictly on weddings & couple events.
      items: [
        {
          id: "weddings",
          title: "Weddings",
          subtitle: "Intimate vows to multi-day celebrations",
          icon: "heart" as const,
        },
        {
          id: "pre-wedding",
          title: "Pre-Wedding & Celebrations",
          subtitle: "Couple portraits, proposals & engagements",
          icon: "sparkles" as const,
        },
        {
          id: "corporate-social",
          title: "Corporate & Social",
          subtitle: "Milestone gatherings & private soirées",
          icon: "glass" as const,
        },
      ],
    },
    scaleCard: {
      eyebrow: "Scale",
      leftLabel: "Intimate",
      leftSub: "Gatherings",
      leftNote: "Focused, discreet coverage for close-knit ceremonies",
      rightLabel: "Grand",
      rightSub: "Celebrations",
      rightNote: "Full multi-team stills, cinema & live setup",
    },
    locationsCard: {
      eyebrow: "Locations",
      lead: "From",
      highlightOne: "Noida & Delhi NCR",
      middle: "to heritage palaces and",
      highlightTwo: "international destinations",
      tail: "—we travel wherever your story unfolds.",
      regions: [
        {
          id: "india",
          label: "India",
          detail: "Noida, Delhi NCR, Jaipur, Udaipur, Goa & nationwide",
        },
        {
          id: "international",
          label: "International",
          detail: "Destination celebrations documented worldwide",
        },
      ],
    },
    insightQuotes: [
      {
        id: "pacing",
        icon: "clock" as const,
        quote:
          "We protect golden hour and portrait windows gently, so your celebrations never feel interrupted.",
        subtext:
          "Every schedule is designed alongside your families to keep rituals relaxed and unhurried.",
      },
      {
        id: "layering",
        icon: "layers" as const,
        quote:
          "Still photography and cinema move together with one shared colour palette and emotional rhythm.",
        subtext:
          "No competing camera crews—just quiet synchrony across candids, portraits, and film.",
      },
      {
        id: "heirloom",
        icon: "star" as const,
        quote:
          "From single portraits to full-length wedding films, every deliverable is built to age gracefully.",
        subtext:
          "Archival albums, true-to-life grades, and private digital galleries delivered with care.",
      },
    ],
  },

  fullServiceList: {
    heading:
      "Where editorial photography meets unhurried cinema and every ritual is honoured",
    categories: [
      {
        number: "01",
        eyebrow: "Still Imagery",
        title: "Photography",
        items: [
          "Candid documentary storytelling",
          "Traditional & ceremonial coverage",
          "Still & fine-art portraiture",
          "Dedicated bridal & groom portraits",
          "Heirloom, jewellery & styling detail shots",
        ],
      },
      {
        number: "02",
        eyebrow: "Motion & Sound",
        title: "Films",
        items: [
          "Editorial wedding cinematography",
          "Traditional full-ceremony video",
          "Signature film teaser",
          "Curated highlight film",
          "Full-length feature wedding film",
          "Vertical celebration reels",
          "Same-day reception edit",
        ],
      },
      {
        number: "03",
        eyebrow: "Before & Beyond",
        title: "Couple Shoots",
        items: [
          "Pre-wedding editorial sessions",
          "Post-wedding couple portraits",
          "Engagement celebrations",
          "Surprise proposal documentation",
          "Save-the-date films",
          "Bespoke animated e-invites",
        ],
      },
      {
        number: "04",
        eyebrow: "Production",
        title: "Event Setup",
        items: [
          "Aerial drone coverage (where permitted)",
          "Crane & jimmy jib sweeping motion",
          "LED wall live feeds",
          "Multi-camera live mixing",
          "Private live streaming for distant loved ones",
          "Custom photo booth & instant prints",
          "360° celebration booth",
        ],
      },
      {
        number: "05",
        eyebrow: "Heirlooms",
        title: "Delivery",
        items: [
          "Handcrafted premium wedding albums",
          "Curated parents' keepsake albums",
          "Fine-art archival wall frames",
          "Private high-resolution online gallery",
          "Archival digital drive delivery",
        ],
      },
    ] satisfies ServiceCategoryCard[],
    ctaLabel: "Plan Your Coverage With SAANJH",
    ctaHref: "/contact",
    calloutLine:
      "We document weddings, couple stories, and milestone celebrations with quiet precision and care.",
  },

  differenceCarousel: {
    eyebrow: "The Difference",
    headingLines: [
      "We're not just here",
      "to capture the day.",
      "We're here to make it",
    ],
    headingAccent: "timeless.",
    image: {
      src: "/images/story-banner-light.jpg",
      alt: "Bride and groom standing calmly beneath sunlit sandstone arches",
      label: "[SERVICES DIFFERENCE BANNER]",
    } satisfies MediaAsset,
    slides: [
      {
        number: "01",
        title: "One Visual Language",
        description:
          "Our photographers and filmmakers work as one creative unit—ensuring your album stills and wedding film share the same quiet restraint and warmth.",
      },
      {
        number: "02",
        title: "Discreet On-Ground Presence",
        description:
          "We dress, move, and communicate softly—stepping forward gently for portraits and disappearing into the background during sacred rituals.",
      },
      {
        number: "03",
        title: "Light-First Timeline Guidance",
        description:
          "Before your wedding week begins, we review venue light angles and ritual schedules so portraits happen comfortably without pulling you away from guests.",
      },
      {
        number: "04",
        title: "True-to-Life Colour & Sound",
        description:
          "Natural skin tones, accurate fabric hues, and authentic ambient audio ensure your memories never look artificially filtered years later.",
      },
      {
        number: "05",
        title: "Complete Redundancy & Care",
        description:
          "Dual-card recording and multi-location archival backups protect every frame from the moment it is captured until final album delivery.",
      },
    ],
  },

  fourPillars: {
    eyebrow: "Our Expertise",
    headingLead: "Four Pillars of",
    headingMuted: "Craft",
    subtitle: "How every SAANJH celebration is shaped from first conversation to final heirloom",
    cards: [
      {
        number: "01",
        titleTop: "Creative",
        titleBottom: "DIRECTION",
        description:
          "Visual moodboarding, framing choices, and natural-light composition tailored to your celebration.",
        image: {
          src: "/images/moment-01.jpg",
          alt: "Couple framed cleanly in sunlit carved stone arches",
          label: "[PILLAR 01 IMAGE]",
        } satisfies MediaAsset,
      },
      {
        number: "02",
        titleTop: "Seamless",
        titleBottom: "COORDINATION",
        description:
          "Working gently alongside families, stylists, priests, and planners so rituals stay calm.",
        image: {
          src: "/images/moment-04.jpg",
          alt: "Family gathered smiling around bride during sunlit haldi",
          label: "[PILLAR 02 IMAGE]",
        } satisfies MediaAsset,
      },
      {
        number: "03",
        titleTop: "Timeline",
        titleBottom: "PLANNING",
        description:
          "Thoughtful scheduling around golden hour and ceremonial windows with zero chaos.",
        image: {
          src: "/images/banner-services.jpg",
          alt: "Bride moving gracefully in sunlit palace colonnades",
          label: "[PILLAR 03 IMAGE]",
        } satisfies MediaAsset,
      },
      {
        number: "04",
        titleTop: "Team &",
        titleBottom: "EQUIPMENT",
        description:
          "Specialised candid, cinema, portrait, and live-setup crew calibrated for any light.",
        image: {
          src: "/images/moment-02.jpg",
          alt: "Bridal veil, mehendi hands, and antique Polki gold detail",
          label: "[PILLAR 04 IMAGE]",
        } satisfies MediaAsset,
      },
    ],
  },

  functionsCovered: {
    eyebrow: "Complete Coverage",
    heading: "Functions Covered",
    subtitle:
      "Every ceremony across your wedding week documented with cultural sensitivity and quiet care",
    functions: [
      "Roka",
      "Engagement",
      "Mehendi",
      "Haldi",
      "Sangeet",
      "Cocktail",
      "Baraat",
      "Jaimala",
      "Pheras / Nikah / Anand Karaj / Church Vows",
      "Vidaai",
      "Reception",
      "Post-Wedding Brunch & Portraits",
    ],
    closingLine: "Quiet presence in every moment",
  },

  bookingBanner: {
    heading:
      "We document a select number of weddings each season—always with our full attention",
    subtext:
      "So every family receives unhurried preparation and our core senior crew, we recommend reaching out as soon as your dates and venue are confirmed.",
    ctaLabel: "Schedule a Consultation",
    ctaHref: "/contact",
    image: {
      src: "/images/hero-light-colonnade.jpg",
      alt: "Bride in blush-ivory couture beneath sunlit sandstone arches",
      label: "[BOOKING BANNER PHOTO]",
    } satisfies MediaAsset,
  },

  methodology: {
    headingLead: "Our Signature",
    headingMuted: "Bespoke Method",
    image: {
      src: "/images/moment-light-terrace.jpg",
      alt: "Couple walking hand in hand across sunlit heritage stone terrace",
      label: "[METHODOLOGY PORTRAIT]",
    } satisfies MediaAsset,
    steps: [
      {
        number: "01",
        label: "CONNECT",
        title: "Connect",
        summary: "Listening to your story, dates, and vision",
        detail:
          "We begin with an unhurried conversation—understanding your family traditions, venues, guest energy, and what moments matter most to you.",
      },
      {
        number: "02",
        label: "DESIGN",
        title: "Design",
        summary: "Shaping crew, visual tone, and light windows",
        detail:
          "We map camera roles, portrait windows, aerial permissions, and aesthetic direction across still photography and cinema.",
      },
      {
        number: "03",
        label: "ORCHESTRATE",
        title: "Orchestrate",
        summary: "Quiet on-ground presence across every ritual",
        detail:
          "During your celebration, our team coordinates softly with your planner and family so every ritual flows without interruption.",
      },
      {
        number: "04",
        label: "DELIVER",
        title: "Deliver",
        summary: "Curated galleries, films, and heirloom albums",
        detail:
          "Carefully colour-graded photographs, layered wedding cinema, private digital galleries, and handcrafted albums delivered to last generations.",
      },
    ] satisfies MethodStep[],
    ctaLabel: "Discuss Your Wedding Dates",
    ctaHref: "/contact",
  },

  // [CONFIRM CONTENTS & PRICING POLICY] — Update inclusions or pricing notes once finalized.
  collections: {
    eyebrow: "Collections",
    headingLead: "Signature",
    headingMuted: "Collections",
    subtitle:
      "Three thoughtfully structured frameworks—customised to your number of functions, crew requirements, and heirloom deliverables.",
    tiers: [
      {
        number: "01",
        name: "Signature",
        tagline: "Intimate & Focused Celebrations",
        priceLabel: "Price on request",
        highlights: [
          "Lead candid photographer & cinematographer",
          "Traditional & family portraiture coverage",
          "Curated highlight film & teaser",
          "Private high-resolution online gallery",
        ],
      },
      {
        number: "02",
        name: "Heritage",
        tagline: "Multi-Day Wedding Weekends",
        priceLabel: "Price on request",
        highlights: [
          "Expanded candid, portrait & traditional stills crew",
          "Multi-camera cinema team & aerial coverage",
          "Teaser, highlight film & full documentary edit",
          "Handcrafted premium wedding album & parents' albums",
        ],
      },
      {
        number: "03",
        name: "Royale",
        tagline: "Destination & Grand Productions",
        priceLabel: "Price on request",
        highlights: [
          "Senior creative directors & full specialist crew",
          "Pre-wedding editorial session & save-the-date film",
          "Same-day edit, reels, live streaming & full setup options",
          "Bespoke heirloom albums, fine-art frames & archival box",
        ],
      },
    ] satisfies CollectionTier[],
  },

  commitmentAndProcess: {
    commitments: [
      {
        title: "True-to-Life Colour",
        description:
          "Warm, natural tones edited for permanence rather than fleeting filters.",
      },
      {
        title: "Gentle Direction",
        description:
          "Relaxed guidance during couple portraits so you never feel stiff or staged.",
      },
      {
        title: "Family-First Pacing",
        description:
          "Respecting elder moments, rituals, and guest warmth ahead of rigid shot lists.",
      },
      {
        title: "Backup Security",
        description:
          "Dual-slot recording and multi-drive off-site redundancy from day one.",
      },
      {
        title: "Dedicated Senior Crew",
        description:
          "Every wedding is led by experienced SAANJH storytellers from start to delivery.",
      },
    ],
    monogramHeading: "Our Commitment",
    monogramSubheading: "TO CRAFT",
    monogramQuote:
      "“At SAANJH, we do not treat weddings as productions—we preserve family history with quiet intention.”",
    processEyebrow: "Our Process",
    processHeading: "How We Craft",
    processHeadingSub: "TIMELESS IMAGERY",
    processCards: [
      {
        number: "01",
        title: "Creative",
        subtitle: "VISION",
        description:
          "Inspired by architectural light, cinema, and quiet editorial portraiture—so your gallery feels unmistakably yours.",
      },
      {
        number: "02",
        title: "Unhurried",
        subtitle: "EXPERIENCE",
        description:
          "Calm timelines and discreet coordination let you stay fully immersed with your loved ones through every ritual.",
      },
      {
        number: "03",
        title: "Archival",
        subtitle: "CRAFT",
        description:
          "From acoustic sound layering in your film to tactile linen-bound albums, every detail is finished by hand.",
      },
    ],
    reflectionTitle: "Begin Your",
    reflectionSubtitle: "WEDDING STORY",
    reflectionLead: "Every bespoke proposal starts with three quiet questions.",
    reflectionQuestions: [
      {
        question: "What rituals and people matter most to you?",
        hint: "Is it an intimate home phera, a multi-day palace celebration, or quiet morning moments with grandparents?",
      },
      {
        question: "How do you want the imagery to feel years from now?",
        hint: "Think about the light, emotional honesty, and atmosphere you hope to step back into.",
      },
      {
        question: "What will your schedule and venues look like?",
        hint: "Your functions, natural light hours, and guest flow help us recommend the right crew size.",
      },
    ],
  },

  investmentSplit: {
    image: {
      src: "/images/moment-01.jpg",
      alt: "Couple beneath sunlit carved sandstone palace arches",
      label: "[INVESTMENT SPLIT PHOTO]",
    } satisfies MediaAsset,
    heading: "How Collections Are Tailored",
    paragraphs: [
      "Every collection—Signature, Heritage, or Royale—is shared on request after a brief conversation about your wedding dates, number of functions, venues, and film deliverables.",
      "This ensures you never pay for add-ons you do not need and always have the exact crew required to honour every moment without compromise.",
    ],
    ctaLabel: "Request Custom Proposal",
    ctaHref: "/contact",
  },

  servicesFaq: [
    {
      id: "services-difference",
      question: "What makes SAANJH different?",
      answer:
        "We blend editorial portrait aesthetics with calm, unobtrusive documentary coverage across photography and cinema. Instead of turning your wedding into a directed production, we protect the natural rhythm of your rituals while crafting imagery with magazine-grade warmth and restraint.",
    },
    {
      id: "services-non-wedding",
      question: "Do you shoot non-wedding events?",
      answer:
        "Yes. Alongside wedding celebrations, SAANJH photographs and films pre-wedding sessions, post-wedding couple portraits, surprise proposals, engagements, milestone family gatherings, and select social or corporate events.",
    },
    {
      id: "services-how-early",
      question: "How early should we book?",
      answer:
        "Because we take on a select number of celebrations each season to maintain our senior crew's personal attention, we recommend reaching out as soon as your wedding dates and venues are confirmed—ideally 3 to 18 months ahead. Reach out for remaining seasonal availability.",
    },
    {
      id: "services-special",
      question: "What special services and setups do you offer?",
      answer:
        "Beyond candid photography, traditional coverage, and editorial films, we offer drone aerials (where permitted), crane/jimmy jib motion, live mixing and LED wall feeds, private live streaming for guests abroad, same-day edits, vertical reels, photo booths, 360 booths, instant prints, and bespoke heirloom albums.",
    },
  ] satisfies FaqItem[],
} as const;
