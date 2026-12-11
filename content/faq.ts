export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const faqContent = {
  headingLines: ["Frequently", "Asked Questions"],
  subheading: "Thoughtful answers as you begin planning your coverage.",
  items: [
    {
      id: "what-makes-you-different",
      question: "What makes SAANJH different?",
      answer:
        "We approach weddings like an editorial magazine rather than a production line. Instead of directing every moment for the camera or forcing trends, we balance calm creative direction during portraits with unobtrusive candid and documentary coverage throughout your rituals—delivering cohesive photography and cinema that feel true to your family.",
    },
    {
      id: "areas-covered",
      question: "Which areas do you cover?",
      answer:
        "Our studio is based in Noida (Sector 63 A), serving Noida, Delhi NCR, and celebrations across India and international destinations. Whether your wedding takes place at a city estate, heritage palace, or coastal retreat, our core team travels with you.",
    },
    {
      id: "starting-budget",
      question: "What is the starting budget?",
      // [STARTING_BUDGET] — Replace or add your exact starting figure when confirmed.
      answer:
        "Every wedding differs in scale, number of functions, crew size, and film deliverables, so collections are tailored after understanding your celebration rather than sold as one-size-fits-all packages. Share your dates and schedule with us, and we will prepare a custom proposal tailored to your celebration.",
    },
    {
      id: "other-events",
      question: "Do you shoot other events?",
      answer:
        "Yes. Alongside full wedding celebrations, we photograph and film engagements, proposals, roka ceremonies, pre-wedding and post-wedding couple portraits, milestone anniversaries, and select private social or corporate gatherings.",
    },
    {
      id: "how-to-choose",
      question: "How do I choose a wedding photographer?",
      answer:
        "Look beyond isolated highlight reels and ask to see full wedding galleries from start to finish, including low-light evening ceremonies. Pay attention to whether the colours feel timeless, how comfortable couples appear in portraits, and whether the team's presence feels calm and aligned with how you want your wedding days to flow.",
    },
  ] satisfies FaqItem[],
} as const;
