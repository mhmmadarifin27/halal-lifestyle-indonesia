import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingContactTab } from "@/components/ui/FloatingContactTab";
import { PageHeaderBanner } from "@/components/ui/PageHeaderBanner";
import { RegulatoryMatrix } from "@/components/sections/RegulatoryMatrix";
import { ConversionSection } from "@/components/sections/ConversionSection";

export const metadata: Metadata = {
  title: "Kewajiban Regulasi Halal 2026 | PT Halal Lifestyle Indonesia",
  description:
    "Daftar lengkap 12 kategori produk dan jasa wajib bersertifikat halal di Indonesia mulai 2026 sesuai regulasi BPJPH & UU No. 33 Tahun 2014.",
};

export default function RegulasiPage() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Navbar />
      <FloatingContactTab />

      <main className="flex-1">
        <PageHeaderBanner
          breadcrumbs={[
            { label: "Beranda", href: "/" },
            { label: "Regulasi" },
          ]}
          title="Kewajiban Regulasi Halal Nasional 2026"
          subtitle="Mulai 2026, seluruh produk dan jasa yang beredar, diproduksi, diimpor, maupun diperdagangkan di wilayah Indonesia wajib memiliki Sertifikat Halal resmi BPJPH."
        />

        <RegulatoryMatrix />
        <ConversionSection />
      </main>

      <Footer />
    </div>
  );
}
