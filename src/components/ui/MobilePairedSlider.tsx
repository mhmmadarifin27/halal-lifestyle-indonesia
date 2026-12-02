"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";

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
 * - Auto-advances smoothly only when visible in viewport via IntersectionObserver
 * - Marks off-screen slides with `inert` + `aria-hidden` so focus never enters hidden links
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
  const [isVisible, setIsVisible] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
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

  // Only advance when visible on screen to save mobile CPU during initial load
  useEffect(() => {
    const el = containerRef.current;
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

  // Automatic slide advancement
  useEffect(() => {
    if (totalSlides <= 1 || isPaused || !isVisible) return;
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
  }, [totalSlides, isPaused, isVisible, intervalMs]);

  useEffect(() => {
    return () => clearResumeTimer();
  }, [clearResumeTimer]);

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    const touch = e.touches[0];
    if (!touch) return;
    touchStartX.current = touch.clientX;
    touchStartY.current = touch.clientY;
    setIsPaused(true);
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
      ref={containerRef}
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
          {slides.map((pair, slideIdx) => {
            const isHidden = slideIdx !== safeSlide;
            return (
              <div
                key={slideIdx}
                aria-hidden={isHidden}
                inert={isHidden}
                className="w-full shrink-0 grid grid-cols-2 gap-2.5 px-0.5 items-stretch"
              >
                {pair.map(({ item, globalIndex }) => (
                  <div key={getKey(item)} className="h-full min-w-0">
                    {renderCard(item, globalIndex)}
                  </div>
                ))}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
