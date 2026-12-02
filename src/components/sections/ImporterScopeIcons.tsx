"use client";

import React from "react";

interface ImporterIconProps {
  className?: string;
}

/**
 * 01 — Review Bahan Baku & Fasilitas
 * Supplier ingredient dossier + origin factory under a gleaming verification magnifying glass
 */
function MaterialFacilityReviewIcon({ className }: ImporterIconProps) {
  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="40" cy="42" r="30" fill="#E0F2FE" fillOpacity="0.68" />

      {/* Supplier Compliance Dossier / Clipboard (left) */}
      <g>
        <rect
          x="13"
          y="18"
          width="34"
          height="46"
          rx="4"
          fill="#FFFFFF"
          stroke="#1E293B"
          strokeWidth="1.9"
        />
        <rect
          x="22"
          y="14"
          width="16"
          height="7"
          rx="2"
          fill="#38BDF8"
          stroke="#1E293B"
          strokeWidth="1.7"
        />
        {/* Ingredient lines */}
        <path d="M20 29H40" stroke="#0284C7" strokeWidth="2" strokeLinecap="round" />
        <path d="M20 36H36" stroke="#94A3B8" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M20 43H33" stroke="#94A3B8" strokeWidth="1.8" strokeLinecap="round" />
        {/* Origin plant badge inside dossier */}
        <rect
          x="19"
          y="50"
          width="18"
          height="8"
          rx="2"
          fill="#DCFCE7"
          stroke="#16A34A"
          strokeWidth="1.3"
        />
        <path d="M23 54H33" stroke="#15803D" strokeWidth="1.6" strokeLinecap="round" />
      </g>

      {/* Magnifying Glass Inspecting Materials & Facility (front right) */}
      <g>
        {/* Handle */}
        <path
          d="M58 52L68 62"
          stroke="#F59E0B"
          strokeWidth="5.5"
          strokeLinecap="round"
        />
        <path
          d="M58 52L68 62"
          stroke="#1E293B"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        {/* Lens Outer Rim */}
        <circle
          cx="49"
          cy="43"
          r="14.5"
          fill="#FFFFFF"
          stroke="#1E293B"
          strokeWidth="2"
        />
        {/* Inner Sky Glass */}
        <circle
          cx="49"
          cy="43"
          r="10.5"
          fill="#BAE6FD"
          stroke="#0284C7"
          strokeWidth="1.5"
        />
        {/* Verified Checkmark inside Lens */}
        <path
          d="M44 43L47.5 46.5L54.5 39.2"
          stroke="#16A34A"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>

      {/* Subtle sparkle */}
      <path
        d="M59 17L60.2 20L63.2 21.2L60.2 22.4L59 25.4L57.8 22.4L54.8 21.2L57.8 20L59 17Z"
        fill="#38BDF8"
      />
    </svg>
  );
}

/**
 * 02 — Analisis Risiko & Supply Chain
 * Cross-border cargo ship / shipping container connected along supply chain with risk-shield check
 */
