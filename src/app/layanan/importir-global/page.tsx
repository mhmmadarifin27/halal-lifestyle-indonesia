import type { Metadata } from "next";
import { ServiceDetailTemplate } from "@/components/pages/ServiceDetailTemplate";

export const metadata: Metadata = {
  title: "Importir & Produk Global | PT Halal Lifestyle Indonesia",
  description:
    "Solusi kepatuhan sertifikasi halal BPJPH bagi importir, distributor produk luar negeri, dan produsen global memasuki pasar Indonesia 2026.",
};

export default function ImportirGlobalPage() {
  return (
    <ServiceDetailTemplate
      breadcrumbLabel="Importir & Produk Global"
      title="Layanan Importir & Produk Global"
      subtitle="Solusi kepatuhan halal bagi setiap produk impor dan produsen internasional yang memasuki pasar Indonesia sesuai regulasi wajib halal nasional 2026."
      bgImage="/images/documentation/gedung-bpjph.jpg"
      bgPosition="object-center"
      featuredImage="/images/documentation/importir-global.jpg"
      featuredCaption="Inspeksi rantai pasok, gudang logistik, dan standar kepatuhan produk impor di Indonesia."
      scopeHeading="Kepatuhan produk impor untuk pasar Indonesia."
      scopeIntro="Kami membantu importir, prinsipal luar negeri, dan distributor memastikan setiap SKU impor memenuhi ketentuan BPJPH tanpa hambatan distribusi di pasar domestik."
      scopeRows={[
        {
          label: "Review bahan & sertifikat LN",
          detail: "Verifikasi keabsahan sertifikat halal Lembaga Halal Luar Negeri (LHLN) yang diakui MRA BPJPH.",
        },
        {
          label: "Registrasi Sertifikat Halal LN",
          detail: "Pendampingan proses registrasi sertifikat halal luar negeri pada sistem SIHALAL sebelum edar.",
        },
        {
          label: "Analisis risiko supply chain",
          detail: "Audit kepatuhan alur pengiriman, gudang importir, pelabelan, serta pemisahan penyimpanan.",
        },
        {
          label: "Pemetaan kewajiban 2026",
          detail: "Identifikasi kode produk dan kategori barang gunaan, makanan, kosmetik, serta obat impor wajib halal.",
        },
      ]}
      processHeading="Langkah Kepatuhan Produk Impor di Indonesia"
      processSteps={[
        {
          step: "01",
          title: "Screening SKU & Negara Asal",
          desc: "Memetakan daftar produk impor, status lembaga penerbit halal luar negeri, dan tenggat regulasi.",
        },
        {
          step: "02",
          title: "Validasi Dokumen Prinsipal",
          desc: "Memeriksa spesifikasi bahan baku, sertifikat fasilitas pabrik asal, dan dokumen pendukung.",
        },
        {
          step: "03",
          title: "Registrasi / Sertifikasi BPJPH",
          desc: "Menjalankan registrasi SHLN atau jalur sertifikasi reguler BPJPH bagi produk tanpa MRA.",
        },
        {
          step: "04",
          title: "Kepatuhan Label & Edar",
          desc: "Memastikan nomor registrasi halal, pencantuman label, dan tata kelola gudang sesuai aturan.",
        },
      ]}
      deliverables={[
        "Laporan pemetaan status kepatuhan seluruh SKU impor",
        "Verifikasi pengakuan MRA Lembaga Halal Luar Negeri",
        "Pendampingan registrasi SIHALAL untuk produk impor",
        "Panduan kepatuhan label halal & rantai pasok domestik",
      ]}
      relatedServices={[
        { label: "Pendampingan SIHALAL BPJPH", href: "/layanan/sihalal" },
        { label: "Konsultasi, SJPH & Audit", href: "/layanan/sjph-audit" },
        { label: "Pelaku Usaha Nasional", href: "/layanan/usaha-nasional" },
        { label: "12 Kategori Wajib Halal 2026", href: "/regulasi" },
      ]}
    />
  );
}
