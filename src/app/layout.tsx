import type { Metadata } from "next";
import "@fontsource/plus-jakarta-sans/latin-600.css";
import "@fontsource/plus-jakarta-sans/latin-700.css";
import "@fontsource/plus-jakarta-sans/latin-800.css";
import "@fontsource/inter/latin-400.css";
import "@fontsource/inter/latin-500.css";
import "@fontsource/inter/latin-600.css";
import "@fontsource/inter/latin-700.css";
import "./globals.css";
import { AppProviders } from "@/components/providers/AppProviders";
import { COMPANY_CONTACT } from "@/data/siteConfig";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.halallifestyleind.id"),
  alternates: {
    canonical: "/",
  },
  title:
    "PT Halal Lifestyle Indonesia | Jasa Konsultasi & Pendampingan Sertifikasi Halal BPJPH",
  description:
    "Mendorong Indonesia Menjadi Produsen Halal Dunia. Layanan konsultasi sertifikasi halal, pendampingan SIHALAL BPJPH, penyusunan SJPH, pelatihan halal, dan audit internal bagi UMKM, perusahaan nasional, serta importir menuju Wajib Halal Tahun 2028.",
  keywords: [
    "PT Halal Lifestyle Indonesia",
    "Jasa Konsultasi Sertifikasi Halal",
    "Pendampingan SIHALAL BPJPH",
    "Wajib Halal Tahun 2028",
    "Sistem Jaminan Produk Halal SJPH",
    "Konsultan Halal Palembang",
    "Sertifikasi Halal Produk Impor",
    "Muhammad Bobby MH",
  ],
  openGraph: {
    title: "PT Halal Lifestyle Indonesia — Mendorong Indonesia Menjadi Produsen Halal Dunia",
    description:
      "Mitra strategis pendampingan Sertifikasi Halal BPJPH bagi pelaku usaha nasional dan importir menuju Wajib Halal Tahun 2028.",
    type: "website",
    locale: "id_ID",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      name: COMPANY_CONTACT.name,
      description:
        "Jasa Konsultasi & Pendampingan Sertifikasi Halal BPJPH, penyusunan SJPH, pelatihan halal, dan audit internal untuk pelaku usaha nasional dan importir.",
      email: COMPANY_CONTACT.email,
      telephone: COMPANY_CONTACT.whatsappDisplay,
      address: {
        "@type": "PostalAddress",
        streetAddress: "Jl. Tua Pati Naya Raya",
        addressLocality: "Palembang",
        addressRegion: "Sumatera Selatan",
        postalCode: "30134",
        addressCountry: "ID",
      },
      sameAs: [COMPANY_CONTACT.instagramUrl],
    },
    {
      "@type": "ProfessionalService",
      name: `${COMPANY_CONTACT.name} — Konsultan Sertifikasi Halal BPJPH`,
      serviceType: [
        "Konsultasi Sertifikasi Halal",
        "Pendampingan SIHALAL BPJPH",
        "Penyusunan Sistem Jaminan Produk Halal (SJPH)",
        "Pelatihan Halal Karyawan",
        "Audit Internal & Perpanjangan Sertifikat Halal",
      ],
      areaServed: {
        "@type": "Country",
        name: "Indonesia",
      },
      telephone: COMPANY_CONTACT.whatsappDisplay,
    },
  ],
};

const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem("hl-brand-theme");if(t==="purple"||t==="blue"){document.documentElement.setAttribute("data-theme",t);}}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className="h-full antialiased"
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="min-h-full flex flex-col bg-white text-[#334155]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
