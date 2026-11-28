import type { Metadata } from "next";
import { ServiceDetailTemplate } from "@/components/pages/ServiceDetailTemplate";

export const metadata: Metadata = {
  title: "Pelaku Usaha Nasional | PT Halal Lifestyle Indonesia",
  description:
    "Pendampingan sertifikasi halal menyeluruh untuk UMKM, restoran, katering, hotel, distributor, BUMN, dan perusahaan skala besar di Indonesia.",
};

export default function UsahaNasionalPage() {
  return (
    <ServiceDetailTemplate
      breadcrumbLabel="Pelaku Usaha Nasional"
      title="Layanan Pelaku Usaha Nasional"
      subtitle="Pendampingan menyeluruh bagi UMKM, restoran, katering, distributor, institusi, hingga korporasi skala besar di seluruh Indonesia sampai Sertifikat Halal BPJPH terbit."
      bgImage="/images/documentation/pusri-audit.jpg"
      bgPosition="object-[center_35%]"
      featuredImage="/images/documentation/pusri-fasilitas.jpg"
      featuredCaption="Dokumentasi kunjungan dan peninjauan fasilitas produksi pelaku usaha nasional."
      scopeHeading="Solusi tepat guna bagi bisnis di Indonesia."
      scopeIntro="Baik usaha kuliner berkembang, jaringan restoran, dapur institusi, maupun pabrik pengolahan, pendekatan kami menyesuaikan skala dan kebutuhan operasional Anda."
      scopeRows={[
        {
          label: "UMKM & Kuliner",
          detail: "Pendampingan praktis bagi produsen makanan, minuman, bakery, kafe, dan usaha rumahan naik kelas.",
        },
        {
          label: "Restoran, Hotel & Katering",
          detail: "Audit dapur terpusat, menu multi-outlet, dapur SPPG, serta katering skala institusi dan korporasi.",
        },
        {
          label: "Industri & Manufaktur",
          detail: "Tata kelola SJPH komprehensif untuk lini produksi besar, gudang bahan, serta pengemasan massal.",
        },
        {
          label: "Distribusi & Jasa Logistik",
          detail: "Kepatuhan penyimpanan, transportasi dingin, dan distribusi agar integritas produk halal tetap terjaga.",
        },
      ]}
      processHeading="Alur Pendampingan Usaha Nasional"
      processSteps={[
        {
          step: "01",
          title: "Pemetaan Skala Usaha",
          desc: "Menentukan skema sertifikasi paling efisien berdasarkan jumlah produk, outlet, dan fasilitas.",
        },
        {
          step: "02",
          title: "Screening Bahan & Dapur",
          desc: "Memeriksa seluruh daftar bahan, pemasok, dan alur pengolahan di lokasi produksi.",
        },
        {
          step: "03",
          title: "Pendaftaran & SJPH",
          desc: "Menyiapkan dokumen SJPH serta menuntaskan pendaftaran di portal SIHALAL BPJPH.",
        },
        {
          step: "04",
          title: "Audit LPH & Sertifikasi",
          desc: "Mendampingi tim saat audit hingga Sertifikat Halal resmi terbit dan siap dipublikasikan.",
        },
      ]}
      deliverables={[
        "Skema sertifikasi halal paling sesuai untuk skala usaha",
        "Verifikasi penuh bahan baku, menu, dan fasilitas produksi",
        "Pendampingan langsung saat inspeksi auditor LPH",
        "Dukungan pengembangan produk baru & perpanjangan berkala",
      ]}
      relatedServices={[
        { label: "Pendampingan SIHALAL BPJPH", href: "/layanan/sihalal" },
        { label: "Konsultasi, SJPH & Audit", href: "/layanan/sjph-audit" },
        { label: "Importir & Produk Global", href: "/layanan/importir-global" },
        { label: "Kewajiban Regulasi 2026", href: "/regulasi" },
      ]}
    />
  );
}
