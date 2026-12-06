import type { Locale } from "@/context/LanguageContext";

export const COMPANY_CONTACT = {
  name: "PT Halal Lifestyle Indonesia",
  shortName: "Halal Lifestyle Indonesia",
  taglineId: "Mendorong Indonesia Menjadi Produsen Halal Dunia",
  taglineEn: "Driving Indonesia to Become the Global Halal Producer",
  whatsappNumber: "6285764639589",
  whatsappDisplay: "+62 857-6463-9589",
  contactPerson: "Muhammad Bobby, M.H",
  email: "halallifestyle.idn@gmail.com",
  instagramHandle: "@halallifestyle.ind",
  instagramUrl: "https://instagram.com/halallifestyle.ind",
  address: "Jl. Tua Pati Naya Raya, Palembang 30134, Sumatera Selatan, Indonesia",
  credential: "Konsultan Penyelia Halal BNSP & Pendamping Reguler BPJPH",
};

export function buildWhatsAppUrl(message: string): string {
  return `https://api.whatsapp.com/send?phone=${COMPANY_CONTACT.whatsappNumber}&text=${encodeURIComponent(message)}`;
}

export interface ConsultationMessageInput {
  name: string;
  scale: string;
  category: string;
  contact: string;
  locale: Locale;
}

export function buildConsultationMessage({
  name,
  scale,
  category,
  contact,
  locale,
}: ConsultationMessageInput): string {
  if (locale === "en") {
    return [
      "Hello PT Halal Lifestyle Indonesia,",
      "I would like to request a *Free Initial Consultation for 2028 Halal Certification* with the following details:",
      "",
      `- *Name / Company:* ${name}`,
      `- *Business Scale:* ${scale}`,
      `- *Category:* ${category}`,
      `- *Contact:* ${contact}`,
      "",
      "Please advise on our next halal certification readiness steps. Thank you.",
    ].join("\n");
  }

  return [
    "Halo PT Halal Lifestyle Indonesia,",
    "Saya ingin mengajukan *Konsultasi Awal Gratis Sertifikasi Halal Menuju Wajib Halal Tahun 2028* dengan data berikut:",
    "",
    `- *Nama / Perusahaan:* ${name}`,
    `- *Skala Usaha:* ${scale}`,
    `- *Kategori Produk/Jasa:* ${category}`,
    `- *Kontak:* ${contact}`,
    "",
    "Mohon arahan mengenai langkah kesiapan sertifikasi halal usaha kami. Terima kasih.",
  ].join("\n");
}

export interface NavDropdownLink {
  label: string;
  href: string;
}

export interface NavItemConfig {
  id: string;
  label: string;
  href?: string;
  children?: NavDropdownLink[];
}

export const NAV_ITEMS: Record<Locale, NavItemConfig[]> = {
  id: [
    {
      id: "layanan",
      label: "Layanan",
      children: [
        { label: "Pendampingan SIHALAL BPJPH", href: "/layanan/sihalal" },
        { label: "Konsultasi, SJPH & Audit", href: "/layanan/sjph-audit" },
        { label: "Pelaku Usaha Nasional", href: "/layanan/usaha-nasional" },
        { label: "Importir & Produk Global", href: "/layanan/importir-global" },
      ],
    },
    {
      id: "regulasi",
      label: "Regulasi",
      href: "/regulasi",
    },
    {
      id: "profil",
      label: "Profil",
      children: [
        { label: "Tentang Kami", href: "/profil/tentang" },
        { label: "Profil CEO", href: "/profil/ceo" },
        { label: "Tim Halal", href: "/profil/tim" },
        { label: "Testimoni & Galeri", href: "/#rekam-jejak" },
      ],
    },
    {
      id: "kontak",
      label: "Kontak",
      href: "/kontak",
    },
  ],
  en: [
    {
      id: "layanan",
      label: "Services",
      children: [
        { label: "SIHALAL BPJPH Accompaniment", href: "/layanan/sihalal" },
        { label: "Advisory, SJPH & Audit", href: "/layanan/sjph-audit" },
        { label: "Indonesian Businesses", href: "/layanan/usaha-nasional" },
        { label: "Importers & Global Goods", href: "/layanan/importir-global" },
      ],
    },
    {
      id: "regulasi",
      label: "Regulation",
      href: "/regulasi",
    },
    {
      id: "profil",
      label: "Profile",
      children: [
        { label: "About Us", href: "/profil/tentang" },
        { label: "CEO Profile", href: "/profil/ceo" },
        { label: "Halal Team", href: "/profil/tim" },
        { label: "Testimonials & Gallery", href: "/#rekam-jejak" },
      ],
    },
    {
      id: "kontak",
      label: "Contact",
      href: "/kontak",
    },
  ],
};
