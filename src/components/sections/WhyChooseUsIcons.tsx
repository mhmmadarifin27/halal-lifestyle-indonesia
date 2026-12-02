"use client";

import React from "react";

interface PillarIconProps {
  className?: string;
}

/**
 * 01 — Berpengalaman Lintas Skala
 * UMKM storefront + corporate tower crowned with a gleaming golden trophy & verified star
 */
function ExperienceCrossScaleIcon({ className }: PillarIconProps) {
  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="40" cy="42" r="30" fill="#FEF3C7" fillOpacity="0.65" />

      {/* Corporate Building (back left) */}
      <rect
        x="14"
        y="24"
        width="22"
        height="40"
        rx="2.5"
        fill="#38BDF8"
        stroke="#1E293B"
        strokeWidth="1.9"
      />
      <rect x="18.5" y="30" width="5" height="5" rx="1" fill="#FFFFFF" />
      <rect x="26.5" y="30" width="5" height="5" rx="1" fill="#FFFFFF" />
      <rect x="18.5" y="39" width="5" height="5" rx="1" fill="#FFFFFF" />
      <rect x="26.5" y="39" width="5" height="5" rx="1" fill="#FFFFFF" />
      <rect x="18.5" y="48" width="5" height="5" rx="1" fill="#FFFFFF" />
      <rect x="26.5" y="48" width="5" height="5" rx="1" fill="#FFFFFF" />

      {/* UMKM Storefront (front left) */}
      <rect
        x="10"
        y="46"
        width="22"
        height="18"
        rx="2"
        fill="#FFFFFF"
        stroke="#1E293B"
        strokeWidth="1.8"
      />
      <path
        d="M8.5 46L11 39H31L33.5 46H8.5Z"
        fill="#FB7185"
        stroke="#1E293B"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <rect x="17" y="53" width="8" height="11" rx="1" fill="#FDE68A" stroke="#1E293B" strokeWidth="1.5" />

      {/* Gleaming Golden Experience Trophy (front right) */}
      <g>
        {/* Handles */}
        <path
          d="M41 26C35.5 26 34 32 37.5 36C39 37.8 41.5 38.2 43 38"
          stroke="#1E293B"
          strokeWidth="1.9"
          strokeLinecap="round"
        />
        <path
          d="M63 26C68.5 26 70 32 66.5 36C65 37.8 62.5 38.2 61 38"
          stroke="#1E293B"
          strokeWidth="1.9"
          strokeLinecap="round"
        />
        {/* Cup body */}
        <path
          d="M41 22H63V34C63 40.5 58 45.5 52 45.5C46 45.5 41 40.5 41 34V22Z"
          fill="#FACC15"
          stroke="#1E293B"
          strokeWidth="1.9"
          strokeLinejoin="round"
        />
        {/* Star inside trophy */}
        <path
          d="M52 27.5L53.6 31L57.5 31.4L54.5 33.9L55.4 37.7L52 35.7L48.6 37.7L49.5 33.9L46.5 31.4L50.4 31L52 27.5Z"
          fill="#FFFFFF"
          stroke="#B45309"
          strokeWidth="1.1"
          strokeLinejoin="round"
        />
        {/* Stem & Base */}
        <path
          d="M49 45.5H55V54H49V45.5Z"
          fill="#F59E0B"
          stroke="#1E293B"
          strokeWidth="1.8"
        />
        <rect
          x="42"
          y="54"
          width="20"
          height="5"
          rx="1.5"
          fill="#FDE047"
          stroke="#1E293B"
          strokeWidth="1.8"
        />
        <rect
          x="39"
          y="59"
          width="26"
          height="5"
          rx="2"
          fill="#1E293B"
        />
      </g>

      {/* Sparkle */}
      <path
        d="M52 10L53.2 13L56.2 14.2L53.2 15.4L52 18.4L50.8 15.4L47.8 14.2L50.8 13L52 10Z"
        fill="#F59E0B"
      />
    </svg>
  );
}

/**
 * 02 — Ahli Regulasi & Standar Global
 * Balanced justice scale + verified halal compliance shield
 */
