import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingContactTab } from "@/components/ui/FloatingContactTab";
import { AboutCompanyContent } from "@/components/pages/AboutCompanyContent";
import { ConversionSection } from "@/components/sections/ConversionSection";

export const metadata: Metadata = {
  title: "Tentang Kami | PT Halal Lifestyle Indonesia",
  description:
    "Profil perusahaan PT Halal Lifestyle Indonesia — mitra strategis pendampingan sertifikasi halal BPJPH menuju Indonesia sebagai produsen halal dunia.",
};

export default function AboutCompanyPage() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Navbar />
      <FloatingContactTab />
      <main className="flex-1">
        <AboutCompanyContent />
        <ConversionSection />
      </main>
      <Footer />
    </div>
  );
}
