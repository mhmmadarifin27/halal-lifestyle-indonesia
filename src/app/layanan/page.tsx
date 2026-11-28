import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ClipboardCheck, ShieldCheck, Building2, Globe2 } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingContactTab } from "@/components/ui/FloatingContactTab";
import { PageHeaderBanner } from "@/components/ui/PageHeaderBanner";
import { ServicesShowcase } from "@/components/sections/ServicesShowcase";
import { ConversionSection } from "@/components/sections/ConversionSection";

export const metadata: Metadata = {
  title: "Layanan Sertifikasi Halal | PT Halal Lifestyle Indonesia",
  description:
    "Empat layanan utama pendampingan sertifikasi halal BPJPH: SIHALAL, Konsultasi SJPH & Audit, Pelaku Usaha Nasional, serta Importir & Produk Global.",
};

const SERVICE_HUB_CARDS = [
  {
    icon: ClipboardCheck,
    title: "Pendampingan SIHALAL BPJPH",
    desc: "Pengelolaan menyeluruh pendaftaran akun, unggah dokumen, hingga terbitnya Sertifikat Halal resmi.",
    href: "/layanan/sihalal",
  },
  {
    icon: ShieldCheck,
    title: "Konsultasi, SJPH & Audit",
    desc: "Penyusunan Manual SJPH, pelatihan Penyelia Halal & karyawan, serta simulasi audit lapangan LPH.",
    href: "/layanan/sjph-audit",
  },
  {
    icon: Building2,
    title: "Pelaku Usaha Nasional",
    desc: "Pendampingan khusus bagi UMKM, restoran, katering, institusi, dan korporasi di seluruh Indonesia.",
    href: "/layanan/usaha-nasional",
  },
  {
    icon: Globe2,
    title: "Importir & Produk Global",
    desc: "Registrasi sertifikat halal luar negeri, review bahan baku, serta pemetaan kepatuhan impor 2026.",
    href: "/layanan/importir-global",
  },
];

export default function LayananPage() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Navbar />
      <FloatingContactTab />

      <main className="flex-1">
        <PageHeaderBanner
          breadcrumbs={[
            { label: "Beranda", href: "/" },
            { label: "Layanan" },
          ]}
          title="Layanan Pendampingan Sertifikasi Halal BPJPH"
          subtitle="Pilih jalur pendampingan yang sesuai dengan kebutuhan bisnis Anda — dari pengajuan SIHALAL, penyusunan SJPH, hingga kepatuhan produk nasional dan impor."
        />

        {/* 4 Dedicated Service Navigation Hub */}
        <section className="py-16 lg:py-20 bg-[#F2FAFC] bg-topo-sky border-b border-slate-200/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {SERVICE_HUB_CARDS.map((card) => {
                const Icon = card.icon;
                return (
                  <Link
                    key={card.href}
                    href={card.href}
                    className="group rounded-2xl bg-white border border-slate-200/90 hover:border-[#0284C7] p-6 shadow-[0_8px_24px_rgba(2,132,199,0.05)] hover:shadow-[0_14px_32px_rgba(2,132,199,0.12)] transition-all duration-200 flex flex-col justify-between space-y-5"
                  >
                    <div className="space-y-3.5">
                      <div className="w-11 h-11 rounded-xl bg-[#E5F5FA] text-[#0284C7] flex items-center justify-center">
                        <Icon className="w-5 h-5" strokeWidth={1.85} />
                      </div>
                      <h2 className="text-[18px] font-bold text-[#1E293B] group-hover:text-[#0284C7] transition-colors">
                        {card.title}
                      </h2>
                      <p className="text-sm text-[#475569] leading-relaxed">
                        {card.desc}
                      </p>
                    </div>

                    <div className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0284C7]">
                      <span>Selengkapnya</span>
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        <ServicesShowcase />
        <ConversionSection />
      </main>

      <Footer />
    </div>
  );
}
