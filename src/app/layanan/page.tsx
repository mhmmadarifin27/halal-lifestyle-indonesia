import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingContactTab } from "@/components/ui/FloatingContactTab";
import { ServicesHubContent } from "@/components/pages/ServicesHubContent";
import { ConversionSection } from "@/components/sections/ConversionSection";

export const metadata: Metadata = {
  title: "Layanan Sertifikasi Halal | PT Halal Lifestyle Indonesia",
  description:
    "Empat layanan utama pendampingan sertifikasi halal BPJPH: SIHALAL, Konsultasi SJPH & Audit, Pelaku Usaha Nasional, serta Importir & Produk Global.",
};

export default function LayananPage() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Navbar />
      <FloatingContactTab />

      <main className="flex-1">
        <ServicesHubContent />
        <ConversionSection />
      </main>

      <Footer />
    </div>
  );
}
