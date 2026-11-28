import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingContactTab } from "@/components/ui/FloatingContactTab";
import { TeamProfileContent } from "@/components/pages/TeamProfileContent";
import { ConversionSection } from "@/components/sections/ConversionSection";

export const metadata: Metadata = {
  title: "Struktur Tim Profesional & Tim Halal | PT Halal Lifestyle Indonesia",
  description:
    "Didukung Konsultan Hukum & Tim Halal Supervisor berpengalaman dalam mendampingi sertifikasi halal BPJPH, penyusunan SJPH, dan audit LPH.",
};

export default function TeamProfilePage() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Navbar />
      <FloatingContactTab />
      <main className="flex-1">
        <TeamProfileContent />
        <ConversionSection />
      </main>
      <Footer />
    </div>
  );
}
