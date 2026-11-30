"use client";

import React from "react";

interface IconProps {
  className?: string;
}

/**
 * 01 — Makanan & Minuman
 * Noodle bowl with chopsticks + rising steam, iced drink cup with straw, and rice bowl
 */
function FoodBeverageIllustration({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 84 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Subtle soft backdrop blob */}
      <circle cx="42" cy="44" r="30" fill="#E0F2FE" fillOpacity="0.6" />

      {/* Rising steam lines (animated softly) */}
      <g className="reg-steam">
        <path
          d="M21 26C19.5 23 22.5 20.5 21 17.5"
          stroke="#64748B"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
        <path
          d="M28 24.5C26.5 21.5 29.5 19 28 16"
          stroke="#64748B"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
        <path
          d="M35 26C33.5 23 36.5 20.5 35 17.5"
          stroke="#64748B"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
      </g>

      {/* Iced Beverage Cup (back right) */}
      <g>
        {/* Straw */}
        <path
          d="M65 25L68 12L74 10"
          stroke="#EF4444"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Cup body */}
        <path
          d="M53 26H71L68.5 54H55.5L53 26Z"
          fill="#FDE68A"
          stroke="#1E293B"
          strokeWidth="1.9"
          strokeLinejoin="round"
        />
        {/* Liquid fill */}
        <path
          d="M54 33H70L68.5 54H55.5L54 33Z"
          fill="#F59E0B"
          stroke="#1E293B"
          strokeWidth="1.9"
          strokeLinejoin="round"
        />
        {/* Cup lid */}
        <rect
          x="51"
          y="22"
          width="22"
          height="4.5"
          rx="2"
          fill="#FFFFFF"
          stroke="#1E293B"
          strokeWidth="1.9"
        />
        {/* Shine stripe */}
        <path
          d="M58 38L58.8 49"
          stroke="#FEF3C7"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </g>

      {/* Noodle Bowl (left) */}
      <g>
        {/* Chopsticks */}
        <path
          d="M28 38L44 18"
          stroke="#D97706"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M33 39L48 21"
          stroke="#B45309"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        {/* Wavy noodles pile */}
        <path
          d="M12 41C14 34 21 32 28 33C35 32 42 35 44 41H12Z"
          fill="#FCD34D"
          stroke="#1E293B"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path
          d="M17 38C20 36 23 39 26 37C29 35 33 38 37 36"
          stroke="#B45309"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        {/* Garnish egg / scallion */}
        <circle
          cx="20"
          cy="36.5"
          r="2.4"
          fill="#22C55E"
          stroke="#1E293B"
          strokeWidth="1.4"
        />
        {/* Bowl outer body */}
        <path
          d="M10 41H46C45.5 52.5 38.5 59.5 28 59.5C17.5 59.5 10.5 52.5 10 41Z"
          fill="#F97316"
          stroke="#1E293B"
          strokeWidth="1.9"
          strokeLinejoin="round"
        />
        {/* Decorative band */}
        <path
          d="M12 46.5H44"
          stroke="#FFEDD5"
          strokeWidth="2"
          strokeLinecap="round"
        />
        {/* Bowl foot */}
        <path
          d="M21 59.5H35L36.5 63.5H19.5L21 59.5Z"
          fill="#EA580C"
          stroke="#1E293B"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      </g>

      {/* Rice & Veggies Small Bowl (front right) */}
      <g>
        {/* Fluffy rice mound */}
        <path
          d="M42 54C43.5 46.5 50 43.5 57.5 43.5C65 43.5 71 46.5 72.5 54H42Z"
          fill="#FFFFFF"
          stroke="#1E293B"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        {/* Herbs / veggie dots on rice */}
        <circle cx="53" cy="49" r="1.5" fill="#16A34A" />
        <circle cx="59" cy="47.5" r="1.4" fill="#EF4444" />
        <circle cx="63.5" cy="50" r="1.5" fill="#16A34A" />
        {/* Green bowl */}
        <path
          d="M40 54H74.5C73.5 62.5 67 67.5 57.25 67.5C47.5 67.5 41 62.5 40 54Z"
          fill="#22C55E"
          stroke="#1E293B"
          strokeWidth="1.9"
          strokeLinejoin="round"
        />
        <path
          d="M50 67.5H64.5L65.5 70.5H49L50 67.5Z"
          fill="#15803D"
          stroke="#1E293B"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  );
}

