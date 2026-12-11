"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import {
  EDITORIAL_EASE,
  VIEWPORT_ONCE,
  maskRevealVariants,
} from "@/lib/motion";

interface EyebrowLabelProps {
  children: ReactNode;
  tone?: "light" | "dark";
}

export function EyebrowLabel({ children, tone = "light" }: EyebrowLabelProps) {
  const borderClass =
    tone === "dark"
      ? "border-ivory/25 bg-ivory/10 text-ivory/90"
      : "border-hairline bg-ivory-soft text-stone";

  return (
    <span
      className={`inline-flex items-center gap-2.5 rounded-full border px-4 py-1.5 text-[11px] font-normal uppercase tracking-[0.26em] ${borderClass}`}
    >
      <span
        aria-hidden="true"
        className="h-1.5 w-1.5 rounded-full bg-gold"
      />
      <span>{children}</span>
    </span>
  );
}

interface EditorialButtonProps {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "light";
  className?: string;
}

export function EditorialButton({
  href,
  children,
  variant = "primary",
  className = "",
}: EditorialButtonProps) {
  const styles = {
    primary:
      "border border-ink bg-ink text-ivory hover:bg-transparent hover:text-ink",
    secondary:
      "border border-hairline bg-transparent text-ink hover:border-ink",
    light:
      "border border-ivory/50 bg-transparent text-ivory hover:border-ivory hover:bg-ivory hover:text-ink",
  }[variant];

  return (
    <Link
      href={href}
      className={`group inline-flex items-center gap-3 rounded-full px-6 py-3.5 text-[11px] font-normal uppercase tracking-[0.24em] transition-colors duration-300 ease-editorial focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold ${styles} ${className}`}
    >
      <span>{children}</span>
      <ArrowRight
        aria-hidden="true"
        className="h-3.5 w-3.5 transition-transform duration-300 ease-editorial group-hover:translate-x-1"
      />
    </Link>
  );
}

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export function Reveal({ children, className = "", delay = 0 }: RevealProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration: 0.8, delay, ease: EDITORIAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface MaskRevealProps {
  children: ReactNode;
  className?: string;
}

export function MaskReveal({ children, className = "" }: MaskRevealProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
      variants={maskRevealVariants}
      className={className}
    >
      {children}
    </motion.div>
  );
}
