"use client";

import React, { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ShieldCheck, ArrowRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { GLOBAL_BENEFITS } from "@/data/companyData";
import { COMPANY_CONTACT } from "@/data/siteConfig";
import {
  CORPORATE_EASE,
  VIEWPORT_CONFIG,
  slideFromLeftVariant,
  slideFromRightVariant,
} from "@/lib/motion";
import { Button } from "@/components/ui/button";
import { PageHeaderBanner } from "@/components/ui/PageHeaderBanner";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";

/**
 * Dedicated "Tentang Kami" Page Content (/profil/tentang)
 */
export function AboutCompanyContent() {
  const { locale } = useLanguage();
  const benefits = GLOBAL_BENEFITS[locale];
  const photoFrameRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: photoFrameRef,
    offset: ["start end", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], [-18, 18]);

  return (
    <>
      <PageHeaderBanner
        breadcrumbs={[
          { label: locale === "id" ? "Beranda" : "Home", href: "/" },
          { label: locale === "id" ? "Profil" : "Profile" },
          { label: locale === "id" ? "Tentang Kami" : "About Us" },
        ]}
        title={
          locale === "id"
            ? "Tentang PT Halal Lifestyle Indonesia"
            : "About PT Halal Lifestyle Indonesia"
        }
        subtitle={
          locale === "id" ? COMPANY_CONTACT.taglineId : COMPANY_CONTACT.taglineEn
        }
      />

      {/* Main About Editorial 50/50 Split */}
      <section className="py-12 sm:py-18 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-14 items-center">
            <motion.div
              ref={photoFrameRef}
              variants={slideFromLeftVariant}
              initial="hidden"
              animate="visible"
              className="relative lg:col-span-6"
            >
              <div className="relative rounded-none overflow-hidden shadow-[0_20px_50px_rgba(2,132,199,0.14)] border border-slate-200/80 aspect-[4/3.6]">
                <motion.div style={{ y: imageY }} className="relative w-full h-[112%] -top-[6%]">
                  <Image
                    src="/images/documentation/gedung-bpjph.jpg"
                    alt="PT Halal Lifestyle Indonesia di Gedung BPJPH RI"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover object-center"
                  />
                </motion.div>
                <div className="absolute inset-0 bg-gradient-to-t from-brand-sky-deep/82 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5">
                  <div className="bg-white/95 backdrop-blur-sm rounded-none px-4 py-3.5 shadow-md max-w-sm border border-brand-sky/50">
                    <div className="flex items-center gap-2 text-brand-azure text-xs font-bold uppercase tracking-wider">
                      <ShieldCheck className="w-4 h-4" strokeWidth={2} />
                      <span>BPJPH RI • Ekosistem Halal</span>
                    </div>
                    <p className="text-xs text-[#334155] mt-1 leading-relaxed">
                      {locale === "id"
                        ? "Selaras penuh dengan standar resmi Badan Penyelenggara Jaminan Produk Halal Indonesia."
                        : "Fully aligned with official BPJPH Indonesia halal assurance standards."}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              variants={slideFromRightVariant}
              initial="hidden"
              animate="visible"
              className="lg:col-span-6 space-y-6"
            >
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-azure">
                {locale === "id" ? "Visi & Misi Perusahaan" : "Corporate Vision"}
              </p>

              <h2 className="text-[28px] sm:text-[36px] font-bold text-[#1E293B] leading-tight">
                {locale === "id"
                  ? "Indonesia Menuju Produsen Halal Dunia"
                  : "Positioning Indonesia as the Global Halal Hub"}
              </h2>

              <div className="space-y-4 text-[15.5px] text-[#334155] leading-[1.7]">
                <p>
                  {locale === "id"
                    ? "Indonesia sedang menatap masa depan sebagai kekuatan utama industri halal global. Dengan potensi pasar terbesar dan dukungan regulasi yang kuat, perjalanan menuju Wajib Halal Tahun 2028 menjadi momentum penting bagi seluruh pelaku usaha nasional maupun importir untuk memastikan produk yang beredar telah bersertifikat halal."
                    : "Indonesia is stepping forward as a major force in the global halal economy. Backed by the world's largest consumer base and strong national legislation, 2028 is a pivotal milestone for domestic enterprises and global importers alike."}
                </p>
                <p>
                  {locale === "id"
                    ? "Kami memastikan Anda tidak sekadar mendapatkan sertifikat, tetapi juga membangun sistem jaminan halal yang kuat agar siap bersaing di pasar halal global."
                    : "We ensure you go beyond simply holding a certificate — helping you build a resilient halal assurance system ready for international competitiveness."}
                </p>
              </div>

              <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {benefits.map((benefit, idx) => (
                  <div
                    key={benefit}
                    className="flex items-center gap-3 py-2.5 border-b border-slate-200"
                  >
                    <span className="w-6 h-6 rounded-full bg-brand-azure flex items-center justify-center shrink-0">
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
                            delay: 0.1 * idx,
                            ease: CORPORATE_EASE,
                          }}
                        />
                      </svg>
                    </span>
                    <span className="text-sm font-semibold text-[#1E293B]">
                      {benefit}
                    </span>
                  </div>
                ))}
              </div>

              <div className="pt-3 flex flex-wrap gap-3">
                <Link href="/profil/ceo">
                  <Button pill>
                    <span>{locale === "id" ? "Profil CEO" : "CEO Profile"}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
                <Link href="/profil/tim">
                  <Button variant="outline" pill>
                    <span>{locale === "id" ? "Struktur Tim Halal" : "Halal Expert Team"}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Reuse redesigned Editorial Manifesto on About page too */}
      <WhyChooseUs />
    </>
  );
}