function RegulatoryExpertIcon({ className }: PillarIconProps) {
  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="40" cy="42" r="30" fill="#E0F2FE" fillOpacity="0.65" />

      {/* Legal Scale Pillar */}
      <path d="M36 18V60" stroke="#1E293B" strokeWidth="2.4" strokeLinecap="round" />
      <rect
        x="24"
        y="58"
        width="24"
        height="5.5"
        rx="2.5"
        fill="#0284C7"
        stroke="#1E293B"
        strokeWidth="1.8"
      />
      {/* Top Finial */}
      <circle cx="36" cy="17" r="3.5" fill="#FACC15" stroke="#1E293B" strokeWidth="1.8" />
      {/* Horizontal Beam */}
      <path d="M16 25H56" stroke="#1E293B" strokeWidth="2.2" strokeLinecap="round" />

      {/* Left Pan */}
      <path d="M19 25L13 40H25L19 25Z" stroke="#64748B" strokeWidth="1.5" strokeLinejoin="round" />
      <path
        d="M11 40H27C26.2 44.5 23 47 19 47C15 47 11.8 44.5 11 40Z"
        fill="#FBBF24"
        stroke="#1E293B"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />

      {/* Right Pan */}
      <path d="M53 25L47 40H59L53 25Z" stroke="#64748B" strokeWidth="1.5" strokeLinejoin="round" />
      <path
        d="M45 40H61C60.2 44.5 57 47 53 47C49 47 45.8 44.5 45 40Z"
        fill="#FBBF24"
        stroke="#1E293B"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />

      {/* Official Verified Compliance Shield (front bottom-right) */}
      <g>
        <path
          d="M55 41L67 45.5V54C67 60.5 62 65.5 55 67.5C48 65.5 43 60.5 43 54V45.5L55 41Z"
          fill="#10B981"
          stroke="#1E293B"
          strokeWidth="1.9"
          strokeLinejoin="round"
        />
        <path
          d="M50 54.5L53.5 58L60.5 50.5"
          stroke="#FFFFFF"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  );
}

/**
 * 03 — Cepat & Sistematis
 * Dynamic launching rocket + structured green milestone checklist
 */
function FastSystematicIcon({ className }: PillarIconProps) {
  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="40" cy="42" r="30" fill="#FFE4E6" fillOpacity="0.55" />

      {/* Systematic Checklist Card (left) */}
      <g>
        <rect
          x="12"
          y="22"
          width="30"
          height="40"
          rx="4"
          fill="#FFFFFF"
          stroke="#1E293B"
          strokeWidth="1.9"
        />
        <rect x="20" y="18" width="14" height="6" rx="2" fill="#38BDF8" stroke="#1E293B" strokeWidth="1.7" />
        {/* Checked Row 1 */}
        <path d="M17 32L19 34L22.5 30" stroke="#16A34A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M26 32H36" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />
        {/* Checked Row 2 */}
        <path d="M17 42L19 44L22.5 40" stroke="#16A34A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M26 42H36" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />
        {/* Checked Row 3 */}
        <path d="M17 52L19 54L22.5 50" stroke="#16A34A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M26 52H34" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />
      </g>

      {/* Fast Rocket (angled right) */}
      <g transform="rotate(28 53 38)">
        {/* Flame */}
        <path
          d="M49 54C49 59 53 64 53 64C53 64 57 59 57 54H49Z"
          fill="#F97316"
          stroke="#1E293B"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path d="M51.2 54.5C51.2 57.5 53 60 53 60C53 60 54.8 57.5 54.8 54.5H51.2Z" fill="#FDE047" />
        {/* Fins */}
        <path d="M44 43L38 51L45 50V43Z" fill="#FB7185" stroke="#1E293B" strokeWidth="1.7" strokeLinejoin="round" />
        <path d="M62 43L68 51L61 50V43Z" fill="#FB7185" stroke="#1E293B" strokeWidth="1.7" strokeLinejoin="round" />
        {/* Rocket Body */}
        <path
          d="M53 15C59 21 62 30 62 43V52H44V43C44 30 47 21 53 15Z"
          fill="#FFFFFF"
          stroke="#1E293B"
          strokeWidth="1.9"
          strokeLinejoin="round"
        />
        {/* Nose cone */}
        <path
          d="M53 15C56.8 18.8 59.4 23.5 60.8 29H45.2C46.6 23.5 49.2 18.8 53 15Z"
          fill="#0EA5E9"
          stroke="#1E293B"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        {/* Window */}
        <circle cx="53" cy="38" r="4.2" fill="#BAE6FD" stroke="#1E293B" strokeWidth="1.8" />
      </g>
    </svg>
  );
}

