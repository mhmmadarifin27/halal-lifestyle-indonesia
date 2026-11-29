import type { Metadata } from "next";
import { ServiceDetailTemplate } from "@/components/pages/ServiceDetailTemplate";

export const metadata: Metadata = {
  title: "Pendampingan SIHALAL BPJPH | PT Halal Lifestyle Indonesia",
  description:
    "Layanan pendampingan pendaftaran, verifikasi dokumen, hingga penerbitan Sertifikat Halal resmi melalui portal SIHALAL BPJPH.",
};

export default function SihalalPage() {
  return <ServiceDetailTemplate serviceKey="sihalal" />;
}
