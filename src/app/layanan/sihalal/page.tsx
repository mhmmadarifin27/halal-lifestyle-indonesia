import type { Metadata } from "next";
import { ServiceDetailTemplate } from "@/components/pages/ServiceDetailTemplate";

export const metadata: Metadata = {
  title: "Pendampingan SIHALAL BPJPH | PT Halal Lifestyle Indonesia",
  description:
    "Layanan pendampingan pendaftaran, verifikasi dokumen, hingga penerbitan Sertifikat Halal resmi melalui portal SIHALAL BPJPH.",
};

export default function SihalalPage() {
  return (
    <ServiceDetailTemplate
      breadcrumbLabel="Pendampingan SIHALAL BPJPH"
      title="Pendampingan SIHALAL BPJPH"
      subtitle="Pendampingan penuh mulai dari pembuatan akun SIHALAL, verifikasi legalitas & bahan baku, koordinasi LPH, hingga Sertifikat Halal BPJPH terbit."
      bgImage="/images/documentation/kopi-loer-review.jpg"
      bgPosition="object-[center_35%]"
      featuredImage="/images/documentation/pendampingan-umkm.jpg"
      featuredCaption="Dokumentasi pendampingan verifikasi berkas & pendaftaran SIHALAL BPJPH."
      scopeHeading="Lingkup pendampingan portal SIHALAL."
      scopeIntro="Kami membantu menyiapkan seluruh kelengkapan administrasi dan teknis pada sistem SIHALAL BPJPH sehingga proses pengajuan berjalan lancar tanpa revisi berulang."
      scopeRows={[
        {
          label: "Legalitas & akun SIHALAL",
          detail: "Verifikasi NIB, KBLI, data pelaku usaha, penyelia halal, serta aktivasi akun resmi SIHALAL BPJPH.",
        },
        {
          label: "Matriks bahan & produk",
          detail: "Penyusunan daftar produk, komposisi bahan, dokumen halal pemasok, serta penelusuran titik kritis.",
        },
        {
          label: "Unggah & validasi berkas",
          detail: "Input menyeluruh dokumen SJPH, diagram alur produksi, fasilitas, dan surat permohonan sertifikasi.",
        },
        {
          label: "Koordinasi LPH & Fatwa",
          detail: "Pemantauan verifikasi BPJPH, penjadwalan pemeriksaan LPH, hingga terbitnya Ketetapan Halal & Sertifikat.",
        },
      ]}
      processHeading="Empat Tahap Menuju Sertifikat Halal BPJPH"
      processSteps={[
        {
          step: "01",
          title: "Analisis Awal & Skema",
          desc: "Menentukan jalur reguler atau self-declare serta memetakan kelengkapan NIB dan daftar produk.",
        },
        {
          step: "02",
          title: "Kompilasi Dokumen SIHALAL",
          desc: "Menyusun matriks bahan baku, bukti halal pemasok, dan berkas penyelia halal sesuai format BPJPH.",
        },
        {
          step: "03",
          title: "Pengajuan & Monitoring",
          desc: "Input data lengkap di portal SIHALAL, pemantauan STTD, dan komunikasi aktif bersama LPH.",
        },
        {
          step: "04",
          title: "Audit & Terbit Sertifikat",
          desc: "Pendampingan saat pemeriksaan auditor hingga keputusan Komisi Fatwa dan pengunduhan sertifikat.",
        },
      ]}
      deliverables={[
        "Akun SIHALAL terverifikasi & bebas kendala administrasi",
        "Matriks bahan baku tervalidasi sesuai regulasi BPJPH",
        "Monitoring progres pengajuan secara transparan",
        "Sertifikat Halal resmi BPJPH siap digunakan",
      ]}
      relatedServices={[
        { label: "Konsultasi, SJPH & Audit", href: "/layanan/sjph-audit" },
        { label: "Pelaku Usaha Nasional", href: "/layanan/usaha-nasional" },
        { label: "Importir & Produk Global", href: "/layanan/importir-global" },
        { label: "Kewajiban Regulasi 2026", href: "/regulasi" },
      ]}
    />
  );
}
