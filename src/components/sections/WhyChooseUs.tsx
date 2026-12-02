"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useSmoothAutoScroll } from "@/hooks/useSmoothAutoScroll";
import { GLOBAL_BENEFITS, VALUE_PILLARS } from "@/data/companyData";
import { CORPORATE_EASE, VIEWPORT_CONFIG, fadeUpVariant } from "@/lib/motion";

/**
 * Editorial Sticky-Split Value Manifesto — "Mengapa Memilih PT Halal Lifestyle Indonesia?"
 * Desktop: Sticky left intro + vertical hairline pillar manifesto & 4-column impact bar.
 * Mobile: Smooth horizontal auto-scrolling & swipeable pillar carousel + auto-scrolling benefits strip.
 */
export function WhyChooseUs() {
  const { locale } = useLanguage();
  const [hoveredIdx, setHoveredIdx] = useState<number>(0);
  const benefits = GLOBAL_BENEFITS[locale];

  const pillarsTrackRef = useRef<HTMLDivElement>(null);
  const pillarsFirstGroupRef = useRef<HTMLDivElement>(null);
  const pillarsHandlers = useSmoothAutoScroll(
    pillarsTrackRef,
    pillarsFirstGroupRef,
    { speed: 0.042 }
  );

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

            <div className="pt-1">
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

          {/* Mobile (< lg): Smooth Horizontal Auto-Scrolling & Swipeable Pillar Cards */}
          <div className="lg:hidden -mx-4 sm:-mx-6 overflow-hidden">
            <div
              ref={pillarsTrackRef}
              {...pillarsHandlers}
              className="flex overflow-x-auto no-scrollbar pb-2 pl-4 sm:pl-6"
            >
              {[0, 1].map((dupIdx) => (
                <div
                  key={dupIdx}
                  ref={dupIdx === 0 ? pillarsFirstGroupRef : undefined}
                  aria-hidden={dupIdx === 1 || undefined}
                  className="flex shrink-0 gap-4 pr-4"
                >
                  {VALUE_PILLARS.map((pillar) => (
                    <article
                      key={`${pillar.id}-${dupIdx}`}
                      className="shrink-0 w-[82vw] max-w-[310px] rounded-2xl bg-white border border-slate-200/85 p-5 shadow-xs flex flex-col justify-between space-y-3"
                    >
                      <div className="space-y-2.5">
                        <span className="inline-block text-[26px] font-extrabold leading-none tracking-[-0.04em] text-brand-azure font-[family-name:var(--font-heading)]">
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
                    className="absolute left-0 top-0 bottom-0 w-[3px] bg-brand-azure origin-top"
                  />

                  <div className="flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-7">
                    <span
                      className={`text-[30px] sm:text-[36px] font-extrabold leading-none tracking-[-0.04em] font-[family-name:var(--font-heading)] transition-colors duration-200 shrink-0 ${
                        isFocused ? "text-brand-azure" : "text-brand-sky"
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