/**
 * 04 — Praktis & Tepat Sasaran
 * Bullseye target with precision arrow + bright lightbulb insight
 */
function PracticalOnTargetIcon({ className }: PillarIconProps) {
  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="40" cy="42" r="30" fill="#DCFCE7" fillOpacity="0.6" />

      {/* Bullseye Target */}
      <circle cx="37" cy="44" r="22" fill="#FB7185" stroke="#1E293B" strokeWidth="1.9" />
      <circle cx="37" cy="44" r="15" fill="#FFFFFF" stroke="#1E293B" strokeWidth="1.7" />
      <circle cx="37" cy="44" r="8.5" fill="#FB7185" stroke="#1E293B" strokeWidth="1.7" />
      <circle cx="37" cy="44" r="3.2" fill="#FDE047" stroke="#1E293B" strokeWidth="1.4" />

      {/* Precision Arrow Hitting Dead Center */}
      <g>
        <path
          d="M38 43L63 18"
          stroke="#0284C7"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M38 43L63 18"
          stroke="#1E293B"
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeOpacity="0.45"
        />
        {/* Arrow Fletching */}
        <path
          d="M56 18H63V25L68 20V13H61L56 18Z"
          fill="#38BDF8"
          stroke="#1E293B"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
      </g>

      {/* Practical Glowing Lightbulb Badge (bottom-right) */}
      <g>
        <circle cx="60" cy="54" r="11" fill="#FDE047" stroke="#1E293B" strokeWidth="1.8" />
        <path
          d="M57 59H63L62 63.5H58L57 59Z"
          fill="#94A3B8"
          stroke="#1E293B"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path
          d="M60 48V53M57 51L60 54L63 51"
          stroke="#B45309"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  );
}

/**
 * 05 — Jangkauan Nasional & Internasional
 * Vibrant Earth globe with orbiting network path & location pins
 */
function GlobalNationalReachIcon({ className }: PillarIconProps) {
  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="40" cy="42" r="30" fill="#E0F2FE" fillOpacity="0.7" />

      {/* Dashed Global Connection Orbit */}
      <ellipse
        cx="40"
        cy="42"
        rx="31"
        ry="12"
        transform="rotate(-22 40 42)"
        stroke="#0284C7"
        strokeWidth="1.8"
        strokeDasharray="3.5 3"
      />

      {/* Earth Globe */}
      <circle cx="40" cy="42" r="21" fill="#38BDF8" stroke="#1E293B" strokeWidth="1.9" />

      {/* Continents / Archipelago */}
      <path
        d="M25 34C29 30 36 31 37 36C38 40 33 43 34 48C35 51 30 55 25 52C21 47 21 39 25 34Z"
        fill="#4ADE80"
        stroke="#1E293B"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M46 28C52 29 57 34 58 41C54 43 50 41 48 37C46 33 43 30 46 28Z"
        fill="#4ADE80"
        stroke="#1E293B"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M44 48C48 46 54 47 56 51C53 56 47 59 42 57C41 53 42 50 44 48Z"
        fill="#22C55E"
        stroke="#1E293B"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />

      {/* Coral Location Pin (top-left) */}
      <g>
        <path
          d="M23 13C18.6 13 15 16.5 15 20.8C15 26.5 23 33.5 23 33.5C23 33.5 31 26.5 31 20.8C31 16.5 27.4 13 23 13Z"
          fill="#FB7185"
          stroke="#1E293B"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <circle cx="23" cy="20.5" r="3" fill="#FFFFFF" stroke="#1E293B" strokeWidth="1.4" />
      </g>

      {/* Gold Location Pin (bottom-right) */}
      <g>
        <path
          d="M61 42C57.7 42 55 44.6 55 47.9C55 52.2 61 57.5 61 57.5C61 57.5 67 52.2 67 47.9C67 44.6 64.3 42 61 42Z"
          fill="#FACC15"
          stroke="#1E293B"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <circle cx="61" cy="47.8" r="2.3" fill="#FFFFFF" stroke="#1E293B" strokeWidth="1.3" />
      </g>
    </svg>
  );
}