/**
 * 02 — Kosmetik & Perawatan Tubuh
 * Skincare pump bottle, moisturizer jar, lipstick, and cosmetic applicator
 */
function CosmeticsIllustration({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 84 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="43" cy="43" r="30" fill="#FCE7F3" fillOpacity="0.55" />

      {/* Skincare Pump Bottle (left) */}
      <g>
        {/* Dispenser pump head */}
        <path
          d="M23 19V14.5H31L34 17.5"
          stroke="#1E293B"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect
          x="19.5"
          y="19"
          width="7"
          height="5"
          rx="1"
          fill="#E2E8F0"
          stroke="#1E293B"
          strokeWidth="1.8"
        />
        {/* Bottle shoulders & body */}
        <path
          d="M15 31C15 26.5 18.2 24 23 24C27.8 24 31 26.5 31 31V63C31 65.2 29.2 67 27 67H19C16.8 67 15 65.2 15 63V31Z"
          fill="#38BDF8"
          stroke="#1E293B"
          strokeWidth="1.9"
        />
        {/* Label */}
        <rect
          x="17.5"
          y="36"
          width="11"
          height="19"
          rx="2"
          fill="#FFFFFF"
          stroke="#1E293B"
          strokeWidth="1.5"
        />
        <path d="M20 42H26" stroke="#0284C7" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M20 46.5H24.5" stroke="#94A3B8" strokeWidth="1.5" strokeLinecap="round" />
      </g>

      {/* Mascara / Serum Wand (back right) */}
      <g>
        <rect
          x="61"
          y="21"
          width="6"
          height="16"
          rx="2"
          fill="#334155"
          stroke="#1E293B"
          strokeWidth="1.8"
        />
        <rect
          x="60"
          y="37"
          width="8"
          height="28"
          rx="2.5"
          fill="#F472B6"
          stroke="#1E293B"
          strokeWidth="1.9"
        />
        <path d="M64 43V57" stroke="#FDF2F8" strokeWidth="1.8" strokeLinecap="round" />
      </g>

      {/* Lipstick (middle-right) */}
      <g>
        {/* Coral bullet */}
        <path
          d="M47 30C47 26.5 50.5 23.5 54 24.5V36H47V30Z"
          fill="#FB7185"
          stroke="#1E293B"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        {/* Gold collar */}
        <rect
          x="45.5"
          y="36"
          width="10"
          height="8"
          rx="1"
          fill="#FDE047"
          stroke="#1E293B"
          strokeWidth="1.8"
        />
        {/* Dark base */}
        <rect
          x="44.5"
          y="44"
          width="12"
          height="22"
          rx="2"
          fill="#1E293B"
          stroke="#1E293B"
          strokeWidth="1.8"
        />
        <path d="M48 48V61" stroke="#64748B" strokeWidth="1.5" strokeLinecap="round" />
      </g>

      {/* Skincare Cream Jar (front center) */}
      <g>
        <rect
          x="25"
          y="49"
          width="24"
          height="5.5"
          rx="2"
          fill="#FFFFFF"
          stroke="#1E293B"
          strokeWidth="1.8"
        />
        <path
          d="M26.5 54.5H47.5V63.5C47.5 65.5 45.8 67 43.8 67H30.2C28.2 67 26.5 65.5 26.5 63.5V54.5Z"
          fill="#F9A8D4"
          stroke="#1E293B"
          strokeWidth="1.9"
        />
        <rect
          x="31"
          y="58.5"
          width="12"
          height="4.5"
          rx="1.5"
          fill="#FFFFFF"
          fillOpacity="0.9"
        />
      </g>

      {/* Tiny sparkle accent */}
      <path
        d="M41 16L42.3 19.2L45.5 20.5L42.3 21.8L41 25L39.7 21.8L36.5 20.5L39.7 19.2L41 16Z"
        fill="#38BDF8"
      />
    </svg>
  );
}

/**
 * 03 — Obat Tradisional & Suplemen
 * Capsules, vitamin tablet, and lush green herbal leaves
 */
