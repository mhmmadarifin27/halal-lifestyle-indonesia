"use client";

import React, { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Scale,
  ShieldCheck,
  ClipboardCheck,
  Users2,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useSmoothAutoScroll } from "@/hooks/useSmoothAutoScroll";
import { TEAM_MEMBERS } from "@/data/companyData";
import {
  VIEWPORT_CONFIG,
  cardRevealVariant,
  fadeUpVariant,
  staggerContainerVariant,
} from "@/lib/motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { PageHeaderBanner } from "@/components/ui/PageHeaderBanner";

export function TeamProfileContent() {
  const { locale } = useLanguage();
  const teamTrackRef = useRef<HTMLDivElement>(null);
  const teamFirstGroupRef = useRef<HTMLDivElement>(null);
  const teamHandlers = useSmoothAutoScroll(teamTrackRef, teamFirstGroupRef, {
    speed: 0.042,
  });

  const divisions = [
    {
      icon: Scale,
      title: { id: "Divisi Konsultan Hukum & Regulasi", en: "Legal & Regulatory Division" },
      desc: {
        id: "Mengawal kepatuhan hukum terhadap UU No. 33 Tahun 2014, ketentuan wajib halal 2026, serta legalitas produk impor.",
        en: "Safeguarding compliance with Law No. 33/2014, 2026 mandatory rules, and imported goods clearance.",
      },
    },
    {
      icon: ShieldCheck,
      title: { id: "Divisi Halal Supervisor Lapangan", en: "Field Halal Supervisor Division" },
      desc: {
        id: "Melakukan inspeksi fasilitas dapur/pabrik, verifikasi matriks bahan baku, serta simulasi audit bersama tim internal klien.",
        en: "Conducting kitchen/plant inspections, ingredient verification, and mock audits alongside client teams.",
      },
    },
    {
      icon: ClipboardCheck,
      title: { id: "Divisi Dokumentasi SIHALAL & SJPH", en: "SIHALAL & SJPH Documentation Unit" },
      desc: {
        id: "Menyusun manual Sistem Jaminan Produk Halal, SOP operasional, serta mengawal pengisian portal SIHALAL BPJPH hingga sertifikat terbit.",
        en: "Drafting SJPH manuals, daily SOPs, and managing BPJPH SIHALAL portal submissions through issuance.",
      },
    },
  ];

  return (
    <>
      <PageHeaderBanner
        breadcrumbs={[
          { label: locale === "id" ? "Beranda" : "Home", href: "/" },
          { label: locale === "id" ? "Profil" : "Profile" },
          { label: locale === "id" ? "Tim Halal" : "Halal Team" },
        ]}
        title={
          locale === "id"
            ? "Struktur Tim Profesional"
            : "Professional Advisory Structure"
        }
        subtitle={
          locale === "id"
            ? "Didukung Konsultan Hukum & Tim Halal Supervisor Berpengalaman dalam mendampingi sertifikasi halal di seluruh Indonesia."
            : "Backed by Legal Consultants & Experienced Halal Supervisors guiding certification nationwide."
        }
      />

      {/* Main 4-Member Corporate Expert Team Grid (NO Admin) */}
      <section className="py-16 lg:py-24 bg-brand-sky-mist bg-topo-sky transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <motion.div
            variants={fadeUpVariant}
            initial="hidden"
            animate="visible"
            className="flex flex-col md:flex-row md:items-end justify-between gap-4"
          >
            <div className="max-w-2xl space-y-2.5">
              <Badge variant="sky">
                <Users2 className="w-3.5 h-3.5 text-brand-azure" />
                <span>
                  {locale === "id"
                    ? "Tim Pendampingan Sertifikasi Halal"
                    : "Halal Certification Advisory Team"}
                </span>
              </Badge>
              <h2 className="text-[26px] sm:text-[34px] font-bold text-[#1E293B] leading-tight">
                {locale === "id"
                  ? "Didukung Konsultan Hukum & Tim Halal Supervisor Berpengalaman"
                  : "Backed by Legal Advisors & Certified Halal Supervisors"}
              </h2>
            </div>

            <Link href="/profil/ceo" className="shrink-0">
              <Button variant="outline" pill>
                <span>{locale === "id" ? "Baca Biografi CEO" : "Read CEO Biography"}</span>
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </motion.div>

          {/* Mobile (< md): Smooth Horizontal Auto-Scrolling & Swipeable Team Carousel */}
          <div className="md:hidden -mx-4 sm:-mx-6 overflow-hidden">
            <div
              ref={teamTrackRef}
              {...teamHandlers}
              className="flex overflow-x-auto no-scrollbar py-2 pl-4 sm:pl-6"
            >
              {[0, 1].map((dupIdx) => (
                <div
                  key={dupIdx}
                  ref={dupIdx === 0 ? teamFirstGroupRef : undefined}
                  aria-hidden={dupIdx === 1 || undefined}
                  className="flex shrink-0 gap-4 pr-4"
                >
                  {TEAM_MEMBERS.map((member) => (
                    <article
                      key={`${member.id}-${dupIdx}`}
                      className="group relative shrink-0 w-[76vw] max-w-[285px] bg-white rounded-none border border-slate-200/90 overflow-hidden shadow-xs flex flex-col"
                    >
                      <div className="relative aspect-[4/4.3] bg-slate-100 overflow-hidden">
                        <Image
                          src={member.image}
                          alt={member.name}
                          fill
                          sizes="285px"
                          className="object-cover object-top scale-[1.06]"
                        />
                        <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-brand-azure" />
                      </div>
                      <div className="p-4 sm:p-5 space-y-1.5 flex-1">
                        <p className="text-[11px] font-bold uppercase tracking-wider text-brand-azure">
                          {member.role[locale]}
                        </p>
                        <h3 className="text-[16.5px] font-bold text-[#1E293B] leading-snug">
                          {member.name}
                        </h3>
                        <p className="text-xs text-[#64748B] leading-relaxed">
                          {member.focus[locale]}
                        </p>
                      </div>
                    </article>
                  ))}
                </div>
              ))}
            </div>
          </div>

          {/* Tablet & Desktop (>= md): 2-Column / 4-Column Corporate Expert Grid */}
          <motion.div
            variants={staggerContainerVariant}
            initial="hidden"
            animate="visible"
            className="hidden md:grid md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {TEAM_MEMBERS.map((member) => (
              <motion.div
                key={member.id}
                variants={cardRevealVariant}
                whileHover={{ y: -5 }}
                className="group relative bg-white rounded-none border border-slate-200/90 overflow-hidden shadow-2xs hover:shadow-lg hover:border-brand-azure/50 transition-all flex flex-col"
              >
                <div className="relative aspect-[4/4.3] bg-slate-100 overflow-hidden">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    sizes="(max-width: 1024px) 50vw, 25vw"
                    className="object-cover object-top scale-[1.06] group-hover:scale-[1.11] transition-transform duration-400"
                  />
                  <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-brand-azure scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300" />
                </div>
                <div className="p-5 space-y-1.5 flex-1">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-brand-azure">
                    {member.role[locale]}
                  </p>
                  <h3 className="text-[17px] font-bold text-[#1E293B]">{member.name}</h3>
                  <p className="text-xs text-[#64748B] leading-relaxed">
                    {member.focus[locale]}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* 3 Functional Divisions Overview */}
          <div className="pt-8">
            <h3 className="text-xl sm:text-2xl font-bold text-[#1E293B] mb-6">
              {locale === "id"
                ? "Sinergi Lintas Divisi untuk Kelancaran Sertifikasi"
                : "Cross-Division Synergy for Smooth Certification"}
            </h3>
            <motion.div
              variants={staggerContainerVariant}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_CONFIG}
              className="grid grid-cols-1 md:grid-cols-3 gap-6"
            >
              {divisions.map((div) => {
                const Icon = div.icon;
                return (
                  <motion.div
                    key={div.title.id}
                    variants={cardRevealVariant}
                    className="rounded-none bg-white border border-slate-200/90 p-6 space-y-3 shadow-2xs"
                  >
                    <div className="w-11 h-11 rounded-none bg-brand-sky-soft text-brand-azure flex items-center justify-center">
                      <Icon className="w-5 h-5" strokeWidth={1.75} />
                    </div>
                    <h4 className="text-[17px] font-bold text-[#1E293B]">
                      {div.title[locale]}
                    </h4>
                    <p className="text-sm text-[#334155] leading-relaxed">
                      {div.desc[locale]}
                    </p>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
