import type { Metadata } from "next";
import { ServiceDetailTemplate } from "@/components/pages/ServiceDetailTemplate";

export const metadata: Metadata = {
  title: "Konsultasi, SJPH & Audit | PT Halal Lifestyle Indonesia",
  description:
    "Penyusunan Sistem Jaminan Produk Halal (SJPH), pelatihan tim & penyelia halal, serta simulasi audit internal bersama konsultan berpengalaman.",
};

export default function SjphAuditPage() {
  return (
    <ServiceDetailTemplate
      breadcrumbLabel="Konsultasi, SJPH & Audit"
      title="Konsultasi, SJPH & Audit Halal"
      subtitle="Membangun Sistem Jaminan Produk Halal (SJPH) yang rapi, aplikatif, serta melatih tim internal agar siap menghadapi pemeriksaan auditor LPH."
      bgImage="/images/documentation/konsultasi-sjph.jpg"
      bgPosition="object-center"
      featuredImage="/images/documentation/audit-resto-kayu-manis.jpg"
      featuredCaption="Dokumentasi inspeksi fasilitas produksi dan simulasi audit lapangan bersama tim klien."
      scopeHeading="Lingkup penyusunan SJPH & kesiapan audit."
      scopeIntro="Kami mempelajari operasional harian usaha Anda, memeriksa praktik produksi secara langsung, lalu menyusun dokumen SJPH serta langkah perbaikan yang konkret."
      scopeRows={[
        {
          label: "Manual & SOP SJPH",
          detail: "Penyusunan kebijakan halal, tim manajemen halal, prosedur seleksi bahan baru, serta catatan produksi.",
        },
        {
          label: "Pemeriksaan fasilitas",
          detail: "Evaluasi alur dapur/pabrik, peralatan, area penyimpanan, pencucian, dan pencegahan kontaminasi silang.",
        },
        {
          label: "Pelatihan tim & karyawan",
          detail: "Peningkatan pemahaman standar halal bagi manajemen, penyelia halal, tim pembelian, dan staf operasional.",
        },
        {
          label: "Simulasi & audit internal",
          detail: "Uji kesiapan menyeluruh (pre-audit) sebelum kedatangan auditor LPH sekaligus pendampingan perpanjangan.",
        },
      ]}
      processHeading="Membangun Sistem Halal yang Berkelanjutan"
      processSteps={[
        {
          step: "01",
          title: "Gap Analysis Lapangan",
          desc: "Meninjau kondisi dapur, pabrik, bahan baku, dan SOP eksisting dibandingkan standar SJPH BPJPH.",
        },
        {
          step: "02",
          title: "Penyusunan Manual SJPH",
          desc: "Merancang dokumen kebijakan, formulir pencatatan, dan tata kelola halal yang mudah dijalankan tim.",
        },
        {
          step: "03",
          title: "Training & Implementasi",
          desc: "Pelatihan langsung untuk penyelia halal dan karyawan agar standar halal diterapkan konsisten.",
        },
        {
          step: "04",
          title: "Simulasi Audit & Review",
          desc: "Audit internal menyeluruh untuk menutup potensi temuan sebelum pemeriksaan resmi auditor LPH.",
        },
      ]}
      deliverables={[
        "Dokumen Manual SJPH lengkap & siap audit",
        "SOP operasional bahan, produksi, dan penyimpanan",
        "Materi & dokumentasi pelatihan halal internal",
        "Laporan audit internal & daftar tindakan korektif",
      ]}
      relatedServices={[
        { label: "Pendampingan SIHALAL BPJPH", href: "/layanan/sihalal" },
        { label: "Pelaku Usaha Nasional", href: "/layanan/usaha-nasional" },
        { label: "Importir & Produk Global", href: "/layanan/importir-global" },
        { label: "Kewajiban Regulasi 2026", href: "/regulasi" },
      ]}
    />
  );
}
