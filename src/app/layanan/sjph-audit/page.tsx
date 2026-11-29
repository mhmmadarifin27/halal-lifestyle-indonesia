import type { Metadata } from "next";
import { ServiceDetailTemplate } from "@/components/pages/ServiceDetailTemplate";

export const metadata: Metadata = {
  title: "Konsultasi, SJPH & Audit | PT Halal Lifestyle Indonesia",
  description:
    "Penyusunan Sistem Jaminan Produk Halal (SJPH), pelatihan tim & penyelia halal, serta simulasi audit internal bersama konsultan berpengalaman.",
};

export default function SjphAuditPage() {
  return <ServiceDetailTemplate serviceKey="sjphAudit" />;
}
