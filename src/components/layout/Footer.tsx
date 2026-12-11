import Link from "next/link";
import { MapPin, Mail, Phone } from "lucide-react";
import { siteContent } from "@content/site";

export function Footer() {
  const connectItems = [
    ...siteContent.socials.map((s) => ({
      label: s.label,
      href: s.href,
      external: true,
    })),
    ...(siteContent.showWhatsAppInConnect
      ? [
          {
            label: "WhatsApp",
            href: siteContent.contact.whatsappHref,
            external: true,
          },
        ]
      : []),
  ];

  return (
    <footer className="bg-ink text-ivory">
      <div className="container-editorial py-16 md:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-5">
            <Link
              href="/"
              className="inline-block font-serif text-3xl font-light tracking-[0.28em] text-ivory"
            >
              {siteContent.brand.name}
            </Link>
            <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-ivory/70">
              {siteContent.brand.tagline}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 md:col-span-4">
            <div>
              <h2 className="font-serif text-xl font-light text-ivory">
                Navigate
              </h2>
              <ul className="mt-4 space-y-2.5">
                {siteContent.navigation.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-sm text-ivory/70 transition-colors duration-300 ease-editorial hover:text-ivory"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {connectItems.length > 0 && (
              <div>
                <h2 className="font-serif text-xl font-light text-ivory">
                  Connect
                </h2>
                <ul className="mt-4 space-y-2.5">
                  {connectItems.map((item) => (
                    <li key={item.label}>
                      <a
                        href={item.href}
                        target={item.external ? "_blank" : undefined}
                        rel={item.external ? "noopener noreferrer" : undefined}
                        className="text-sm text-ivory/70 transition-colors duration-300 ease-editorial hover:text-ivory"
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <div className="md:col-span-3">
            <h2 className="font-serif text-xl font-light text-ivory">
              Get In Touch
            </h2>
            <ul className="mt-4 space-y-3.5 text-sm text-ivory/75">
              <li className="flex items-start gap-3">
                <MapPin
                  aria-hidden="true"
                  className="mt-0.5 h-4 w-4 shrink-0 text-gold"
                />
                <span>
                  {siteContent.contact.address}
                  <span className="mt-0.5 block text-xs uppercase tracking-[0.18em] text-ivory/50">
                    {siteContent.contact.hours}
                  </span>
                </span>
              </li>

              {siteContent.contact.email && (
                <li className="flex items-center gap-3">
                  <Mail
                    aria-hidden="true"
                    className="h-4 w-4 shrink-0 text-gold"
                  />
                  <a
                    href={`mailto:${siteContent.contact.email}`}
                    className="transition-colors duration-300 ease-editorial hover:text-ivory"
                  >
                    {siteContent.contact.email}
                  </a>
                </li>
              )}

              <li className="flex items-center gap-3">
                <Phone
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0 text-gold"
                />
                <a
                  href={siteContent.contact.phoneHref}
                  className="transition-colors duration-300 ease-editorial hover:text-ivory"
                >
                  {siteContent.contact.phoneDisplay}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-ivory/15 pt-8 text-xs text-ivory/55 sm:flex-row sm:items-center">
          <p>{siteContent.footer.copyright}</p>
          <Link
            href={siteContent.footer.privacyHref}
            className="transition-colors duration-300 ease-editorial hover:text-ivory"
          >
            {siteContent.footer.privacyLabel}
          </Link>
        </div>
      </div>
    </footer>
  );
}
