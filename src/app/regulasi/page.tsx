import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingContactTab } from "@/components/ui/FloatingContactTab";
import { RegulasiPageHeader } from "@/components/pages/RegulasiPageHeader";
import { RegulatoryMatrix } from "@/components/sections/RegulatoryMatrix";
import { ConversionSection } from "@/components/sections/ConversionSection";

export const metadata: Metadata = {
  title: "Kewajiban Regulasi Wajib Halal Tahun 2028 | PT Halal Lifestyle Indonesia",
  description:
    "Daftar lengkap 12 kategori produk dan jasa menuju Wajib Halal Tahun 2028 di Indonesia sesuai regulasi BPJPH & UU No. 33 Tahun 2014.",
};

export default function RegulasiPage() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Navbar />
      <FloatingContactTab />

      <main className="flex-1">
        <RegulasiPageHeader />
        <RegulatoryMatrix />
        <ConversionSection />
      </main>

      <Footer />
    </div>
  );
}
