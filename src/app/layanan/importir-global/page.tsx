import type { Metadata } from "next";
import { ServiceDetailTemplate } from "@/components/pages/ServiceDetailTemplate";

export const metadata: Metadata = {
  title: "Importir & Produk Global | PT Halal Lifestyle Indonesia",
  description:
    "Solusi kepatuhan sertifikasi halal BPJPH bagi importir, distributor produk luar negeri, dan produsen global memasuki pasar Indonesia 2026.",
};

export default function ImportirGlobalPage() {
  return <ServiceDetailTemplate serviceKey="importirGlobal" />;
}
