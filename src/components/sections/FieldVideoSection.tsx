"use client";

import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import { Play, Pause, Volume2, VolumeX } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { CORPORATE_EASE, VIEWPORT_CONFIG } from "@/lib/motion";

/**
 * Centered Editorial Field Video Showcase
 * Clean symmetrical layout: concise centered header above a centered single continuous video player
 * framed inside a refined sky-blue contour stage (mobile-first and balanced on all screen sizes).
 */
export function FieldVideoSection() {
  const { locale } = useLanguage();
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (videoRef.current.paused) {
      videoRef.current.play().catch(() => {});
      setIsPlaying(true);
    } else {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !videoRef.current.muted;
    setIsMuted(videoRef.current.muted);
  };

  return (
    <section className="py-14 sm:py-18 lg:py-24 bg-gradient-to-br from-[#0369A1] via-[#0284C7] to-[#0EA5E9] bg-topo-blue text-white relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 w-[360px] sm:w-[540px] h-[360px] sm:h-[540px] rounded-full bg-[#98D4E4]/20 blur-[110px]"
      />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center">
        {/* Concise Centered Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_CONFIG}
          transition={{ duration: 0.5, ease: CORPORATE_EASE }}
          className="space-y-3 max-w-2xl mb-8 sm:mb-10"
        >
          <p className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.22em] text-[#E5F5FA]">
            {locale === "id" ? "Dokumentasi Lapangan" : "Field Documentation"}
          </p>

          <h2 className="text-[26px] sm:text-[36px] lg:text-[42px] font-extrabold text-white leading-[1.12] tracking-[-0.025em]">
            {locale === "id"
              ? "Pendampingan Nyata di Lapangan."
              : "Real On-Site Halal Advisory."}
          </h2>

          <p className="text-[14.5px] sm:text-[16px] text-white/90 leading-relaxed max-w-xl mx-auto">
            {locale === "id"
              ? "Rekaman langsung tim PT Halal Lifestyle Indonesia mendampingi pemeriksaan berkas SJPH hingga audit lapangan bersama LPH."
              : "Direct footage of PT Halal Lifestyle Indonesia guiding SJPH document reviews through official LPH on-site audits."}
          </p>
        </motion.div>

        {/* Centered Single Continuous Video Player */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_CONFIG}
          transition={{ duration: 0.55, ease: CORPORATE_EASE }}
          className="w-full max-w-[290px] sm:max-w-[330px] md:max-w-[350px] mx-auto"
        >
          <div className="relative rounded-[26px] overflow-hidden bg-slate-950 aspect-[9/15] shadow-[0_28px_64px_rgba(3,105,161,0.52)] ring-4 ring-white/25">
            <video
              ref={videoRef}
              src="/videos/halal-lifestyle-full.mp4"
              poster="/videos/video-thumb-1.jpg"
              playsInline
              muted={isMuted}
              controls={isPlaying}
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
              onEnded={() => setIsPlaying(false)}
              className="w-full h-full object-cover"
            />

            {!isPlaying && (
              <button
                type="button"
                onClick={togglePlay}
                aria-label={locale === "id" ? "Putar video lapangan" : "Play field video"}
                className="group absolute inset-0 bg-slate-950/20 hover:bg-slate-950/30 flex items-center justify-center cursor-pointer transition-colors"
              >
                <span className="w-16 h-16 sm:w-18 sm:h-18 rounded-full bg-white text-[#0284C7] flex items-center justify-center shadow-[0_14px_34px_rgba(0,0,0,0.32)] group-hover:scale-108 transition-transform duration-200">
                  <Play className="w-6 h-6 sm:w-7 sm:h-7 fill-current ml-0.5" />
                </span>
              </button>
            )}

            {isPlaying && (
              <div className="absolute top-3 right-3 flex items-center gap-1.5 z-20">
                <button
                  type="button"
                  onClick={toggleMute}
                  aria-label={isMuted ? "Unmute" : "Mute"}
                  className="w-9 h-9 rounded-full bg-black/55 hover:bg-black/80 text-white flex items-center justify-center backdrop-blur-xs cursor-pointer"
                >
                  {isMuted ? (
                    <VolumeX className="w-4 h-4" />
                  ) : (
                    <Volume2 className="w-4 h-4" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={togglePlay}
                  aria-label="Pause"
                  className="w-9 h-9 rounded-full bg-black/55 hover:bg-black/80 text-white flex items-center justify-center backdrop-blur-xs cursor-pointer"
                >
                  <Pause className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
