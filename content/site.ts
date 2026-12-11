export interface NavItem {
  label: string;
  href: string;
}

export interface SocialLink {
  label: "Instagram" | "Facebook" | "YouTube" | "WhatsApp";
  href: string;
}

export const siteContent = {
  brand: {
    name: "SAANJH",
    subtitle: "Wedding Photography & Film",
    tagline:
      "Quietly observed wedding photography and cinema from Noida, for celebrations everywhere.",
    city: "Noida",
  },
  seo: {
    title: "SAANJH — Luxury Wedding Photography & Film | Noida",
    description:
      "SAANJH is an editorial wedding photography and film agency in Noida 63 A, crafting unhurried, timeless photographs and films for intimate vows and grand celebrations.",
  },
  contact: {
    address: "Noida 63 A",
    hours: "Open 24x7",
    phoneDisplay: "+91 85279 12149",
    phoneHref: "tel:+918527912149",
    whatsappHref: "https://wa.me/918527912149",
    // [EMAIL] — Add your studio email address below when ready; hidden while empty.
    email: "",
  },
  navigation: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Portfolio", href: "/portfolio" },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/contact" },
  ] satisfies NavItem[],
  // Instagram / Facebook / YouTube are intentionally empty per Section 1 until active.
  socials: [] as SocialLink[],
  showWhatsAppInConnect: true,
  footer: {
    copyright: "© 2026 SAANJH. All rights reserved.",
    privacyLabel: "Privacy Policy",
    privacyHref: "/privacy",
  },
} as const;