export function ValuePillarIllustration({
  pillarId,
  className = "w-14 h-14",
}: {
  pillarId: string;
  className?: string;
}) {
  switch (pillarId) {
    case "berpengalaman":
      return <ExperienceCrossScaleIcon className={className} />;
    case "ahli-regulasi":
      return <RegulatoryExpertIcon className={className} />;
    case "cepat-sistematis":
      return <FastSystematicIcon className={className} />;
    case "praktis":
      return <PracticalOnTargetIcon className={className} />;
    case "jangkauan-luas":
    default:
      return <GlobalNationalReachIcon className={className} />;
  }
}

/**
 * 4 Vibrant Mini Editorial Badges for the Kinetic Benefits Ticker
 * 0: Export & Market Expansion | 1: Consumer Trust | 2: Global Competitiveness | 3: 2026 Compliance
 */
export function BenefitTickerIcon({
  index,
  className = "w-8 h-8",
}: {
  index: number;
  className?: string;
}) {
  switch (index % 4) {
    case 0:
      // Export & National Market Growth (Globe + Rising Growth Arrow)
      return (
        <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
          <circle cx="19" cy="21" r="13" fill="#38BDF8" stroke="#FFFFFF" strokeWidth="1.8" />
          <path
            d="M11 17C14 14.5 18 15.5 18.5 18.5C19 21 16 23 16.5 26C17 28.5 14 30 11 28C8.5 25 8.5 19.5 11 17Z"
            fill="#4ADE80"
          />
          <path
            d="M23 13C27 14 30 17.5 30 22C27.5 23 25 21.5 24 19C23 16.5 21.5 14 23 13Z"
            fill="#4ADE80"
          />
          <path
            d="M22 14L33 6M33 6H26.5M33 6V12.5"
            stroke="#FDE047"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 1:
      // Consumer Trust (Emerald Shield + Heart/Check Glow)
      return (
        <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
          <path
            d="M20 5L33 9.8V19.2C33 26.8 27.5 32.8 20 35.2C12.5 32.8 7 26.8 7 19.2V9.8L20 5Z"
            fill="#10B981"
            stroke="#FFFFFF"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M14.5 19.8L18.4 23.7L26.2 15.6"
            stroke="#FFFFFF"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="31.5" cy="9" r="3" fill="#FDE047" />
        </svg>
      );
    case 2:
      // Global Competitiveness (Gleaming Golden Trophy Star)
      return (
        <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
          <path
            d="M11 11H29V19C29 24 25 28 20 28C15 28 11 24 11 19V11Z"
            fill="#FACC15"
            stroke="#FFFFFF"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M11 13.5C7 13.5 6 18 8.5 20.5C9.5 21.5 11 21.8 12 21.8"
            stroke="#FDE68A"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M29 13.5C33 13.5 34 18 31.5 20.5C30.5 21.5 29 21.8 28 21.8"
            stroke="#FDE68A"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path d="M17.5 28H22.5V33H17.5V28Z" fill="#F59E0B" />
          <rect x="13" y="32" width="14" height="3.5" rx="1.5" fill="#FFFFFF" />
          <path
            d="M20 14.2L21.3 17L24.4 17.4L22.1 19.4L22.7 22.4L20 20.8L17.3 22.4L17.9 19.4L15.6 17.4L18.7 17L20 14.2Z"
            fill="#FFFFFF"
          />
        </svg>
      );
    case 3:
    default:
      // 2026 Regulatory Compliance (Official Starburst Seal)
      return (
        <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
          <path
            d="M20 4L24.2 7.5L29.6 7.4L31.4 12.6L36 15.6L34.5 20.8L36 26L31.4 29L29.6 34.2L24.2 34.1L20 37.6L15.8 34.1L10.4 34.2L8.6 29L4 26L5.5 20.8L4 15.6L8.6 12.6L10.4 7.4L15.8 7.5L20 4Z"
            fill="#38BDF8"
            stroke="#FFFFFF"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <circle cx="20" cy="20.8" r="9.5" fill="#0369A1" />
          <path
            d="M15.6 20.8L18.6 23.8L24.8 17.6"
            stroke="#FDE047"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
}