function MedicineSupplementsIllustration({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 84 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="42" cy="42" r="29" fill="#DCFCE7" fillOpacity="0.65" />

      {/* Back right herbal leaf */}
      <g>
        <path
          d="M47 46C47 30 57 19 70 19C70 33 61 45 47 46Z"
          fill="#4ADE80"
          stroke="#1E293B"
          strokeWidth="1.9"
          strokeLinejoin="round"
        />
        <path
          d="M47 46C53 38 60 30 67 22"
          stroke="#15803D"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
      </g>

      {/* Bottom herbal leaf */}
      <g>
        <path
          d="M43 64C53 66 66 60 70 48C57 46 47 52 43 64Z"
          fill="#22C55E"
          stroke="#1E293B"
          strokeWidth="1.9"
          strokeLinejoin="round"
        />
        <path
          d="M45 62C53 59 60 55 66 50"
          stroke="#14532D"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </g>

      {/* Diagonal Coral & Gold Capsule (top left) */}
      <g transform="rotate(-38 30 33)">
        <rect
          x="15"
          y="25.5"
          width="30"
          height="15"
          rx="7.5"
          fill="#FACC15"
          stroke="#1E293B"
          strokeWidth="1.9"
        />
        <path
          d="M30 25.5H37.5C41.64 25.5 45 28.86 45 33C45 37.14 41.64 40.5 37.5 40.5H30V25.5Z"
          fill="#F97316"
          stroke="#1E293B"
          strokeWidth="1.9"
        />
        <path
          d="M21 30H27"
          stroke="#FEF9C3"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </g>

      {/* Diagonal Emerald & White Capsule (lower left) */}
      <g transform="rotate(34 32 54)">
        <rect
          x="17"
          y="47"
          width="30"
          height="14"
          rx="7"
          fill="#FFFFFF"
          stroke="#1E293B"
          strokeWidth="1.9"
        />
        <path
          d="M17 54C17 50.13 20.13 47 24 47H32V61H24C20.13 61 17 57.87 17 54Z"
          fill="#10B981"
          stroke="#1E293B"
          strokeWidth="1.9"
        />
        <path
          d="M22.5 51.2H29"
          stroke="#D1FAE5"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </g>

      {/* Round Vitamin Tablet */}
      <g>
        <circle
          cx="52"
          cy="45"
          r="9"
          fill="#FDE047"
          stroke="#1E293B"
          strokeWidth="1.9"
        />
        <path
          d="M46.5 45H57.5"
          stroke="#CA8A04"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
        <circle cx="49" cy="41.5" r="1.4" fill="#FEF9C3" />
      </g>
    </svg>
  );
}

/**
 * 04 — Produk Kimiawi, Biologi & Rekayasa Genetik
 * Bubbling Erlenmeyer lab flask + vibrant DNA double helix
 */