function SupplyChainRiskIcon({ className }: ImporterIconProps) {
  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="40" cy="42" r="30" fill="#FEF3C7" fillOpacity="0.65" />

      {/* Dashed Supply-Chain Flow Path */}
      <path
        d="M21 28C32 16 54 18 59 34"
        stroke="#0284C7"
        strokeWidth="2"
        strokeDasharray="3.5 3"
        strokeLinecap="round"
      />

      {/* Origin Warehouse Crate (top left) */}
      <rect
        x="11"
        y="22"
        width="18"
        height="15"
        rx="2.5"
        fill="#FBBF24"
        stroke="#1E293B"
        strokeWidth="1.8"
      />
      <path d="M20 22V28" stroke="#B45309" strokeWidth="1.7" />
      <path d="M11 28H29" stroke="#B45309" strokeWidth="1.5" />

      {/* Cargo Freight Ship (bottom left-center) */}
      <g>
        {/* Stacked containers on deck */}
        <rect x="19" y="42" width="12" height="9" rx="1.5" fill="#FB7185" stroke="#1E293B" strokeWidth="1.6" />
        <rect x="31" y="42" width="12" height="9" rx="1.5" fill="#38BDF8" stroke="#1E293B" strokeWidth="1.6" />
        <rect x="24" y="34" width="12" height="8" rx="1.5" fill="#34D399" stroke="#1E293B" strokeWidth="1.6" />
        {/* Hull */}
        <path
          d="M11 51H51L46 62H16L11 51Z"
          fill="#0284C7"
          stroke="#1E293B"
          strokeWidth="1.9"
          strokeLinejoin="round"
        />
        {/* Water wave line */}
        <path
          d="M12 65.5C16 63.5 20 67.5 24 65.5C28 63.5 32 67.5 36 65.5C40 63.5 44 67.5 48 65.5"
          stroke="#38BDF8"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </g>

      {/* Risk-Control Shield Badge (front right) */}
      <g>
        <path
          d="M57 34L69 38.5V47.5C69 54 64 59 57 61C50 59 45 54 45 47.5V38.5L57 34Z"
          fill="#10B981"
          stroke="#1E293B"
          strokeWidth="1.9"
          strokeLinejoin="round"
        />
        <path
          d="M52 47.8L55.5 51.3L62.5 43.8"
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
 * 03 — Kategori Produk Impor Wajib 2026
 * Global Earth + Official BPJPH Halal Certificate Seal & Cargo Stamp
 */
function ImportScope2026Icon({ className }: ImporterIconProps) {
  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="40" cy="42" r="30" fill="#DCFCE7" fillOpacity="0.62" />

      {/* Earth Globe (top left-center) */}
      <circle
        cx="32"
        cy="34"
        r="19"
        fill="#38BDF8"
        stroke="#1E293B"
        strokeWidth="1.9"
      />
      {/* Continents */}
      <path
        d="M20 26C24 23 30 24 31 28C32 32 27 35 28 39C29 42 25 45 20 42C16 38 16 30 20 26Z"
        fill="#4ADE80"
        stroke="#1E293B"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M37 22C43 23 47 28 48 34C44 36 40 34 39 30C37 26 35 23 37 22Z"
        fill="#4ADE80"
        stroke="#1E293B"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />

      {/* Official Registration Certificate Card (front bottom-right) */}
      <g>
        <rect
          x="33"
          y="36"
          width="35"
          height="28"
          rx="4"
          fill="#FFFFFF"
          stroke="#1E293B"
          strokeWidth="1.9"
        />
        {/* Header bar on certificate */}
        <path
          d="M33 40C33 37.8 34.8 36 37 36H64C66.2 36 68 37.8 68 40V43H33V40Z"
          fill="#0284C7"
          stroke="#1E293B"
          strokeWidth="1.8"
        />
        <path d="M38 49H52" stroke="#1E293B" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M38 54.5H49" stroke="#94A3B8" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M38 59.5H46" stroke="#94A3B8" strokeWidth="1.6" strokeLinecap="round" />

        {/* Gold-Emerald Official Stamp Seal */}
        <circle
          cx="59"
          cy="55"
          r="8.5"
          fill="#FACC15"
          stroke="#1E293B"
          strokeWidth="1.7"
        />
        <path
          d="M55.5 55L58 57.5L62.8 52.5"
          stroke="#15803D"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>

      {/* Incoming Flight Arc (top right) */}
      <path
        d="M49 17C58 17 65 22 67 30"
        stroke="#0284C7"
        strokeWidth="1.8"
        strokeDasharray="3 2.5"
        strokeLinecap="round"
      />
      <path
        d="M64 26L68 31L63 32"
        stroke="#0284C7"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ImporterScopeIllustration({
  scopeId,
  className = "w-14 h-14",
}: {
  scopeId: string;
  className?: string;
}) {
  switch (scopeId) {
    case "review-bahan-fasilitas":
      return <MaterialFacilityReviewIcon className={className} />;
    case "supply-chain-risiko":
      return <SupplyChainRiskIcon className={className} />;
    case "kategori-impor-2026":
    default:
      return <ImportScope2026Icon className={className} />;
  }
}
