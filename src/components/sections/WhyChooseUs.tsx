"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { GLOBAL_BENEFITS, VALUE_PILLARS } from "@/data/companyData";
import {
  CORPORATE_EASE,
  TAB_SPRING,
  VIEWPORT_CONFIG,
  fadeUpVariant,
} from "@/lib/motion";
import { ValuePillarIllustration } from "@/components/sections/WhyChooseUsIcons";

const PILLAR_AUTO_MS = 4500;

/**
 * Editorial Sticky-Split Value Manifesto — "Mengapa Memilih PT Halal Lifestyle Indonesia?"
 * Desktop: Sticky left intro + vertical hairline pillar manifesto & 4-column impact bar.
 * Mobile: Open non-boxy editorial number-tab spotlight (01–05) with swipe & auto-progress + seamless GPU benefits marquee.
 */
export function WhyChooseUs() {
  const { locale } = useLanguage();
  const [hoveredIdx, setHoveredIdx] = useState<number>(0);
  const [mobileIdx, setMobileIdx] = useState<number>(0);
  const [mobilePaused, setMobilePaused] = useState<boolean>(false);

  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);
  const resumeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const benefits = GLOBAL_BENEFITS[locale];
  const activePillar = VALUE_PILLARS[mobileIdx];

  const scheduleResume = useCallback((delay = 4200) => {
    if (resumeTimerRef.current) {
      clearTimeout(resumeTimerRef.current);
    }
    resumeTimerRef.current = setTimeout(() => {
      setMobilePaused(false);
      resumeTimerRef.current = null;
    }, delay);
  }, []);

  useEffect(() => {
    if (mobilePaused) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const timer = setInterval(() => {
      setMobileIdx((prev) => (prev + 1) % VALUE_PILLARS.length);
    }, PILLAR_AUTO_MS);

    return () => clearInterval(timer);
  }, [mobilePaused]);

  useEffect(() => {
    return () => {
      if (resumeTimerRef.current) {
        clearTimeout(resumeTimerRef.current);
      }
    };
  }, []);

  const selectMobilePillar = (idx: number) => {
    setMobileIdx(idx);
    setMobilePaused(true);
    scheduleResume(4800);
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    const touch = e.touches[0];
    if (!touch) return;
    touchStartX.current = touch.clientX;
    touchStartY.current = touch.clientY;
    setMobilePaused(true);
    scheduleResume(4200);
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    const startX = touchStartX.current;
    const startY = touchStartY.current;
    touchStartX.current = null;
    touchStartY.current = null;

    const touch = e.changedTouches[0];
    if (startX !== null && startY !== null && touch) {
      const dx = touch.clientX - startX;
      const dy = touch.clientY - startY;
      if (Math.abs(dx) > 36 && Math.abs(dx) > Math.abs(dy) * 1.1) {
        if (dx < 0) {
          setMobileIdx((prev) => (prev + 1) % VALUE_PILLARS.length);
        } else {
          setMobileIdx(
            (prev) => (prev - 1 + VALUE_PILLARS.length) % VALUE_PILLARS.length
          );
        }
      }
    }
    scheduleResume(3600);
  };

  return (
    <section className="bg-brand-sky-mist bg-topo-sky border-t border-slate-200/80 transition-colors duration-300">
      {/* Main Sticky-Split Architectural Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-16 items-start">
          {/* Left Sticky Editorial Column (5 cols) */}
          <motion.div
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
            className="lg:col-span-5 lg:sticky lg:top-28 space-y-5 sm:space-y-6"
          >
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-azure">
              {locale === "id" ? "Keunggulan Kami" : "Our Distinction"}
            </p>

            <h2 className="text-[26px] sm:text-[36px] lg:text-[42px] font-bold text-[#1E293B] leading-[1.12] tracking-[-0.025em]">
              {locale === "id"
                ? "Mengapa Memilih PT Halal Lifestyle Indonesia?"
                : "Why Choose PT Halal Lifestyle Indonesia?"}
            </h2>

            <p className="text-[15px] sm:text-[15.5px] text-[#334155] leading-relaxed">
              {locale === "id"
                ? "Kami memastikan Anda tidak sekadar mendapatkan sertifikat, tetapi juga membangun sistem halal yang kuat dan siap memasuki pasar halal global."
                : "We ensure you do not merely obtain a certificate — you build a lasting halal compliance foundation ready for global markets."}
            </p>

            {/* Clean Editorial Photo Anchor */}
            <div className="relative aspect-[3/2] w-full rounded-xl overflow-hidden shadow-md">
              <Image
                src="/images/certificates/workshop-bpjph.jpg"
                alt="Workshop Halal Lifestyle Untuk Umat — PT Halal Lifestyle Indonesia"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-sky-deep/75 via-transparent to-transparent" />
              <p className="absolute bottom-3.5 left-4 right-4 text-xs font-semibold text-white/95 tracking-wide">
                {locale === "id"
                  ? "Selaras standar resmi BPJPH Republik Indonesia"
                  : "Aligned with official BPJPH Indonesia standards"}
              </p>
            </div>

            <div className="hidden lg:block pt-1">
              <Link
                href="/profil/tentang"
                className="group inline-flex items-center gap-2 text-sm font-bold text-[#1E293B] hover:text-brand-azure transition-colors"
              >
                <span className="link-underline">
                  {locale === "id"
                    ? "Baca Profil Lengkap Tentang Kami"
                    : "Read Full About Us Profile"}
                </span>
                <ArrowRight className="w-4 h-4 text-brand-azure transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </motion.div>

          {/* Mobile (< lg): Open Non-Boxy Editorial Illustration-Tab Spotlight */}
          <div className="lg:hidden pt-1">
            {/* Illustrated Selector Rail */}
            <div
              role="tablist"
              aria-label={locale === "id" ? "5 Keunggulan Kami" : "Our 5 Core Pillars"}
              className="grid grid-cols-5 border-b border-slate-300/80"
            >
              {VALUE_PILLARS.map((pillar, idx) => {
                const isActive = idx === mobileIdx;
                return (
                  <button
                    key={pillar.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={pillar.title[locale]}
                    onClick={() => selectMobilePillar(idx)}
                    className="relative py-2.5 flex items-center justify-center cursor-pointer"
                  >
                    <ValuePillarIllustration
                      pillarId={pillar.id}
                      className={`w-10 h-10 sm:w-11 sm:h-11 transition-all duration-300 ease-out ${
                        isActive
                          ? "scale-115 opacity-100 drop-shadow-[0_4px_10px_rgba(2,132,199,0.2)]"
                          : "scale-90 opacity-50 hover:opacity-80"
                      }`}
                    />
                    {isActive && (
                      <motion.span
                        layoutId="whyMobileTabLine"
                        transition={TAB_SPRING}
                        className="absolute bottom-[-1px] inset-x-1.5 h-[2.5px] rounded-full bg-brand-azure"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Open Typographic Spotlight Stage (Zero Card Box — Swipeable Left/Right) */}
            <div
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
              onTouchCancel={() => scheduleResume(3200)}
              className="relative overflow-hidden pt-6 pb-5 min-h-[178px] flex flex-col justify-between"
            >
              {/* Subtle Translucent Watermark Illustration in Background */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={`wm-${activePillar.id}`}
                  aria-hidden="true"
                  initial={{ opacity: 0, scale: 0.88, rotate: -6 }}
                  animate={{ opacity: 0.14, scale: 1, rotate: 0 }}
                  exit={{ opacity: 0, scale: 0.92, rotate: 6 }}
                  transition={{ duration: 0.34, ease: CORPORATE_EASE }}
                  className="pointer-events-none select-none absolute -right-2 top-3"
                >
                  <ValuePillarIllustration
                    pillarId={activePillar.id}
                    className="w-28 h-28 sm:w-32 sm:h-32"
                  />
                </motion.div>
              </AnimatePresence>

              {/* Active Pillar Editorial Copy with Left Accent Hairline */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activePillar.id}
                  initial={{ opacity: 0, x: 18 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -18 }}
                  transition={{ duration: 0.32, ease: CORPORATE_EASE }}
                  className="relative z-10 border-l-[3px] border-brand-azure pl-4 pr-2 space-y-2.5"
                >
                  <div className="flex items-center gap-3">
                    <ValuePillarIllustration
                      pillarId={activePillar.id}
                      className="w-11 h-11 shrink-0"
                    />
                    <h3 className="text-[19px] sm:text-[21px] font-extrabold text-[#0F172A] leading-snug tracking-[-0.02em]">
                      {activePillar.title[locale]}
                    </h3>
                  </div>
                  <p className="text-[14px] sm:text-[15px] text-[#334155] leading-relaxed">
                    {activePillar.description[locale]}
                  </p>
                </motion.div>
              </AnimatePresence>

              {/* Hairline Auto-Advance Progress Indicator */}
              <div className="relative z-10 mt-6 h-[2px] w-full bg-slate-300/50 rounded-full overflow-hidden">
                {!mobilePaused && (
                  <motion.div
                    key={`bar-${mobileIdx}`}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{
                      duration: PILLAR_AUTO_MS / 1000,
                      ease: "linear",
                    }}
                    className="h-full w-full origin-left bg-brand-azure/80"
                  />
                )}
              </div>
            </div>

            {/* Mobile CTA Link placed cleanly below the illustrated pillars */}
            <div className="pt-2">
              <Link
                href="/profil/tentang"
                className="group inline-flex items-center gap-2 text-sm font-bold text-[#1E293B] hover:text-brand-azure transition-colors"
              >
                <span className="link-underline">
                  {locale === "id"
                    ? "Baca Profil Lengkap Tentang Kami"
                    : "Read Full About Us Profile"}
                </span>
                <ArrowRight className="w-4 h-4 text-brand-azure transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>

          {/* Desktop (>= lg): Illustrated Vertical Hairline Manifesto */}
          <div className="hidden lg:block lg:col-span-7 divide-y divide-slate-300/75 border-t border-b border-slate-300/75">
            {VALUE_PILLARS.map((pillar, idx) => {
              const isFocused = hoveredIdx === idx;
              return (
                <motion.div
                  key={pillar.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={VIEWPORT_CONFIG}
                  transition={{
                    duration: 0.45,
                    delay: idx * 0.05,
                    ease: CORPORATE_EASE,
                  }}
                  onMouseEnter={() => setHoveredIdx(idx)}
                  className={`relative py-7 sm:py-8 pl-5 pr-2 transition-colors duration-200 ${
                    isFocused ? "bg-white/75" : "hover:bg-white/50"
                  }`}
                >
                  {/* Animated Vertical Left Rail */}
                  <motion.span
                    initial={false}
                    animate={{ scaleY: isFocused ? 1 : 0 }}
                    transition={{ duration: 0.28, ease: CORPORATE_EASE }}
                    className="absolute left-0 top-0 bottom-0 w-[3px] bg-brand-azure origin-top"
                  />

                  <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6">
                    <div className="shrink-0">
                      <ValuePillarIllustration
                        pillarId={pillar.id}
                        className={`w-14 h-14 sm:w-16 sm:h-16 transition-transform duration-300 ease-out ${
                          isFocused ? "scale-110 -rotate-3" : "opacity-90"
                        }`}
                      />
                    </div>

                    <div className="space-y-1.5 flex-1">
                      <h3
                        className={`text-[19px] sm:text-[21px] font-bold text-[#1E293B] transition-transform duration-200 ${
                          isFocused ? "translate-x-1" : ""
                        }`}
                      >
                        {pillar.title[locale]}
                      </h3>
                      <p className="text-[14.5px] sm:text-[15px] text-[#334155] leading-relaxed max-w-xl">
                        {pillar.description[locale]}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      {/* 4-Impact Strip: GPU-Accelerated Seamless Marquee on Mobile, 4-Column Grid on Desktop */}
      <div className="bg-brand-azure bg-topo-blue text-white border-t border-white/15 transition-colors duration-300">
        {/* Mobile (< lg): Seamless Continuous GPU-Accelerated Benefits Marquee */}
        <div className="lg:hidden relative overflow-hidden py-5">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-8 z-10 bg-gradient-to-r from-brand-azure to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 w-8 z-10 bg-gradient-to-l from-brand-azure to-transparent"
          />
          <div className="animate-marquee-benefits">
            {[0, 1].map((dupIdx) => (
              <div
                key={dupIdx}
                aria-hidden={dupIdx === 1 || undefined}
                className="flex shrink-0 gap-3 pr-3"
              >
                {benefits.map((benefit) => (
                  <div
                    key={`${benefit}-${dupIdx}`}
                    className="shrink-0 w-[245px] sm:w-[265px] bg-white/10 border border-white/15 rounded-xl px-4 py-3.5 flex items-center gap-3"
                  >
                    <span className="w-7 h-7 rounded-full border border-brand-sky/55 flex items-center justify-center shrink-0">
                      <svg viewBox="0 0 24 24" fill="none" className="w-3.5 h-3.5">
                        <path
                          d="M5 13l4 4L19 7"
                          style={{ stroke: "var(--brand-sky)" }}
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                    <span className="text-[13.5px] font-semibold text-white leading-snug">
                      {benefit}
                    </span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Desktop (>= lg): 4-Column Architectural Grid */}
        <div className="hidden lg:block max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-4 divide-x divide-white/15">
            {benefits.map((benefit, idx) => (
              <div
                key={benefit}
                className="py-7 px-6 first:pl-0 last:pr-0 flex items-center gap-3"
              >
                <span className="w-7 h-7 rounded-full border border-brand-sky/55 flex items-center justify-center shrink-0">
                  <svg viewBox="0 0 24 24" fill="none" className="w-3.5 h-3.5">
                    <motion.path
                      d="M5 13l4 4L19 7"
                      style={{ stroke: "var(--brand-sky)" }}
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      initial={{ pathLength: 0, opacity: 0 }}
                      whileInView={{ pathLength: 1, opacity: 1 }}
                      viewport={VIEWPORT_CONFIG}
                      transition={{
                        duration: 0.45,
                        delay: 0.08 * idx,
                        ease: CORPORATE_EASE,
                      }}
                    />
                  </svg>
                </span>
                <span className="text-sm font-semibold text-white leading-snug">
                  {benefit}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