function ChemicalBioIllustration({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 84 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="42" cy="43" r="30" fill="#E0F2FE" fillOpacity="0.6" />

      {/* Floating Lab Bubbles */}
      <g className="reg-bubbles">
        <circle cx="24" cy="17" r="2.8" fill="#38BDF8" stroke="#1E293B" strokeWidth="1.5" />
        <circle cx="31" cy="12.5" r="2" fill="#34D399" stroke="#1E293B" strokeWidth="1.4" />
        <circle cx="33" cy="21" r="1.7" fill="#67E8F9" />
      </g>

      {/* Erlenmeyer Flask (left) */}
      <g>
        {/* Neck rim */}
        <rect
          x="21"
          y="23"
          width="14"
          height="4.2"
          rx="2"
          fill="#E2E8F0"
          stroke="#1E293B"
          strokeWidth="1.8"
        />
        {/* Glass body */}
        <path
          d="M24 27.2V37L12.5 59.5C11.2 62 13 65 15.8 65H40.2C43 65 44.8 62 43.5 59.5L32 37V27.2H24Z"
          fill="#FFFFFF"
          stroke="#1E293B"
          strokeWidth="1.9"
          strokeLinejoin="round"
        />
        {/* Green chemical liquid */}
        <path
          d="M19 47.5H37L43.2 59.5C44.4 61.8 42.7 65 40 65H16C13.3 65 11.6 61.8 12.8 59.5L19 47.5Z"
          fill="#34D399"
          stroke="#1E293B"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        {/* Internal liquid bubbles */}
        <circle cx="23" cy="57.5" r="2.3" fill="#A7F3D0" />
        <circle cx="32.5" cy="54.5" r="1.8" fill="#A7F3D0" />
        <circle cx="28.5" cy="60.5" r="1.4" fill="#ECFDF5" />
        {/* Measurement marks */}
        <path d="M24.5 39H28" stroke="#94A3B8" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M22.5 43H26.5" stroke="#94A3B8" strokeWidth="1.5" strokeLinecap="round" />
      </g>

      {/* DNA Double Helix (right) */}
      <g>
        {/* Horizontal Base-Pair Rungs */}
        <path d="M51 22H67" stroke="#F43F5E" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M53.5 29H64.5" stroke="#F59E0B" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M53.5 43H64.5" stroke="#10B981" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M51 50H67" stroke="#0EA5E9" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M53.5 57H64.5" stroke="#8B5CF6" strokeWidth="2.4" strokeLinecap="round" />

        {/* Left-to-right sine strand 1 */}
        <path
          d="M49 16C49 27 69 30 69 40C69 50 49 53 49 64"
          stroke="#0284C7"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <path
          d="M49 16C49 27 69 30 69 40C69 50 49 53 49 64"
          stroke="#1E293B"
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeOpacity="0.45"
        />

        {/* Right-to-left sine strand 2 */}
        <path
          d="M69 16C69 27 49 30 49 40C49 50 69 53 69 64"
          stroke="#EF4444"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <path
          d="M69 16C69 27 49 30 49 40C49 50 69 53 69 64"
          stroke="#1E293B"
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeOpacity="0.45"
        />
      </g>
    </svg>
  );
}

/**
 * 05 — Barang Gunaan Tertentu
 * Apparel / shirts, accessories, and woven household/packaging goods
 */
function ConsumerGoodsIllustration({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 84 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="42" cy="43" r="30" fill="#FEF3C7" fillOpacity="0.6" />

      {/* Coral T-Shirt / Apparel (back left) */}
      <g>
        <path
          d="M17 22L24 19C25.5 21.5 29.5 21.5 31 19L38 22L43 31L37 34.5L35 30.5V51H20V30.5L18 34.5L12 31L17 22Z"
          fill="#FB7185"
          stroke="#1E293B"
          strokeWidth="1.9"
          strokeLinejoin="round"
        />
        {/* Collar accent */}
        <path
          d="M24 19.5C25.5 22.5 29.5 22.5 31 19.5"
          stroke="#1E293B"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
      </g>

      {/* Sky-Blue Collared Shirt (right) */}
      <g>
        <path
          d="M46 21L53.5 18C55.5 20.5 59.5 20.5 61.5 18L69 21L75 33L69 36.5L66.5 31.5V52H48.5V31.5L46 36.5L40 33L46 21Z"
          fill="#38BDF8"
          stroke="#1E293B"
          strokeWidth="1.9"
          strokeLinejoin="round"
        />
        {/* Button placket */}
        <path d="M57.5 21.5V48" stroke="#1E293B" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="62" cy="31" r="1.4" fill="#FFFFFF" />
        {/* Pocket */}
        <rect
          x="60"
          y="30"
          width="4.5"
          height="5"
          rx="1"
          fill="#E0F2FE"
          stroke="#1E293B"
          strokeWidth="1.4"
        />
      </g>

      {/* Accessories / Cap / Pouch (front left) */}
      <g>
        <path
          d="M16 54C16 46.5 21.8 42 29 42C36.2 42 42 46.5 42 54V62C42 64.2 40.2 66 38 66H20C17.8 66 16 64.2 16 62V54Z"
          fill="#1D4ED8"
          stroke="#1E293B"
          strokeWidth="1.9"
        />
        <path
          d="M23 43V39.5C23 37 25.5 35.5 29 35.5C32.5 35.5 35 37 35 39.5V43"
          stroke="#1E293B"
          strokeWidth="1.9"
          strokeLinecap="round"
        />
        <rect
          x="23"
          y="51"
          width="12"
          height="7"
          rx="2"
          fill="#93C5FD"
          stroke="#1E293B"
          strokeWidth="1.5"
        />
      </g>

      {/* Woven Household Basket / Food Packaging (front right) */}
      <g>
        <path
          d="M42 49H71L68 65.5C67.7 66.8 66.5 67.8 65.2 67.8H47.8C46.5 67.8 45.3 66.8 45 65.5L42 49Z"
          fill="#FBBF24"
          stroke="#1E293B"
          strokeWidth="1.9"
          strokeLinejoin="round"
        />
        <rect
          x="40"
          y="45"
          width="33"
          height="5"
          rx="2"
          fill="#F59E0B"
          stroke="#1E293B"
          strokeWidth="1.8"
        />
        {/* Basket weave lines */}
        <path d="M47 55H66" stroke="#B45309" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M48.5 61H64.5" stroke="#B45309" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M52 50.5V66.5" stroke="#B45309" strokeWidth="1.4" strokeLinecap="round" />
        <path d="M61 50.5V66.5" stroke="#B45309" strokeWidth="1.4" strokeLinecap="round" />
      </g>
    </svg>
  );
}

