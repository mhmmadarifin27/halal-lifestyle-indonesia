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
          ? "Menuju Wajib Halal Tahun 2028"
          : "Toward 2028 Mandatory Halal Regulation"
      }
      subtitle={
        locale === "id"
          ? "Menuju Wajib Halal Tahun 2028, seluruh produk dan jasa yang beredar, diproduksi, diimpor, maupun diperdagangkan di wilayah Indonesia wajib memiliki Sertifikat Halal resmi BPJPH."
          : "Ahead of the 2028 Halal Mandate, all products and services distributed, manufactured, imported, or traded in Indonesia must hold official BPJPH Halal Certification."
      }
    />
  );
}
