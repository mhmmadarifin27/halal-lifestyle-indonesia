"use client";

import { useCallback, useEffect, useRef } from "react";
import type React from "react";

interface UseSmoothAutoScrollOptions {
  /** Pixels scrolled per millisecond (e.g. 0.038 ≈ 38px/sec). */
  speed?: number;
  /** Delay (ms) before resuming auto-scroll after user touch/drag interaction ends. */
  resumeDelayMs?: number;
}

/**
 * Smooth, infinite horizontal auto-scroll hook for mobile carousels.
 * Uses a floating-point accumulator so high-refresh (120Hz) and 1x-DPR screens
 * never drop sub-pixel increments, and wraps cleanly at Group A's exact width.
 */
export function useSmoothAutoScroll({
  speed = 0.038,
  resumeDelayMs = 1800,
}: UseSmoothAutoScrollOptions = {}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const firstGroupRef = useRef<HTMLDivElement>(null);
  const pausedRef = useRef(false);
  const resumeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const pause = useCallback(() => {
    pausedRef.current = true;
    if (resumeTimerRef.current) {
      clearTimeout(resumeTimerRef.current);
      resumeTimerRef.current = null;
    }
  }, []);

  const scheduleResume = useCallback(() => {
    if (resumeTimerRef.current) {
      clearTimeout(resumeTimerRef.current);
    }
    resumeTimerRef.current = setTimeout(() => {
      pausedRef.current = false;
      resumeTimerRef.current = null;
    }, resumeDelayMs);
  }, [resumeDelayMs]);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let rafId = 0;
    let lastTime = performance.now();
    let scrollPos = el.scrollLeft;

    const step = (now: number) => {
      const dt = Math.min(now - lastTime, 50);
      lastTime = now;

      if (!pausedRef.current && el.offsetParent !== null) {
        const loopWidth =
          firstGroupRef.current?.offsetWidth || el.scrollWidth / 2;

        if (loopWidth > 0) {
          // Re-sync accumulator if user swiped manually
          if (Math.abs(el.scrollLeft - scrollPos) > 2) {
            scrollPos = el.scrollLeft;
          }

          scrollPos += dt * speed;
          if (scrollPos >= loopWidth) {
            scrollPos -= loopWidth;
          }
          el.scrollLeft = scrollPos;
        }
      } else {
        scrollPos = el.scrollLeft;
      }

      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => {
      cancelAnimationFrame(rafId);
      if (resumeTimerRef.current) {
        clearTimeout(resumeTimerRef.current);
      }
    };
  }, [speed]);

  const interactionHandlers = {
    onTouchStart: pause,
    onTouchEnd: scheduleResume,
    onTouchCancel: scheduleResume,
    onPointerDown: pause,
    onPointerUp: scheduleResume,
    onPointerCancel: scheduleResume,
    onPointerEnter: (e: React.PointerEvent<HTMLDivElement>) => {
      if (e.pointerType === "mouse") pause();
    },
    onPointerLeave: (e: React.PointerEvent<HTMLDivElement>) => {
      if (e.pointerType === "mouse") scheduleResume();
    },
  };

  return { trackRef, firstGroupRef, interactionHandlers };
}
