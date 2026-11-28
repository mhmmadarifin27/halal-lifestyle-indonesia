import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingContactTab } from "@/components/ui/FloatingContactTab";
import { CeoProfileContent } from "@/components/pages/CeoProfileContent";
import { ConversionSection } from "@/components/sections/ConversionSection";

export const metadata: Metadata = {
  title: "Profil CEO — Muhammad Bobby, M.H | PT Halal Lifestyle Indonesia",
  description:
    "Biografi resmi Muhammad Bobby, M.H — CEO & Konsultan Sertifikasi Halal Profesional PT Halal Lifestyle Indonesia.",
};

export default function CeoProfilePage() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Navbar />
      <FloatingContactTab />
      <main className="flex-1">
        <CeoProfileContent />
        <ConversionSection />
      </main>
      <Footer />
    </div>
  );
}
