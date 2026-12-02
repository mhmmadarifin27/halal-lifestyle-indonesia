"use client";

import { useCallback, useEffect, useMemo, useRef } from "react";
import type React from "react";

interface UseSmoothAutoScrollOptions {
  /** Pixels scrolled per millisecond (e.g. 0.042 ≈ 42px/sec). */
  speed?: number;
  /** Delay (ms) before resuming auto-scroll after user touch/drag interaction ends. */
  resumeDelayMs?: number;
}

/**
 * Smooth, infinite horizontal auto-scroll hook for mobile swipeable carousels.
 * - Accumulates fractional pixels cleanly and writes whole-pixel increments so 1x-DPR & 120Hz screens never stall.
 * - Forces scrollBehavior="auto" on the track so smooth-scroll CSS never fights per-frame increments.
 * - Pauses only during active touch/drag and always auto-resumes (even if the OS hijacks a vertical scroll).
 */
export function useSmoothAutoScroll(
  trackRef: React.RefObject<HTMLDivElement | null>,
  firstGroupRef: React.RefObject<HTMLDivElement | null>,
  { speed = 0.042, resumeDelayMs = 1800 }: UseSmoothAutoScrollOptions = {}
) {
  const pausedRef = useRef(false);
  const resumeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearResumeTimer = useCallback(() => {
    if (resumeTimerRef.current) {
      clearTimeout(resumeTimerRef.current);
      resumeTimerRef.current = null;
    }
  }, []);

  const scheduleResume = useCallback(
    (delay = resumeDelayMs) => {
      clearResumeTimer();
      resumeTimerRef.current = setTimeout(() => {
        pausedRef.current = false;
        resumeTimerRef.current = null;
      }, delay);
    },
    [clearResumeTimer, resumeDelayMs]
  );

  const pause = useCallback(() => {
    pausedRef.current = true;
    // Safety net: if a vertical scroll swallows touchend/pointerup, auto-resume cleanly
    scheduleResume(Math.max(resumeDelayMs + 1600, 3400));
  }, [resumeDelayMs, scheduleResume]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const initialEl = trackRef.current;
    if (initialEl) {
      initialEl.style.scrollBehavior = "auto";
    }

    let rafId = 0;
    let lastTime = performance.now();
    let carry = 0;

    const step = (now: number) => {
      const dt = Math.min(now - lastTime, 50);
      lastTime = now;

      const el = trackRef.current;
      if (el && !pausedRef.current && el.offsetParent !== null) {
        const loopWidth =
          firstGroupRef.current?.offsetWidth || el.scrollWidth / 2;

        if (loopWidth > 0 && el.scrollWidth > el.clientWidth + 2) {
          carry += dt * speed;
          const whole = Math.floor(carry);
          if (whole >= 1) {
            carry -= whole;
            const nextLeft = el.scrollLeft + whole;
            el.scrollLeft = nextLeft >= loopWidth ? nextLeft - loopWidth : nextLeft;
          }
        }
      } else {
        carry = 0;
      }

      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => {
      cancelAnimationFrame(rafId);
      clearResumeTimer();
    };
  }, [trackRef, firstGroupRef, speed, clearResumeTimer]);

  return useMemo(
    () => ({
      onTouchStart: pause,
      onTouchEnd: () => scheduleResume(),
      onTouchCancel: () => scheduleResume(),
      onPointerDown: (e: React.PointerEvent<HTMLDivElement>) => {
        if (e.pointerType !== "mouse" || e.buttons === 1) {
          pause();
        }
      },
      onPointerUp: () => scheduleResume(),
      onPointerCancel: () => scheduleResume(),
    }),
    [pause, scheduleResume]
  );
}
