import type { Locale } from "@/context/LanguageContext";

export type CategoryFilter = "all" | "produk" | "jasa" | "impor";

export interface RegulatoryCategory {
  id: string;
  number: string;
  filter: Exclude<CategoryFilter, "all">;
  iconKey:
    | "utensils"
    | "sparkles"
    | "pill"
    | "flask"
    | "shoppingBag"
    | "package"
    | "truck"
    | "scissors"
    | "warehouse"
    | "store"
    | "factory"
    | "globe";
  title: Record<Locale, string>;
  subtitle: Record<Locale, string>;
  tag: Record<Locale, string>;
}

export const REGULATORY_CATEGORIES_2026: RegulatoryCategory[] = [
  {
    id: "makanan-minuman",
    number: "01",
    filter: "produk",
    iconKey: "utensils",
    title: { id: "Makanan & Minuman", en: "Food & Beverages" },
    subtitle: {
      id: "Olahan, kemasan, katering, restoran, kafe, hingga bahan tambahan pangan.",
      en: "Processed foods, packaged drinks, catering, restaurants, cafes, and additives.",
    },
    tag: { id: "Produk", en: "Product" },
  },
  {
    id: "kosmetik",
    number: "02",
    filter: "produk",
    iconKey: "sparkles",
    title: { id: "Kosmetik & Perawatan Tubuh", en: "Cosmetics & Personal Care" },
    subtitle: {
      id: "Skincare, riasan, parfum, sabun, sampo, dan produk kebersihan diri.",
      en: "Skincare, makeup, fragrance, soaps, shampoos, and hygiene essentials.",
    },
    tag: { id: "Produk", en: "Product" },
  },
  {
    id: "obat-suplemen",
    number: "03",
    filter: "produk",
    iconKey: "pill",
    title: { id: "Obat Tradisional & Suplemen", en: "Traditional Medicine & Supplements" },
    subtitle: {
      id: "Jamu, herbal terstandar, fitofarmaka, vitamin, dan suplemen kesehatan.",
      en: "Herbal remedies, vitamins, nutraceuticals, and health supplements.",
    },
    tag: { id: "Produk", en: "Product" },
  },
  {
    id: "kimia-biologi",
    number: "04",
    filter: "produk",
    iconKey: "flask",
    title: {
      id: "Produk Kimiawi, Biologi & Rekayasa Genetik",
      en: "Chemical, Biological & Genetically Engineered Products",
    },
    subtitle: {
      id: "Bahan baku industri, enzim, bahan penolong, serta produk bioteknologi.",
      en: "Industrial ingredients, enzymes, processing aids, and biotech outputs.",
    },
    tag: { id: "Produk", en: "Product" },
  },
  {
    id: "barang-gunaan",
    number: "05",
    filter: "produk",
    iconKey: "shoppingBag",
    title: { id: "Barang Gunaan Tertentu", en: "Selected Consumer Goods" },
    subtitle: {
      id: "Sandang, penutup kepala, aksesori, perlengkapan rumah tangga & kemasan makanan.",
      en: "Apparel, leather goods, household items, and food-contact packaging.",
    },
    tag: { id: "Produk", en: "Product" },
  },
  {
    id: "konsumsi-harian",
    number: "06",
    filter: "produk",
    iconKey: "package",
    title: { id: "Produk Konsumsi Harian", en: "Daily Consumer Products" },
    subtitle: {
      id: "Kebutuhan rumah tangga dan barang konsumsi rutin yang beredar di ritel.",
      en: "Everyday household consumables circulating across retail channels.",
    },
    tag: { id: "Produk", en: "Product" },
  },
  {
    id: "jasa-pendistribusian",
    number: "07",
    filter: "jasa",
    iconKey: "truck",
    title: { id: "Jasa Pendistribusian", en: "Distribution & Logistics Services" },
    subtitle: {
      id: "Armada pengiriman, ekspedisi, dan rantai distribusi bebas kontaminasi najis.",
      en: "Transport fleets, freight forwarding, and contamination-free logistics.",
    },
    tag: { id: "Jasa", en: "Service" },
  },
  {
    id: "jasa-penyembelihan",
    number: "08",
    filter: "jasa",
    iconKey: "scissors",
    title: { id: "Jasa Penyembelihan", en: "Slaughtering Services (RPH/RPU)" },
    subtitle: {
      id: "Rumah Potong Hewan & Unggas dengan juru sembelih halal bersertifikat.",
      en: "Abattoirs and poultry processing units with certified halal slaughterers.",
    },
    tag: { id: "Jasa", en: "Service" },
  },
  {
    id: "jasa-penyimpanan",
    number: "09",
    filter: "jasa",
    iconKey: "warehouse",
    title: { id: "Jasa Penyimpanan", en: "Warehousing & Cold Storage" },
    subtitle: {
      id: "Gudang logistik, cold storage, dan fasilitas penyimpanan bahan & produk jadi.",
      en: "Warehouses, cold-chain facilities, and segregated product storage.",
    },
    tag: { id: "Jasa", en: "Service" },
  },
  {
    id: "jasa-penjualan",
    number: "10",
    filter: "jasa",
    iconKey: "store",
    title: { id: "Jasa Penjualan", en: "Retail & Sales Services" },
    subtitle: {
      id: "Gerai ritel, supermarket, distributor penjualan, serta layanan penyajian.",
      en: "Retail outlets, supermarkets, trade distributors, and food service counters.",
    },
    tag: { id: "Jasa", en: "Service" },
  },
  {
    id: "jasa-pengolahan",
    number: "11",
    filter: "jasa",
    iconKey: "factory",
    title: { id: "Jasa Pengolahan", en: "Processing & Manufacturing Services" },
    subtitle: {
      id: "Maklon, jasa produksi, pengemasan ulang, dan fasilitas pengolahan pangan.",
      en: "Contract manufacturing, toll processing, repacking, and food kitchens.",
    },
    tag: { id: "Jasa", en: "Service" },
  },
  {
    id: "produk-impor",
    number: "12",
    filter: "impor",
    iconKey: "globe",
    title: {
      id: "Seluruh Produk Impor Masuk Pasar Indonesia",
      en: "All Imported Products Entering Indonesia",
    },
    subtitle: {
      id: "Wajib registrasi sertifikat halal luar negeri atau sertifikasi BPJPH sebelum beredar.",
      en: "Mandatory foreign halal certificate registration or BPJPH certification before entry.",
    },
    tag: { id: "Impor", en: "Import" },
  },
];
