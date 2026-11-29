import type { Metadata } from "next";
import { ServiceDetailTemplate } from "@/components/pages/ServiceDetailTemplate";

export const metadata: Metadata = {
  title: "Pelaku Usaha Nasional | PT Halal Lifestyle Indonesia",
  description:
    "Pendampingan sertifikasi halal menyeluruh untuk UMKM, restoran, katering, hotel, distributor, BUMN, dan perusahaan skala besar di Indonesia.",
};

export default function UsahaNasionalPage() {
  return <ServiceDetailTemplate serviceKey="usahaNasional" />;
}
