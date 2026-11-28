"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { GLOBAL_BENEFITS, VALUE_PILLARS } from "@/data/companyData";
import { CORPORATE_EASE, VIEWPORT_CONFIG, fadeUpVariant } from "@/lib/motion";

/**
 * Editorial Sticky-Split Value Manifesto — "Mengapa Memilih PT Halal Lifestyle Indonesia?"
 * Desktop: Sticky left intro + vertical hairline pillar manifesto & 4-column impact bar.
 * Mobile: Smooth horizontal auto-scrolling & swipeable pillar carousel + horizontal benefits strip.
 */
export function WhyChooseUs() {
  const { locale } = useLanguage();
  const [hoveredIdx, setHoveredIdx] = useState<number>(0);
  const benefits = GLOBAL_BENEFITS[locale];

  const mobileTrackRef = useRef<HTMLDivElement>(null);
  const pausedRef = useRef(false);
  const loopedPillars = [...VALUE_PILLARS, ...VALUE_PILLARS];

  // Smooth horizontal auto-scroll for Value Pillars on mobile (< lg), pauses cleanly on touch
  useEffect(() => {
    const el = mobileTrackRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let rafId = 0;
    let lastTime = performance.now();

    const step = (now: number) => {
      const dt = Math.min(now - lastTime, 50);
      lastTime = now;

      if (!pausedRef.current && el.offsetParent !== null) {
        const halfWidth = el.scrollWidth / 2;
        if (halfWidth > 0) {
          el.scrollLeft += dt * 0.038;
          if (el.scrollLeft >= halfWidth) {
            el.scrollLeft -= halfWidth;
          }
        }
      }
      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <section className="bg-[#F2FAFC] bg-topo-sky border-t border-slate-200/80">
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
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#0284C7]">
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

            {/* Clean Architectural Photo Anchor */}
            <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden shadow-[0_14px_34px_rgba(2,132,199,0.1)]">
              <Image
                src="/images/documentation/gedung-bpjph.jpg"
                alt="PT Halal Lifestyle Indonesia — Gedung BPJPH RI"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0369A1]/75 via-transparent to-transparent" />
              <p className="absolute bottom-3.5 left-4 right-4 text-xs font-semibold text-white/95 tracking-wide">
                {locale === "id"
                  ? "Selaras standar resmi BPJPH Republik Indonesia"
                  : "Aligned with official BPJPH Indonesia standards"}
              </p>
            </div>

            <div className="pt-1">
              <Link
                href="/profil/tentang"
                className="group inline-flex items-center gap-2 text-sm font-bold text-[#1E293B] hover:text-[#0284C7] transition-colors"
              >
                <span className="link-underline">
                  {locale === "id"
                    ? "Baca Profil Lengkap Tentang Kami"
                    : "Read Full About Us Profile"}
                </span>
                <ArrowRight className="w-4 h-4 text-[#0284C7] transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </motion.div>

          {/* Mobile (< lg): Smooth Horizontal Auto-Scrolling & Swipeable Pillar Cards */}
          <div className="lg:hidden -mx-4 px-4 overflow-hidden">
            <div
              ref={mobileTrackRef}
              onTouchStart={() => {
                pausedRef.current = true;
              }}
              onTouchEnd={() => {
                setTimeout(() => {
                  pausedRef.current = false;
                }, 1800);
              }}
              onPointerDown={() => {
                pausedRef.current = true;
              }}
              onPointerUp={() => {
                setTimeout(() => {
                  pausedRef.current = false;
                }, 1800);
              }}
              className="flex gap-4 overflow-x-auto no-scrollbar pb-2"
            >
              {loopedPillars.map((pillar, idx) => (
                <article
                  key={`${pillar.id}-${idx}`}
                  className="shrink-0 w-[82vw] max-w-[310px] rounded-2xl bg-white border border-slate-200/85 p-5 shadow-[0_8px_22px_rgba(2,132,199,0.06)] flex flex-col justify-between space-y-3"
                >
                  <div className="space-y-2.5">
                    <span className="inline-block text-[26px] font-extrabold leading-none tracking-[-0.04em] text-[#0284C7] font-[family-name:var(--font-heading)]">
                      {pillar.number}
                    </span>
                    <h3 className="text-[17px] font-bold text-[#1E293B] leading-snug">
                      {pillar.title[locale]}
                    </h3>
                    <p className="text-[13.5px] text-[#475569] leading-relaxed">
                      {pillar.description[locale]}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Desktop (>= lg): Typographic Vertical Hairline Manifesto */}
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
                    className="absolute left-0 top-0 bottom-0 w-[3px] bg-[#0284C7] origin-top"
                  />

                  <div className="flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-7">
                    <span
                      className={`text-[30px] sm:text-[36px] font-extrabold leading-none tracking-[-0.04em] font-[family-name:var(--font-heading)] transition-colors duration-200 shrink-0 ${
                        isFocused ? "text-[#0284C7]" : "text-[#98D4E4]"
                      }`}
                    >
                      {pillar.number}
                    </span>

                    <div className="space-y-2 flex-1">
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

      {/* 4-Impact Strip: Smooth Horizontal Scroll on Mobile, 4-Column Grid on Desktop */}
      <div className="bg-[#0284C7] bg-topo-blue text-white border-t border-white/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex lg:grid lg:grid-cols-4 gap-3 lg:gap-0 lg:divide-x lg:divide-white/15 overflow-x-auto no-scrollbar snap-x snap-mandatory scroll-smooth py-5 lg:py-0 -mx-4 px-4 lg:mx-0 lg:px-0">
            {benefits.map((benefit, idx) => (
              <div
                key={benefit}
                className="shrink-0 snap-start w-[240px] sm:w-[260px] lg:w-auto bg-white/10 lg:bg-transparent border border-white/15 lg:border-0 rounded-xl lg:rounded-none px-4 py-3.5 lg:py-7 lg:px-6 lg:first:pl-0 lg:last:pr-0 flex items-center gap-3"
              >
                <span className="w-7 h-7 rounded-full border border-[#98D4E4]/55 flex items-center justify-center shrink-0">
                  <svg viewBox="0 0 24 24" fill="none" className="w-3.5 h-3.5">
                    <motion.path
                      d="M5 13l4 4L19 7"
                      stroke="#98D4E4"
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
                <span className="text-[13.5px] lg:text-sm font-semibold text-white leading-snug">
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
