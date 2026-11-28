import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingContactTab } from "@/components/ui/FloatingContactTab";
import { ContactPageContent } from "@/components/pages/ContactPageContent";
import { ConversionSection } from "@/components/sections/ConversionSection";

export const metadata: Metadata = {
  title: "Kontak & Lokasi Kantor | PT Halal Lifestyle Indonesia",
  description:
    "Hubungi tim konsultan sertifikasi halal PT Halal Lifestyle Indonesia via WhatsApp, email, formulir konsultasi gratis, atau kunjungi kantor kami di Palembang.",
};

export default function KontakPage() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Navbar />
      <FloatingContactTab />
      <main className="flex-1">
        <ContactPageContent />
        <ConversionSection />
      </main>
      <Footer />
    </div>
  );
}
