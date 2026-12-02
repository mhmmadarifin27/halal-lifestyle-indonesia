"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Quote, Building2, ChevronLeft, ChevronRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { CLIENT_TESTIMONIALS } from "@/data/companyData";
import { CORPORATE_EASE, VIEWPORT_CONFIG, fadeUpVariant } from "@/lib/motion";

/**
 * Verified Client Testimonials Section
 * - Automatically advances one-by-one every 4.5s (pauses on hover/touch)
 * - Mobile (< lg): Smooth horizontal slide-by-slide carousel of client boxes + dots
 * - Desktop (>= lg): Vertical auto-scrolling list that glides smoothly downward through clients
 */
export function TestimonialsSection() {
  const { locale } = useLanguage();
  const [featuredIdx, setFeaturedIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);
  const mobileTrackRef = useRef<HTMLDivElement>(null);
  const mobileCardRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const desktopListRef = useRef<HTMLDivElement>(null);
  const desktopCardRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const featured = CLIENT_TESTIMONIALS[featuredIdx];

  // Observe visibility so off-screen timers & scrollTo never cause reflows during load
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setIsVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(Boolean(entry?.isIntersecting)),
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Auto-advance client testimonial one-by-one only when visible
  useEffect(() => {
    if (isPaused || !isVisible) return;
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    const timer = setInterval(() => {
      setFeaturedIdx((prev) => (prev + 1) % CLIENT_TESTIMONIALS.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [isPaused, isVisible]);

  // Smooth horizontal one-by-one glide on Mobile & vertical downward glide on Desktop
  useEffect(() => {
    if (!isVisible) return;
    const mobileTrack = mobileTrackRef.current;
    const mobileCard = mobileCardRefs.current[featuredIdx];
    if (mobileTrack && mobileCard && mobileTrack.offsetParent !== null) {
      const targetLeft =
        mobileCard.offsetLeft - (mobileTrack.clientWidth - mobileCard.clientWidth) / 2;
      mobileTrack.scrollTo({
        left: Math.max(0, targetLeft),
        behavior: "smooth",
      });
    }

    const desktopList = desktopListRef.current;
    const desktopCard = desktopCardRefs.current[featuredIdx];
    if (desktopList && desktopCard && desktopList.offsetParent !== null) {
      const targetTop =
        desktopCard.offsetTop - desktopList.clientHeight / 2 + desktopCard.clientHeight / 2;
      desktopList.scrollTo({
        top: Math.max(0, targetTop),
        behavior: "smooth",
      });
    }
  }, [featuredIdx, isVisible]);

  const handlePrev = () => {
    setFeaturedIdx((prev) =>
      prev === 0 ? CLIENT_TESTIMONIALS.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setFeaturedIdx((prev) => (prev + 1) % CLIENT_TESTIMONIALS.length);
  };

  return (
    <section
      ref={sectionRef}
      id="rekam-jejak"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="py-14 sm:py-20 lg:py-26 bg-white border-t border-slate-200/80 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={fadeUpVariant}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 sm:mb-10"
        >
          <div className="max-w-2xl space-y-2.5">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-azure">
              {locale === "id"
                ? "Testimoni Layanan Sertifikasi Halal"
                : "Verified Client Testimonials"}
            </p>
            <h2 className="text-[26px] sm:text-[36px] font-bold text-[#1E293B] leading-tight">
              {locale === "id"
                ? "Dipercaya Korporasi, BUMN, Institusi & UMKM Unggulan"
                : "Trusted by Enterprises, Institutions & Leading Brands"}
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous testimonial"
              className="w-11 h-11 rounded-full border border-slate-200 hover:border-brand-azure hover:bg-brand-sky-mist text-[#1E293B] flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" strokeWidth={1.75} />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next testimonial"
              className="w-11 h-11 rounded-full border border-slate-200 hover:border-brand-azure hover:bg-brand-sky-mist text-[#1E293B] flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" strokeWidth={1.75} />
            </button>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Featured Active Quote Box */}
          <div className="lg:col-span-7 rounded-none bg-brand-sky-deep bg-topo-blue text-white p-6 sm:p-10 relative overflow-hidden flex flex-col justify-between min-h-[280px] sm:min-h-[320px] transition-colors duration-300">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-12 -top-12 w-56 h-56 rounded-full bg-brand-sky/15 blur-2xl"
            />
            <Quote className="w-9 h-9 text-white/35 mb-4 relative z-10" aria-hidden="true" />

            <AnimatePresence mode="wait">
              <motion.div
                key={featured.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.34, ease: CORPORATE_EASE }}
                className="relative z-10 space-y-6"
              >
                <p className="text-[16.5px] sm:text-[20px] font-medium text-white leading-relaxed">
                  &ldquo;{featured.quote[locale]}&rdquo;
                </p>
                <div className="pt-5 border-t border-white/15 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <div className="w-11 h-11 rounded-none bg-white p-1.5 flex items-center justify-center shrink-0">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={featured.logo}
                        alt={featured.client}
                        width={36}
                        height={36}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-white">{featured.client}</h3>
                      <p className="text-xs text-brand-tint-50 mt-0.5">{featured.location}</p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-white/15 text-white">
                    <Building2 className="w-3.5 h-3.5" aria-hidden="true" />
                    {featured.sector[locale]}
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Mobile (< lg): Auto-Sliding Horizontal 1-by-1 Client Card Carousel */}
          <div
            className="lg:hidden space-y-2"
            onTouchStart={() => setIsPaused(true)}
            onTouchEnd={() => setTimeout(() => setIsPaused(false), 3000)}
          >
            <div
              ref={mobileTrackRef}
              className="flex gap-3 overflow-x-auto snap-x snap-mandatory scroll-smooth no-scrollbar pb-1"
            >
              {CLIENT_TESTIMONIALS.map((item, idx) => {
                const isActive = idx === featuredIdx;
                return (
                  <button
                    key={item.id}
                    ref={(el) => {
                      mobileCardRefs.current[idx] = el;
                    }}
                    type="button"
                    aria-current={isActive ? "true" : undefined}
                    onClick={() => setFeaturedIdx(idx)}
                    className={`shrink-0 w-[86%] sm:w-[70%] snap-center text-left px-4 py-3.5 rounded-none border transition-all duration-200 flex items-center justify-between gap-3 cursor-pointer ${
                      isActive
                        ? "bg-brand-sky-mist border-brand-azure shadow-xs"
                        : "bg-white border-slate-200/85"
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-9 h-9 rounded-none bg-white border border-slate-100 p-1 flex items-center justify-center shrink-0">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={item.logo}
                          alt=""
                          width={32}
                          height={32}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-contain"
                        />
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-[#1E293B] truncate">
                          {item.client}
                        </p>
                        <p className="text-xs text-[#475569] truncate">
                          {item.sector[locale]} • {item.location}
                        </p>
                      </div>
                    </div>
                    <span
                      aria-hidden="true"
                      className={`w-2.5 h-2.5 rounded-full shrink-0 transition-colors ${
                        isActive ? "bg-brand-azure" : "bg-slate-200"
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Interactive Slide Indicators (Accessible >= 28px touch target) */}
            <div className="flex items-center justify-center gap-0.5">
              {CLIENT_TESTIMONIALS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setFeaturedIdx(idx)}
                  aria-label={`Tampilkan testimoni ${item.client}`}
                  aria-current={idx === featuredIdx ? "true" : undefined}
                  className="min-w-[28px] min-h-[28px] flex items-center justify-center cursor-pointer"
                >
                  <span
                    aria-hidden="true"
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      idx === featuredIdx ? "w-6 bg-brand-azure" : "w-1.5 bg-slate-300"
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Desktop (>= lg): Auto-Scrolling Vertical Downward Client Stack */}
          <div className="hidden lg:block lg:col-span-5 relative">
            <div
              ref={desktopListRef}
              className="max-h-[340px] overflow-y-auto scroll-smooth space-y-2.5 pr-1.5 custom-scrollbar"
            >
              {CLIENT_TESTIMONIALS.map((item, idx) => {
                const isActive = idx === featuredIdx;
                return (
                  <button
                    key={item.id}
                    ref={(el) => {
                      desktopCardRefs.current[idx] = el;
                    }}
                    type="button"
                    aria-current={isActive ? "true" : undefined}
                    onClick={() => setFeaturedIdx(idx)}
                    className={`w-full text-left px-4 py-3.5 rounded-none border transition-all duration-250 flex items-center justify-between gap-3 cursor-pointer ${
                      isActive
                        ? "bg-brand-sky-mist border-brand-azure shadow-2xs ring-1 ring-brand-azure/20"
                        : "bg-white border-slate-200/80 hover:border-brand-sky hover:bg-brand-sky-mist/40"
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-9 h-9 rounded-none bg-white border border-slate-100 p-1 flex items-center justify-center shrink-0">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={item.logo}
                          alt=""
                          width={32}
                          height={32}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-contain"
                        />
                      </div>
                      <div className="min-w-0">
                        <p
                          className={`text-sm font-bold truncate ${
                            isActive ? "text-[#1E293B]" : "text-[#334155]"
                          }`}
                        >
                          {item.client}
                        </p>
                        <p className="text-xs text-[#475569] truncate">
                          {item.sector[locale]} • {item.location}
                        </p>
                      </div>
                    </div>
                    <span
                      aria-hidden="true"
                      className={`w-2.5 h-2.5 rounded-full shrink-0 transition-colors ${
                        isActive ? "bg-brand-azure" : "bg-slate-200"
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
