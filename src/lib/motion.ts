import type { Transition, Variants } from "framer-motion";

/**
 * Single editorial easing curve enforced across all SAANJH animations (Section 5A).
 */
export const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

export const VIEWPORT_ONCE = {
  once: true,
  amount: 0.14,
} as const;

export const sectionRevealTransition: Transition = {
  duration: 0.8,
  ease: EDITORIAL_EASE,
};

export const maskRevealTransition: Transition = {
  duration: 1.1,
  ease: EDITORIAL_EASE,
};

export const fadeUpVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 32,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: sectionRevealTransition,
  },
};

export const maskRevealVariants: Variants = {
  hidden: {
    clipPath: "inset(100% 0% 0% 0%)",
    opacity: 0.92,
  },
  visible: {
    clipPath: "inset(0% 0% 0% 0%)",
    opacity: 1,
    transition: maskRevealTransition,
  },
};

export const heroLineVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 28,
  },
  visible: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.9,
      delay: index * 0.12,
      ease: EDITORIAL_EASE,
    },
  }),
};