/**
 * 06 — Produk Konsumsi Harian
 * Brimming kraft grocery bag with baguette, leafy greens, milk carton & daily goods
 */
function DailyConsumerIllustration({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 84 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="43" cy="43" r="30" fill="#ECFCCB" fillOpacity="0.6" />

      {/* Baguette peeking left */}
      <g>
        <path
          d="M24 38L16 20C14.5 16.5 17 13.5 20.5 14C23.5 14.5 25.5 17 27 20L33 38H24Z"
          fill="#F59E0B"
          stroke="#1E293B"
          strokeWidth="1.9"
          strokeLinejoin="round"
        />
        <path d="M19.5 21L23.5 19.5" stroke="#92400E" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M21.5 26.5L25.5 25" stroke="#92400E" strokeWidth="1.6" strokeLinecap="round" />
      </g>

      {/* Leafy Greens peeking center */}
      <g>
        <path
          d="M32 38C29 29 33 21 39 21C43 21 46 25 46 31C49 26 54 27 55 32C56 35 54 38 52 38H32Z"
          fill="#22C55E"
          stroke="#1E293B"
          strokeWidth="1.9"
          strokeLinejoin="round"
        />
        <path d="M39 26V36" stroke="#15803D" strokeWidth="1.6" strokeLinecap="round" />
      </g>

      {/* Milk / Daily Carton peeking right */}
      <g>
        <path
          d="M52 24L59 17L66 24V39H52V24Z"
          fill="#38BDF8"
          stroke="#1E293B"
          strokeWidth="1.9"
          strokeLinejoin="round"
        />
        <path d="M52 24H66" stroke="#1E293B" strokeWidth="1.6" />
        <rect x="55" y="28" width="8" height="6" rx="1" fill="#FFFFFF" />
      </g>

      {/* Kraft Paper Grocery Bag (front center) */}
      <g>
        <path
          d="M21 36H64L61 66.5C60.8 68.5 59.1 70 57.1 70H27.9C25.9 70 24.2 68.5 24 66.5L21 36Z"
          fill="#FDBA74"
          stroke="#1E293B"
          strokeWidth="1.9"
          strokeLinejoin="round"
        />
        {/* Zig-zag folded bag rim accent */}
        <path
          d="M21 36L26 40L31 36L36 40L41 36L46 40L51 36L56 40L64 36"
          stroke="#1E293B"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        {/* Bag front emblem */}
        <circle
          cx="42.5"
          cy="54"
          r="6.5"
          fill="#FFFFFF"
          fillOpacity="0.88"
          stroke="#EA580C"
          strokeWidth="1.5"
        />
        <path
          d="M39.5 54L41.6 56.2L45.8 51.8"
          stroke="#16A34A"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>

      {/* Small Red Household Bottle (front left) */}
      <g>
        <rect
          x="14.5"
          y="46"
          width="5"
          height="4"
          rx="1"
          fill="#FFFFFF"
          stroke="#1E293B"
          strokeWidth="1.6"
        />
        <rect
          x="12"
          y="50"
          width="10"
          height="19.5"
          rx="3"
          fill="#EF4444"
          stroke="#1E293B"
          strokeWidth="1.8"
        />
        <rect x="14" y="55" width="6" height="7" rx="1" fill="#FEF2F2" />
      </g>
    </svg>
  );
}

