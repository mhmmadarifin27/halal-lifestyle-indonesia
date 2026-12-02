"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface MobilePairedSliderProps<T> {
  items: T[];
  renderCard: (item: T, index: number) => React.ReactNode;
  getKey: (item: T) => string;
  /** Interval in milliseconds between automatic slide advances */
  intervalMs?: number;
  /** Accessible label for the carousel region */
  ariaLabel: string;
  /** Optional className for outer wrapper */
  className?: string;
}

/**
 * Mobile 2-Card-Per-Slide Auto-Sliding Carousel ("2 kotak 2 kotak")
 * - GPU-accelerated translate3d track (100% immune to scrollLeft stalls)
 * - Auto-advances smoothly on a timer, pauses cleanly on finger touch, resumes after swipe
 * - Supports horizontal finger swipe left/right + clickable pill indicators & prev/next controls
 */
export function MobilePairedSlider<T>({
  items,
  renderCard,
  getKey,
  intervalMs = 3800,
  ariaLabel,
  className = "",
}: MobilePairedSliderProps<T>) {
  // Chunk items into pairs of 2 cards per slide
  const slides: { item: T; globalIndex: number }[][] = [];
  for (let i = 0; i < items.length; i += 2) {
    const pair = items.slice(i, i + 2).map((item, offset) => ({
      item,
      globalIndex: i + offset,
    }));
    slides.push(pair);
  }

  const totalSlides = slides.length;
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);
  const resumeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearResumeTimer = useCallback(() => {
    if (resumeTimerRef.current) {
      clearTimeout(resumeTimerRef.current);
      resumeTimerRef.current = null;
    }
  }, []);

  const scheduleResume = useCallback(
    (delay = 2600) => {
      clearResumeTimer();
      resumeTimerRef.current = setTimeout(() => {
        setIsPaused(false);
        resumeTimerRef.current = null;
      }, delay);
    },
    [clearResumeTimer]
  );

  // Automatic slide advancement
  useEffect(() => {
    if (totalSlides <= 1 || isPaused) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % totalSlides);
    }, intervalMs);

    return () => clearInterval(timer);
  }, [totalSlides, isPaused, intervalMs]);

  useEffect(() => {
    return () => clearResumeTimer();
  }, [clearResumeTimer]);

  const goToSlide = (nextIdx: number) => {
    const normalized = ((nextIdx % totalSlides) + totalSlides) % totalSlides;
    setActiveSlide(normalized);
    setIsPaused(true);
    scheduleResume(3200);
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    const touch = e.touches[0];
    if (!touch) return;
    touchStartX.current = touch.clientX;
    touchStartY.current = touch.clientY;
    setIsPaused(true);
    // Safety auto-resume in case the OS cancels touch during vertical page scroll
    scheduleResume(3500);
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
      // Only trigger slide change on intentional horizontal swipe
      if (Math.abs(dx) > 36 && Math.abs(dx) > Math.abs(dy) * 1.1) {
        if (dx < 0) {
          setActiveSlide((prev) => (prev + 1) % totalSlides);
        } else {
          setActiveSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
        }
      }
    }

    scheduleResume(2600);
  };

  const safeSlide = activeSlide >= totalSlides ? 0 : activeSlide;

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={ariaLabel}
      className={className}
    >
      {/* Overflow viewport with GPU-accelerated slide track */}
      <div
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        onTouchCancel={() => scheduleResume(2000)}
        className="overflow-hidden -mx-1 px-1 py-1"
      >
        <div
          style={{
            transform: `translate3d(-${safeSlide * 100}%, 0, 0)`,
          }}
          className="flex transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
        >
          {slides.map((pair, slideIdx) => (
            <div
              key={slideIdx}
              aria-hidden={slideIdx !== safeSlide}
              className="w-full shrink-0 grid grid-cols-2 gap-2.5 px-0.5 items-stretch"
            >
              {pair.map(({ item, globalIndex }) => (
                <div key={getKey(item)} className="h-full min-w-0">
                  {renderCard(item, globalIndex)}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Compact Interactive Controls & Slide Indicators */}
      {totalSlides > 1 && (
        <div className="mt-3.5 flex items-center justify-between gap-3 px-0.5">
          <div className="flex items-center gap-1.5">
            {slides.map((_, idx) => {
              const active = idx === safeSlide;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => goToSlide(idx)}
                  aria-label={`Slide ${idx + 1} / ${totalSlides}`}
                  aria-current={active ? "true" : undefined}
                  className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                    active
                      ? "w-6 bg-brand-azure"
                      : "w-1.5 bg-slate-300/90 hover:bg-slate-400"
                  }`}
                />
              );
            })}
          </div>

          <div className="flex items-center gap-1.5">
            <span className="text-[11px] font-bold tabular-nums text-[#64748B] mr-1">
              {safeSlide + 1}/{totalSlides}
            </span>
            <button
              type="button"
              onClick={() => goToSlide(safeSlide - 1)}
              aria-label="Slide sebelumnya"
              className="w-7 h-7 rounded-full border border-slate-200 bg-white/90 text-[#334155] active:scale-95 flex items-center justify-center shadow-2xs cursor-pointer"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => goToSlide(safeSlide + 1)}
              aria-label="Slide berikutnya"
              className="w-7 h-7 rounded-full border border-slate-200 bg-white/90 text-[#334155] active:scale-95 flex items-center justify-center shadow-2xs cursor-pointer"
            >
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
