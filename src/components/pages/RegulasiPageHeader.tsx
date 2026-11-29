"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";
import { PageHeaderBanner } from "@/components/ui/PageHeaderBanner";

export function RegulasiPageHeader() {
  const { locale } = useLanguage();

  return (
    <PageHeaderBanner
      breadcrumbs={[
        { label: locale === "id" ? "Beranda" : "Home", href: "/" },
        { label: locale === "id" ? "Regulasi" : "Regulation" },
      ]}
      title={
        locale === "id"
          ? "Kewajiban Regulasi Halal Nasional 2026"
          : "2026 National Halal Regulatory Mandate"
      }
      subtitle={
        locale === "id"
          ? "Mulai 2026, seluruh produk dan jasa yang beredar, diproduksi, diimpor, maupun diperdagangkan di wilayah Indonesia wajib memiliki Sertifikat Halal resmi BPJPH."
          : "Starting 2026, all products and services distributed, manufactured, imported, or traded in Indonesia must hold official BPJPH Halal Certification."
      }
    />
  );
}