export function RegulatoryCategoryIllustration({
  categoryId,
  className = "w-16 h-16",
}: {
  categoryId: string;
  className?: string;
}) {
  switch (categoryId) {
    case "makanan-minuman":
      return <FoodBeverageIllustration className={className} />;
    case "kosmetik":
      return <CosmeticsIllustration className={className} />;
    case "obat-suplemen":
      return <MedicineSupplementsIllustration className={className} />;
    case "kimia-biologi":
      return <ChemicalBioIllustration className={className} />;
    case "barang-gunaan":
      return <ConsumerGoodsIllustration className={className} />;
    case "konsumsi-harian":
    default:
      return <DailyConsumerIllustration className={className} />;
  }
}

/**
 * Custom Glossy Thinking Face Emoji SVG (cross-platform crispness inside speech bubble)
 */
export function ThinkingEmojiSvg({ className = "w-8 h-8" }: IconProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="thinkFaceGrad" cx="38%" cy="30%" r="68%">
          <stop offset="0%" stopColor="#FFF07C" />
          <stop offset="55%" stopColor="#FACC15" />
          <stop offset="100%" stopColor="#EA8C00" />
        </radialGradient>
        <linearGradient id="thinkHandGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FDE047" />
          <stop offset="100%" stopColor="#D97706" />
        </linearGradient>
      </defs>

      {/* Main face sphere */}
      <circle
        cx="24"
        cy="22"
        r="19"
        fill="url(#thinkFaceGrad)"
        stroke="#B45309"
        strokeWidth="1.2"
      />
      {/* Top glossy highlight */}
      <ellipse
        cx="18"
        cy="12"
        rx="7.5"
        ry="3.6"
        transform="rotate(-18 18 12)"
        fill="#FFFFFF"
        fillOpacity="0.38"
      />

      {/* Curious asymmetrical eyebrows */}
      <path
        d="M12.5 14.5C14.8 11.8 18.2 11.5 20.5 13.2"
        stroke="#78350F"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      <path
        d="M27.5 15.2C30 14 33 14.5 35.2 16.5"
        stroke="#78350F"
        strokeWidth="2.1"
        strokeLinecap="round"
      />

      {/* Eyes gazing slightly upward/sideways */}
      <ellipse cx="17.5" cy="19.8" rx="2.3" ry="2.7" fill="#451A03" />
      <circle cx="16.9" cy="18.8" r="0.8" fill="#FFFFFF" />
      <ellipse cx="30.2" cy="20.4" rx="2.3" ry="2.5" fill="#451A03" />
      <circle cx="29.6" cy="19.5" r="0.8" fill="#FFFFFF" />

      {/* Inquisitive slanted mouth */}
      <path
        d="M19.5 29.2C22.4 27.6 26.8 27.5 29.8 29.5"
        stroke="#78350F"
        strokeWidth="2.2"
        strokeLinecap="round"
      />

      {/* Thinking hand resting under chin */}
      <path
        d="M11 35.5C9.5 34.5 9.8 32 12 31.8L21.5 32.5C23.4 32.6 24.4 34 24 35.6L22.5 41.2C21.8 43.4 19.6 44.6 17.2 44.3L12.6 43.4C10.5 42.9 9.2 40.9 9.7 38.8L11 35.5Z"
        fill="url(#thinkHandGrad)"
        stroke="#92400E"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      {/* Thumb resting up along jaw */}
      <path
        d="M12.2 32.5L13.5 26.5C13.9 24.8 16.5 25.1 16.5 27L16.2 32.6"
        fill="url(#thinkHandGrad)"
        stroke="#92400E"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Finger folds */}
      <path d="M16.5 36.2H21.2" stroke="#92400E" strokeWidth="1.3" strokeLinecap="round" />
      <path d="M16 39.2H20.4" stroke="#92400E" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}
