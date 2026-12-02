"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { PROOF_GALLERY, type GalleryCategory } from "@/data/companyData";
import { CORPORATE_EASE, VIEWPORT_CONFIG, fadeUpVariant } from "@/lib/motion";

/**
 * Horizontal Smooth Auto-Scrolling & Draggable/Swipeable Proof Gallery
 * Modeled directly after the user's reference:
 * - Left editorial intro column + outline pill button
 * - Right continuously scrolling horizontal cards (auto-scroll left, drag/swipe enabled, < > arrows)
 * - Clean pure photos on top + crisp white Title & Description panel BELOW the photo (never covering image)
 * - Zero filter tabs
 */
export function ProofGallerySection() {
  const { locale } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const halfWidthRef = useRef(0);
  const visibleRef = useRef(false);
  const pausedRef = useRef(false);
  const draggingRef = useRef(false);
  const dragMovedRef = useRef(false);
  const startXRef = useRef(0);
  const startScrollRef = useRef(0);

  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  // Duplicate items cleanly for seamless infinite left auto-scroll loop
  const loopedItems = [...PROOF_GALLERY, ...PROOF_GALLERY];
  const activeLightbox =
    lightboxIdx !== null ? PROOF_GALLERY[lightboxIdx] ?? null : null;

  // Smooth continuous auto-scroll ONLY while visible in viewport (zero off-screen forced reflows)
  useEffect(() => {
    const section = sectionRef.current;
    const el = trackRef.current;
    if (!section || !el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let rafId = 0;
    let lastTime = performance.now();

    const measure = () => {
      halfWidthRef.current = el.scrollWidth / 2;
    };

    const step = (now: number) => {
      if (!visibleRef.current) {
        rafId = 0;
        return;
      }
      const dt = Math.min(now - lastTime, 50);
      lastTime = now;

      if (!pausedRef.current && !draggingRef.current && lightboxIdx === null) {
        const halfWidth = halfWidthRef.current;
        if (halfWidth > 0) {
          el.scrollLeft += dt * 0.045;
          if (el.scrollLeft >= halfWidth) {
            el.scrollLeft -= halfWidth;
          }
        }
      }
      rafId = requestAnimationFrame(step);
    };

    const startLoop = () => {
      if (!rafId) {
        measure();
        lastTime = performance.now();
        rafId = requestAnimationFrame(step);
      }
    };

    const stopLoop = () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        visibleRef.current = Boolean(entry?.isIntersecting);
        if (visibleRef.current) {
          startLoop();
        } else {
          stopLoop();
        }
      },
      { rootMargin: "120px" }
    );
    observer.observe(section);

    const resizeObserver =
      typeof ResizeObserver !== "undefined" ? new ResizeObserver(measure) : null;
    resizeObserver?.observe(el);

    return () => {
      observer.disconnect();
      resizeObserver?.disconnect();
      stopLoop();
    };
  }, [lightboxIdx]);

  // Keyboard support inside Lightbox
  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIdx(null);
      if (e.key === "ArrowRight") {
        setLightboxIdx((p) => (p === null ? null : (p + 1) % PROOF_GALLERY.length));
      }
      if (e.key === "ArrowLeft") {
        setLightboxIdx((p) =>
          p === null ? null : p === 0 ? PROOF_GALLERY.length - 1 : p - 1
        );
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxIdx]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = trackRef.current;
    if (!el) return;
    draggingRef.current = true;
    dragMovedRef.current = false;
    startXRef.current = e.pageX - el.offsetLeft;
    startScrollRef.current = el.scrollLeft;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current || !trackRef.current) return;
    const x = e.pageX - trackRef.current.offsetLeft;
    const delta = x - startXRef.current;
    if (Math.abs(delta) > 6) dragMovedRef.current = true;
    trackRef.current.scrollLeft = startScrollRef.current - delta * 1.15;
  };

  const handlePointerUp = () => {
    draggingRef.current = false;
  };

  const nudgeScroll = (dir: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    const halfWidth = el.scrollWidth / 2;
    if (dir === -1 && el.scrollLeft <= 20) {
      el.scrollLeft += halfWidth;
    }
    el.scrollBy({ left: dir * 340, behavior: "smooth" });
  };

  const categoryLabel = (cat: Exclude<GalleryCategory, "all">) => {
    if (cat === "sertifikat") return locale === "id" ? "PENYERAHAN SERTIFIKAT" : "CERTIFICATE HANDOVER";
    if (cat === "dokumentasi") return locale === "id" ? "AUDIT LAPANGAN" : "FIELD AUDIT";
    return locale === "id" ? "PROGRAM LAYANAN" : "SERVICE PROGRAM";
  };

  return (
    <section ref={sectionRef} className="py-12 sm:py-16 lg:py-22 bg-white overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Clean Brand Sky-Cerulean Split Container matching reference structure */}
        <div className="rounded-none bg-topo-blue-gradient py-10 sm:py-16 lg:py-20 pl-5 sm:pl-10 lg:pl-14 pr-0 overflow-hidden shadow-[0_20px_50px_rgba(2,132,199,0.18)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Editorial Intro Column */}
            <motion.div
              variants={fadeUpVariant}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_CONFIG}
              className="lg:col-span-4 pr-5 sm:pr-10 lg:pr-4 space-y-4 sm:space-y-5 text-white"
            >
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-tint-50">
                {locale === "id" ? "Portofolio & Dokumentasi" : "Portfolio & Proof"}
              </p>

              <h2 className="text-[26px] sm:text-[36px] lg:text-[40px] font-bold text-white leading-[1.12] tracking-[-0.025em]">
                {locale === "id"
                  ? "Galeri Penyerahan Sertifikat & Audit Lapangan"
                  : "Certificate Handovers & Field Audits"}
              </h2>

              <p className="text-sm sm:text-[15.5px] text-white/95 leading-relaxed">
                {locale === "id"
                  ? "Dokumentasi nyata pendampingan sertifikasi halal BPJPH, inspeksi fasilitas, hingga penyerahan sertifikat resmi bersama berbagai pelaku usaha dan institusi."
                  : "Real documentation of BPJPH halal accompaniment, facility inspections, and official certificate handovers across enterprises and institutions."}
              </p>

              <div className="pt-2">
                <a
                  href="#konsultasi"
                  className="inline-flex items-center justify-center px-6 py-3 rounded-full border-[1.5px] border-white/85 text-white hover:bg-white hover:text-brand-sky-deep text-sm font-semibold transition-all duration-200"
                >
                  {locale === "id" ? "Konsultasi Sertifikasi Halal" : "Start Certification"}
                </a>
              </div>
            </motion.div>

            {/* Right Smooth Auto-Scrolling + Draggable Card Track */}
            <div className="lg:col-span-8 min-w-0">
              <div
                ref={trackRef}
                onMouseEnter={() => {
                  pausedRef.current = true;
                }}
                onMouseLeave={() => {
                  pausedRef.current = false;
                  draggingRef.current = false;
                }}
                onTouchStart={() => {
                  pausedRef.current = true;
                }}
                onTouchEnd={() => {
                  setTimeout(() => {
                    pausedRef.current = false;
                  }, 1500);
                }}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
                className="flex gap-5 overflow-x-auto no-scrollbar pr-8 select-none cursor-grab active:cursor-grabbing"
              >
                {loopedItems.map((item, idx) => {
                  const realIndex = idx % PROOF_GALLERY.length;
                  const isDuplicate = idx >= PROOF_GALLERY.length;
                  return (
                    <article
                      key={`${item.id}-${idx}`}
                      aria-hidden={isDuplicate || undefined}
                      onClick={
                        isDuplicate
                          ? () => {
                              if (!dragMovedRef.current) {
                                setLightboxIdx(realIndex);
                              }
                            }
                          : undefined
                      }
                      className="group relative shrink-0 w-[250px] sm:w-[305px] bg-white rounded-none overflow-hidden shadow-[0_12px_30px_rgba(3,105,161,0.22)] hover:-translate-y-1 transition-transform duration-200 flex flex-col cursor-pointer"
                    >
                      {!isDuplicate && (
                        <button
                          type="button"
                          onClick={() => {
                            if (!dragMovedRef.current) {
                              setLightboxIdx(realIndex);
                            }
                          }}
                          aria-label={`${
                            locale === "id" ? "Lihat dokumentasi" : "View documentation"
                          }: ${item.title[locale]}`}
                          className="absolute inset-0 z-10 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-azure"
                        />
                      )}
                      {/* Clean Pure Photo on Top — ZERO text covering the photo */}
                      <div className="relative w-full aspect-[4/3.1] bg-brand-sky-mist overflow-hidden">
                        <Image
                          src={item.src}
                          alt={isDuplicate ? "" : item.title[locale]}
                          fill
                          draggable={false}
                          sizes="305px"
                          className={`object-cover transition-transform duration-400 group-hover:scale-105 ${item.category === "poster"
                              ? "object-top"
                              : "object-[50%_20%]"
                            }`}
                        />
                      </div>

                      {/* Crisp White Content Panel BELOW the Image */}
                      <div className="p-5 flex-1 flex flex-col justify-start bg-white">
                        <p className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-brand-azure">
                          {categoryLabel(item.category)}
                        </p>
                        <h3 className="text-[16px] font-bold text-[#1E293B] mt-1.5 leading-snug line-clamp-2">
                          {item.title[locale]}
                        </h3>
                        <p className="text-xs text-[#475569] mt-2 leading-relaxed line-clamp-2">
                          {item.caption[locale]}
                        </p>
                      </div>
                    </article>
                  );
                })}
              </div>

              {/* Clean < > Navigation Arrows below the Cards (44px touch targets) */}
              <div className="mt-6 sm:mt-7 flex items-center gap-2.5 pr-6">
                <button
                  type="button"
                  onClick={() => nudgeScroll(-1)}
                  aria-label="Geser ke kiri"
                  className="w-11 h-11 rounded-full bg-white/90 hover:bg-white text-brand-sky-deep flex items-center justify-center shadow-xs transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" strokeWidth={2} />
                </button>
                <button
                  type="button"
                  onClick={() => nudgeScroll(1)}
                  aria-label="Geser ke kanan"
                  className="w-11 h-11 rounded-full bg-white/90 hover:bg-white text-brand-sky-deep flex items-center justify-center shadow-xs transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" strokeWidth={2} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeLightbox && lightboxIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIdx(null)}
            className="fixed inset-0 z-[80] bg-slate-900/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.24, ease: CORPORATE_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full bg-white rounded-none overflow-hidden shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setLightboxIdx(null)}
                aria-label="Close preview"
                className="absolute top-3.5 right-3.5 z-20 w-9 h-9 rounded-full bg-slate-900/70 hover:bg-slate-900 text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={() =>
                  setLightboxIdx((p) =>
                    p === null ? null : p === 0 ? PROOF_GALLERY.length - 1 : p - 1
                  )
                }
                aria-label="Previous"
                className="absolute left-3 top-[42%] -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-slate-900/60 hover:bg-[#0284C7] text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() =>
                  setLightboxIdx((p) =>
                    p === null ? null : (p + 1) % PROOF_GALLERY.length
                  )
                }
                aria-label="Next"
                className="absolute right-3 top-[42%] -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-slate-900/60 hover:bg-[#0284C7] text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>

              <div className="relative w-full h-[62vh] bg-slate-950">
                <Image
                  src={activeLightbox.src}
                  alt={activeLightbox.title[locale]}
                  fill
                  sizes="90vw"
                  className="object-contain"
                />
              </div>

              <div className="p-5 sm:p-6 bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-widest text-brand-azure">
                    {categoryLabel(activeLightbox.category)}
                  </span>
                  <h3 className="text-base sm:text-lg font-bold text-[#1E293B] mt-0.5">
                    {activeLightbox.title[locale]}
                  </h3>
                  <p className="text-sm text-[#475569] mt-0.5">
                    {activeLightbox.caption[locale]}
                  </p>
                </div>
                <span className="text-xs font-mono font-bold text-[#64748B] shrink-0">
                  {String(lightboxIdx + 1).padStart(2, "0")} /{" "}
                  {String(PROOF_GALLERY.length).padStart(2, "0")}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
