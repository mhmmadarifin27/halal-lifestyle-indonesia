import type { Transition, Variants } from "framer-motion";

/**
 * Motion Design Tokens — Dynamic yet disciplined enterprise motion
 */
export const CORPORATE_EASE = [0.22, 1, 0.36, 1] as const;
export const MICRO_EASE = [0.4, 0, 0.2, 1] as const;

export const TAB_SPRING: Transition = {
  type: "spring",
  stiffness: 380,
  damping: 32,
  mass: 0.8,
};

export const LAYOUT_SPRING: Transition = {
  type: "spring",
  stiffness: 340,
  damping: 30,
};

export const VIEWPORT_CONFIG = {
  once: true,
  amount: "some",
} as const;

export const fadeUpVariant: Variants = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.42, ease: CORPORATE_EASE },
  },
};

export const slideFromLeftVariant: Variants = {
  hidden: { opacity: 0, x: -28 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.62, ease: CORPORATE_EASE },
  },
};

export const slideFromRightVariant: Variants = {
  hidden: { opacity: 0, x: 28 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.62, ease: CORPORATE_EASE },
  },
};

export const maskRevealVariant: Variants = {
  hidden: { y: "105%", opacity: 0 },
  visible: {
    y: "0%",
    opacity: 1,
    transition: { duration: 0.65, ease: CORPORATE_EASE },
  },
};

export const staggerContainerVariant: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.05 },
  },
};

export const cardRevealVariant: Variants = {
  hidden: { opacity: 0, y: 22, scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: CORPORATE_EASE },
  },
};

export const dropdownPanelVariant: Variants = {
  hidden: { opacity: 0, y: -8 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.26, ease: CORPORATE_EASE, staggerChildren: 0.03 },
  },
  exit: {
    opacity: 0,
    y: -6,
    transition: { duration: 0.18, ease: MICRO_EASE },
  },
};

export const dropdownItemVariant: Variants = {
  hidden: { opacity: 0, y: -4 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.2, ease: CORPORATE_EASE },
  },
};
