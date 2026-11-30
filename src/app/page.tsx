import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingContactTab } from "@/components/ui/FloatingContactTab";
import { HeroGateway } from "@/components/sections/HeroGateway";
import { AudienceScopeSection } from "@/components/sections/AudienceScopeSection";
import { RegulatoryTeaserSection } from "@/components/sections/RegulatoryTeaserSection";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { ProofGallerySection } from "@/components/sections/ProofGallerySection";
import { ConversionSection } from "@/components/sections/ConversionSection";

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Navbar />
      <FloatingContactTab />
      <main className="flex-1">
        <HeroGateway />
        <AudienceScopeSection />
        <WhyChooseUs />
        <RegulatoryTeaserSection />
        <TestimonialsSection />
        <ProofGallerySection />
        <ConversionSection />
      </main>
      <Footer />
    </div>
  );
}
