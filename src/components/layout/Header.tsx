"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { siteContent } from "@content/site";
import { EDITORIAL_EASE } from "@/lib/motion";

export function Header() {
  const pathname = usePathname();
  const prefersReduced = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const isHomeTop = pathname === "/" && !scrolled && !menuOpen;

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ease-editorial ${
          isHomeTop
            ? "border-b border-ivory/15 bg-transparent text-ivory"
            : "border-b border-hairline bg-ivory/95 text-ink backdrop-blur-md"
        }`}
      >
        <div className="container-editorial flex h-20 items-center justify-between">
          <Link
            href="/"
            aria-label={`${siteContent.brand.name} — Home`}
            className="group inline-flex flex-col focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
          >
            <span className="font-serif text-2xl font-light tracking-[0.28em] sm:text-[26px]">
              {siteContent.brand.name}
            </span>
          </Link>

          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-8 md:flex lg:gap-10"
          >
            {siteContent.navigation.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative py-1 text-[12px] font-normal uppercase tracking-[0.22em] transition-opacity duration-300 ease-editorial hover:opacity-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold ${
                    isActive ? "opacity-100" : "opacity-75"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-underline"
                      transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                      aria-hidden="true"
                      className={`absolute inset-x-0 -bottom-0.5 h-px ${
                        isHomeTop ? "bg-ivory" : "bg-ink"
                      }`}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="inline-flex h-11 w-11 items-center justify-center border border-current/25 transition-colors duration-300 ease-editorial hover:border-current md:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-navigation"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0 }}
            transition={{ duration: 0.4, ease: EDITORIAL_EASE }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-ink px-6 pb-10 pt-28 text-ivory md:hidden"
          >
            <nav aria-label="Mobile Links" className="flex flex-col border-t border-ivory/15">
              {siteContent.navigation.map((item, idx) => {
                const isActive = pathname === item.href;
                return (
                  <motion.div
                    key={item.href}
                    initial={prefersReduced ? false : { opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.4,
                      delay: prefersReduced ? 0 : idx * 0.06,
                      ease: EDITORIAL_EASE,
                    }}
                    className="border-b border-ivory/15"
                  >
                    <Link
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      className={`flex items-center justify-between py-5 font-serif text-3xl font-light tracking-wide transition-colors ${
                        isActive ? "text-gold" : "text-ivory hover:text-gold"
                      }`}
                    >
                      <span>{item.label}</span>
                      <span className="font-sans text-[11px] uppercase tracking-[0.25em] text-stone">
                        0{idx + 1}
                      </span>
                    </Link>
                  </motion.div>
                );
              })}
            </nav>

            <div className="space-y-2 border-t border-ivory/15 pt-6 text-sm text-ivory/75">
              <p className="text-[11px] uppercase tracking-[0.24em] text-gold">
                {siteContent.contact.address} · {siteContent.contact.hours}
              </p>
              <a
                href={siteContent.contact.phoneHref}
                className="block text-base tracking-wide text-ivory"
              >
                {siteContent.contact.phoneDisplay}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
