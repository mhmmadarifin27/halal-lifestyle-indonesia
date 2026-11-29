"use client";

import React from "react";
import { motion, type MotionValue, useTransform } from "framer-motion";

interface HeroBlueWavesProps {
  scrollProgress: MotionValue<number>;
}

/**
 * Desktop: 4-layer animated architectural wave ribbons (bottom-left)
 * Dynamically reflects the active brand theme (Sky-Blue <-> Halal Royal Purple) via CSS variables.
 */
export function HeroBlueWaves({ scrollProgress }: HeroBlueWavesProps) {
  const backY = useTransform(scrollProgress, [0, 1], [0, -32]);
  const midY = useTransform(scrollProgress, [0, 1], [0, -18]);
  const frontY = useTransform(scrollProgress, [0, 1], [0, -8]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none hidden lg:block absolute inset-0 overflow-hidden z-10"
    >
      <svg
        viewBox="0 0 1440 820"
        fill="none"
        preserveAspectRatio="xMinYMax slice"
        className="w-full h-full"
      >
        <defs>
          <linearGradient id="hlIceBack" x1="10%" y1="12%" x2="44%" y2="95%">
            <stop offset="0%" style={{ stopColor: "var(--wave-ice-start)" }} stopOpacity="0.88" />
            <stop offset="100%" style={{ stopColor: "var(--wave-ice-end)" }} stopOpacity="0.84" />
          </linearGradient>

          <linearGradient id="hlLightWing" x1="0%" y1="18%" x2="34%" y2="85%">
            <stop offset="0%" style={{ stopColor: "var(--wave-wing-start)" }} stopOpacity="0.95" />
            <stop offset="100%" style={{ stopColor: "var(--wave-wing-end)" }} stopOpacity="0.9" />
          </linearGradient>

          <linearGradient id="hlCeruleanMid" x1="8%" y1="40%" x2="46%" y2="100%">
            <stop offset="0%" style={{ stopColor: "var(--wave-mid-start)" }} stopOpacity="0.94" />
            <stop offset="100%" style={{ stopColor: "var(--wave-mid-end)" }} stopOpacity="0.96" />
          </linearGradient>

          <linearGradient id="hlDeepOcean" x1="0%" y1="55%" x2="44%" y2="100%">
            <stop offset="0%" style={{ stopColor: "var(--wave-deep-start)" }} stopOpacity="0.97" />
            <stop offset="55%" style={{ stopColor: "var(--wave-deep-end)" }} stopOpacity="0.98" />
            <stop offset="100%" style={{ stopColor: "var(--wave-deep-end)" }} stopOpacity="0.99" />
          </linearGradient>
        </defs>

        <motion.g style={{ y: backY }}>
          <path
            d="M -90 860 L -90 250 C -35 145 125 90 265 134 C 398 176 440 340 535 570 C 588 700 632 790 665 860 Z"
            fill="url(#hlIceBack)"
            className="hero-wave-1"
          />
        </motion.g>

        <motion.g style={{ y: midY }}>
          <path
            d="M -60 76 L 225 425 C 292 508 295 612 222 695 L -60 860 Z"
            fill="url(#hlLightWing)"
            className="hero-wave-2"
          />
        </motion.g>

        <motion.g style={{ y: midY }}>
          <path
            d="M -90 860 L -90 485 C 40 425 205 330 345 346 C 478 362 552 498 608 685 L 652 860 Z"
            fill="url(#hlCeruleanMid)"
            className="hero-wave-3"
          />
        </motion.g>

        <motion.g style={{ y: frontY }}>
          <path
            d="M -90 860 L -90 590 C 90 545 258 498 425 578 C 500 614 548 715 580 860 Z"
            fill="url(#hlDeepOcean)"
            className="hero-wave-4"
          />
          <path
            d="M -80 860 L 275 860 C 355 765 415 695 462 645 C 400 615 312 612 204 658 L -80 785 Z"
            style={{ fill: "var(--brand-azure)" }}
            fillOpacity="0.48"
            className="hero-wave-5"
          />
        </motion.g>
      </svg>
    </div>
  );
}

/**
 * Mobile (< lg): Translucent overlapping layered ribbons sweeping across the lower half
 */
export function HeroMobileWaves() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none lg:hidden absolute inset-0 overflow-hidden z-10"
    >
      <svg
        viewBox="0 0 430 820"
        fill="none"
        preserveAspectRatio="xMidYMax slice"
        className="w-full h-full"
      >
        <defs>
          <linearGradient id="mobSkyArch" x1="15%" y1="42%" x2="85%" y2="95%">
            <stop offset="0%" style={{ stopColor: "var(--wave-mob-arch-start)" }} stopOpacity="0.72" />
            <stop offset="100%" style={{ stopColor: "var(--wave-mob-arch-end)" }} stopOpacity="0.88" />
          </linearGradient>

          <linearGradient id="mobLeftWing" x1="0%" y1="36%" x2="60%" y2="78%">
            <stop offset="0%" style={{ stopColor: "var(--wave-mob-wing-start)" }} stopOpacity="0.82" />
            <stop offset="100%" style={{ stopColor: "var(--wave-mob-wing-end)" }} stopOpacity="0.76" />
          </linearGradient>

          <linearGradient id="mobOceanFront" x1="5%" y1="54%" x2="90%" y2="100%">
            <stop offset="0%" style={{ stopColor: "var(--wave-mob-front-start)" }} stopOpacity="0.84" />
            <stop offset="55%" style={{ stopColor: "var(--wave-mob-front-end)" }} stopOpacity="0.9" />
            <stop offset="100%" style={{ stopColor: "var(--wave-mob-front-end)" }} stopOpacity="0.94" />
          </linearGradient>
        </defs>

        <path
          d="M -40 385 L 118 525 C 150 558 136 615 88 640 L -40 680 Z"
          fill="url(#mobLeftWing)"
          className="hero-wave-1"
        />

        <path
          d="M -30 840 L -30 575 C 48 465 170 438 278 498 C 356 542 408 660 465 840 Z"
          fill="url(#mobSkyArch)"
          className="hero-wave-2"
        />

        <path
          d="M -30 840 L -30 595 C 90 542 228 585 358 692 L 465 788 L 465 840 Z"
          fill="url(#mobOceanFront)"
          className="hero-wave-3"
        />
      </svg>
    </div>
  );
}
