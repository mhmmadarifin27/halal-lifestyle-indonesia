import React from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  inverted?: boolean;
  transparentHero?: boolean;
  compact?: boolean;
  eager?: boolean;
  className?: string;
}

/**
 * Pure typography "Halal Lifestyle Indonesia" paired with crisp HL monogram
 * Pure Logo Sky-Blue (#98D4E4 / #0370A9) + White identity (zero dark navy)
 */
export function BrandLogo({
  inverted = false,
  transparentHero = false,
  compact = false,
  eager = false,
  className,
}: BrandLogoProps) {
  const isLightText = transparentHero || inverted;

  return (
    <div className={cn("flex items-center gap-2.5 sm:gap-3 select-none", className)}>
      {transparentHero ? (
        <div className="relative w-9 h-9 sm:w-10 sm:h-10 shrink-0 transition-transform duration-200 group-hover:scale-105">
          <Image
            src="/images/brand/logo-white.png"
            alt="Logo HL"
            fill
            loading={eager ? "eager" : "lazy"}
            sizes="40px"
            className="object-contain drop-shadow-[0_2px_8px_rgba(0,0,0,0.28)]"
          />
        </div>
      ) : (
        <div
          className={cn(
            "relative flex items-center justify-center rounded-xl shrink-0 transition-all duration-200 group-hover:scale-[1.04] bg-brand-sky",
            compact ? "w-8 h-8 sm:w-9 sm:h-9" : "w-9 h-9 sm:w-10 sm:h-10",
            inverted
              ? "ring-1 ring-white/40"
              : "ring-1 ring-brand-sky/90 shadow-xs"
          )}
        >
          <div className="relative w-6 h-6 sm:w-7 sm:h-7">
            <Image
              src="/images/brand/logo-white.png"
              alt="Logo HL"
              fill
              loading={eager ? "eager" : "lazy"}
              sizes="28px"
              className="object-contain"
            />
          </div>
        </div>
      )}

      <span
        className={cn(
          "font-bold tracking-[-0.02em] leading-none font-[family-name:var(--font-heading)] antialiased",
          compact ? "text-[15px] sm:text-[16px]" : "text-[16px] sm:text-[18px]",
          isLightText
            ? "text-white drop-shadow-[0_1px_6px_rgba(0,0,0,0.28)]"
            : "text-[#1E293B]"
        )}
      >
        Halal Lifestyle Indonesia
      </span>
    </div>
  );
}
