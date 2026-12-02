import type { Locale } from "@/context/LanguageContext";

export interface ValuePillar {
  id: string;
  number: string;
  title: Record<Locale, string>;
  description: Record<Locale, string>;
  wide?: boolean;
}

export const VALUE_PILLARS: ValuePillar[] = [
  {
    id: "berpengalaman",
    number: "01",
    title: {
      id: "Berpengalaman Lintas Skala",
      en: "Proven Cross-Scale Experience",
    },
    description: {
      id: "Berpengalaman mendampingi pelaku usaha nasional, UMKM, restoran, dapur institusi, hingga perusahaan skala besar sampai sertifikat terbit.",
      en: "Proven track record guiding MSMEs, restaurants, institutional kitchens, and major corporations through full BPJPH certification.",
    },
  },
  {
    id: "ahli-regulasi",
    number: "02",
    title: {
      id: "Ahli Regulasi & Standar Global",
      en: "Regulatory & Global Standards Experts",
    },
    description: {
      id: "Ahli dalam regulasi halal nasional, pemetaan rantai pasok (supply chain), serta penyelarasan standar halal internasional.",
      en: "Deep command of Indonesian halal legislation, complex supply chain audits, and international halal assurance benchmarks.",
    },
  },
  {
    id: "cepat-sistematis",
    number: "03",
    title: {
      id: "Cepat & Sistematis",
      en: "Fast, Structured & Time-Saving",
    },
    description: {
      id: "Proses kerja yang cepat, sistematis, dan hemat waktu melalui alur pendampingan terukur di setiap tahapan SIHALAL.",
      en: "Systematic, milestone-driven methodology that minimizes delays and streamlines every step of the SIHALAL journey.",
    },
  },
  {
    id: "praktis",
    number: "04",
    wide: true,
    title: {
      id: "Praktis & Tepat Sasaran",
      en: "Practical & Tailored to Your Business",
    },
    description: {
      id: "Penjelasan mudah dipahami, praktis, dan disesuaikan langsung dengan kondisi nyata operasional usaha Anda — tanpa bahasa regulasi yang membingungkan.",
      en: "Clear, jargon-free guidance tailored directly to your actual production realities, turning complex rules into actionable steps.",
    },
  },
  {
    id: "jangkauan-luas",
    number: "05",
    wide: true,
    title: {
      id: "Jangkauan Nasional & Internasional",
      en: "Nationwide & International Reach",
    },
    description: {
      id: "Fleksibel melayani pelaku usaha di seluruh wilayah Indonesia sekaligus mendampingi importir dan prinsipal dari berbagai negara yang masuk ke pasar nasional.",
      en: "Flexibly serving enterprises across all provinces of Indonesia as well as international importers entering the Indonesian market.",
    },
  },
];

export const GLOBAL_BENEFITS: Record<Locale, string[]> = {
  id: [
    "Memperluas pasar nasional & ekspor",
    "Meningkatkan kepercayaan konsumen",
    "Meningkatkan daya saing global",
    "Memenuhi regulasi nasional 2026",
  ],
  en: [
    "Expand domestic & export markets",
    "Strengthen consumer trust & loyalty",
    "Elevate global competitiveness",
    "Achieve full 2026 regulatory compliance",
  ],
};

export const CEO_BIOGRAPHY = {
  name: "Muhammad Bobby, M.H",
  role: {
    id: "CEO & Konsultan Sertifikasi Halal Profesional",
    en: "CEO & Professional Halal Certification Consultant",
  },
  credential: {
    id: "Konsultan Penyelia Halal BNSP • Magister Hukum",
    en: "BNSP-Certified Halal Supervisor Consultant • Master of Laws",
  },
  editorialImage: "/images/team/ceo-editorial.jpg",
  paragraphs: {
    id: [
      "Muhammad Bobby, M.H merupakan seorang profesional dan praktisi berpengalaman di bidang konsultasi Sertifikasi Halal di Indonesia. Dengan latar belakang pendidikan hukum serta pemahaman mendalam terhadap regulasi halal nasional, beliau telah berperan aktif dalam mendampingi pelaku usaha dari berbagai sektor untuk memperoleh Sertifikat Halal sesuai dengan ketentuan perundang-undangan yang berlaku.",
      "Sebagai konsultan halal, beliau memiliki kompetensi memberikan pendampingan menyeluruh — mulai dari analisis bahan baku, proses produksi, penyusunan Sistem Jaminan Produk Halal (SJPH), hingga pendampingan audit halal oleh lembaga terkait pada sektor makanan & minuman, restoran, UMKM, industri pengolahan, serta jasa logistik.",
      "Dengan pendekatan profesional, komunikatif, dan solutif, Muhammad Bobby, M.H menerjemahkan regulasi halal yang kompleks menjadi langkah praktis yang mudah dipahami. Komitmen beliau sejalan dengan visi menjadikan Indonesia sebagai pusat dan produsen halal global.",
    ],
    en: [
      "Muhammad Bobby, M.H is an experienced professional and practitioner in Halal Certification consulting in Indonesia. Backed by a Master of Laws degree and thorough command of national halal legislation, he actively guides businesses across sectors to achieve full BPJPH certification.",
      "His expertise spans end-to-end accompaniment: raw material screening, production workflow review, Halal Product Assurance System (SJPH) architecture, and formal audit facilitation across F&B, restaurants, MSMEs, manufacturing, and logistics services.",
      "Known for a communicative and solution-driven style, he translates complex regulatory mandates into clear, practical action steps — helping clients build sustainable halal culture aligned with Indonesia's vision as the world's leading halal producer.",
    ],
  },
};

export interface TeamMember {
  id: string;
  name: string;
  role: Record<Locale, string>;
  focus: Record<Locale, string>;
  image: string;
}

/**
 * Corporate Expert Team (Strictly excluding Admin as requested)
 */
export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: "ceo",
    name: "Muhammad Bobby, M.H",
    role: { id: "CEO & Lead Konsultan Halal", en: "CEO & Lead Halal Consultant" },
    focus: {
      id: "Regulasi JPH, Pendampingan SIHALAL & Strategi Kepatuhan 2026",
      en: "Halal Law, SIHALAL Advisory & 2026 Compliance Strategy",
    },
    image: "/images/team/ceo-studio.jpg",
  },
  {
    id: "konsultan-hukum",
    name: "Divisi Konsultan Hukum",
    role: { id: "Konsultan Hukum & Regulasi", en: "Legal & Regulatory Consultant" },
    focus: {
      id: "Kepatuhan UU No. 33/2014, Legalitas Usaha & Mitigasi Risiko Impor",
      en: "Law No. 33/2014 Compliance, Corporate Legal & Import Risk Mitigation",
    },
    image: "/images/team/konsultan-hukum.jpg",
  },
  {
    id: "supervisor-1",
    name: "Tim Halal Supervisor",
    role: { id: "Senior Halal Supervisor", en: "Senior Halal Supervisor" },
    focus: {
      id: "Audit Lapangan, Verifikasi Bahan Baku & Implementasi SJPH",
      en: "Field Audits, Material Verification & SJPH Implementation",
    },
    image: "/images/team/supervisor-1.jpg",
  },
  {
    id: "supervisor-2",
    name: "Tim Halal Supervisor",
    role: { id: "Halal Assurance Supervisor", en: "Halal Assurance Supervisor" },
    focus: {
      id: "Pendampingan Dokumentasi SIHALAL, Pelatihan Tim & Pra-Audit LPH",
      en: "SIHALAL Documentation, Team Training & LPH Pre-Audit",
    },
    image: "/images/team/supervisor-2.jpg",
  },
];

export interface TrustedClientLogo {
  id: string;
  client: string;
  logo: string;
}

export interface ClientTestimonial {
  id: string;
  client: string;
  location: string;
  logo: string;
  sector: Record<Locale, string>;
  quote: Record<Locale, string>;
}

/**
 * All 6 authentic client testimonials from Testimoni Layanan Sertifikasi Halal.docx
 */
export const CLIENT_TESTIMONIALS: ClientTestimonial[] = [
  {
    id: "pusri",
    client: "PT Pupuk Sriwidjaja Palembang",
    location: "Palembang",
    logo: "/images/clients/pusri.png",
    sector: { id: "Korporasi & BUMN", en: "Enterprise & SOE" },
    quote: {
      id: "Tim Halal Lifestyle Indonesia memberikan pendampingan Sertifikasi Halal yang profesional dan terstruktur hingga Sertifikat Halal BPJPH diterbitkan. Pemahaman tim terhadap regulasi halal sangat baik, sehingga seluruh proses dapat berjalan efektif dan tepat waktu.",
      en: "Halal Lifestyle Indonesia delivered professional, structured guidance until our BPJPH Halal Certificate was issued. Their deep regulatory command ensured the entire process ran efficiently and on schedule.",
    },
  },
  {
    id: "kopi-loer",
    client: "PT Kopi Loer Group",
    location: "Kopi Loer & Rumah Loer",
    logo: "/images/clients/kopi-loer.png",
    sector: { id: "F&B & Kafe Group", en: "F&B & Cafe Group" },
    quote: {
      id: "Tim Halal Lifestyle Indonesia memberikan pendampingan Sertifikasi Halal yang detail dan menyeluruh untuk Kopi Loer & Rumah Loer. Mulai dari pengecekan bahan baku hingga proses produksi, semuanya didampingi dengan baik sampai Sertifikat Halal BPJPH terbit.",
      en: "Comprehensive, detail-oriented certification assistance for Kopi Loer & Rumah Loer. From raw material inspection through production workflows, every phase was guided thoroughly until our BPJPH certificate was granted.",
    },
  },
  {
    id: "sppg",
    client: "Dapur SPPG – Wilayah Sumatera Selatan",
    location: "Sumatera Selatan",
    logo: "/images/clients/sppg-bgn.png",
    sector: { id: "Satuan Pelayanan Pemenuhan Gizi", en: "National Nutrition Kitchen (SPPG)" },
    quote: {
      id: "Tim Halal Lifestyle Indonesia mendampingi Dapur SPPG di wilayah Sumatera Selatan dengan sangat profesional hingga Sertifikat Halal BPJPH resmi terbit. Proses pendampingan dilakukan secara sistematis, edukatif, dan mudah dipahami, sehingga standar halal dapat diterapkan secara konsisten dalam operasional dapur.",
      en: "Guided our South Sumatra SPPG kitchens with outstanding professionalism until official BPJPH certification. Systematic, educational, and easy-to-follow support enabled consistent halal kitchen standards.",
    },
  },
  {
    id: "pempek-saga",
    client: "Pempek Saga – Sudi Mampir",
    location: "Palembang",
    logo: "/images/clients/pempek-saga.svg",
    sector: { id: "Kuliner Ikonik & Restoran", en: "Iconic Culinary & Restaurant" },
    quote: {
      id: "Pendampingan Sertifikasi Halal bersama Tim Halal Lifestyle Indonesia berjalan lancar dari awal hingga terbit Sertifikat Halal BPJPH. Pelayanannya cepat, komunikatif, dan sangat membantu kami meningkatkan kepercayaan pelanggan terhadap produk pempek kami.",
      en: "Smooth certification journey from start to BPJPH issuance. Fast, communicative service that significantly strengthened customer confidence in our signature pempek products.",
    },
  },
  {
    id: "sari-laut-musi",
    client: "Resto Sari Laut Musi",
    location: "Sumatera Selatan",
    logo: "/images/clients/sari-laut-musi.svg",
    sector: { id: "Restoran & Jasa Boga", en: "Restaurant & Culinary" },
    quote: {
      id: "Kami sangat puas dengan layanan pendampingan Sertifikasi Halal dari Tim Halal Lifestyle Indonesia. Seluruh tahapan didampingi secara detail hingga terbit Sertifikat Halal BPJPH, menjadikan restoran kami semakin dipercaya oleh pelanggan.",
      en: "Highly satisfied with the detailed guidance across every milestone through official BPJPH Halal certification, elevating guest trust in our restaurant.",
    },
  },
  {
    id: "lapas-banyuasin",
    client: "Dapur Lapas Kelas IIA Kabupaten Banyuasin",
    location: "Kabupaten Banyuasin",
    logo: "/images/clients/lapas-imipas.png",
    sector: { id: "Institusi Pemerintah", en: "Government Institution" },
    quote: {
      id: "Tim Halal Lifestyle Indonesia mendampingi proses Sertifikasi Halal kami dengan sangat baik hingga Sertifikat Halal BPJPH diterbitkan. Arahan yang jelas dan edukatif memudahkan penerapan standar halal dalam operasional dapur sehari-hari.",
      en: "Excellent guidance through official BPJPH Halal certification. Clear, educational instructions made daily halal kitchen compliance straightforward to sustain.",
    },
  },
];

/**
 * Trusted Client Logos displayed in the Hero "Dipercaya oleh" marquee.
 * Includes all testimonial clients plus additional verified institutional/hospital clients.
 */
export const TRUSTED_CLIENT_LOGOS: TrustedClientLogo[] = [
  ...CLIENT_TESTIMONIALS.map(({ id, client, logo }) => ({ id, client, logo })),
  {
    id: "rsia-prima-qonita",
    client: "RSIA Prima Qonita",
    logo: "/images/clients/rsia-prima-qonita.png",
  },
];

export type GalleryCategory = "all" | "sertifikat" | "dokumentasi" | "poster";

export interface GalleryItem {
  id: string;
  category: Exclude<GalleryCategory, "all">;
  src: string;
  featured?: boolean;
  title: Record<Locale, string>;
  caption: Record<Locale, string>;
}

export const PROOF_GALLERY: GalleryItem[] = [
  {
    id: "gal-pempek-saga",
    category: "sertifikat",
    featured: true,
    src: "/images/certificates/pempek-saga.jpg",
    title: { id: "Penyerahan Sertifikat Pempek Saga Sudi Mampir", en: "Halal Certificate Handover – Pempek Saga" },
    caption: { id: "Sertifikat Halal BPJPH & dokumen SJPH resmi diserahkan di Palembang.", en: "Official BPJPH Halal Certificate & SJPH delivered in Palembang." },
  },
  {
    id: "gal-pusri-fasilitas",
    category: "dokumentasi",
    featured: true,
    src: "/images/documentation/pusri-fasilitas.jpg",
    title: { id: "Pendampingan Industri PT Pupuk Sriwidjaja (Pusri)", en: "Industrial Accompaniment – PT Pupuk Sriwidjaja" },
    caption: { id: "Inspeksi fasilitas & pendampingan terstruktur sertifikasi halal BPJPH bersama tim Pusri Palembang.", en: "Facility inspection & structured BPJPH halal certification advisory with Pusri Palembang." },
  },
  {
    id: "gal-kopi-loer-outlet",
    category: "dokumentasi",
    src: "/images/documentation/pusri-audit.jpg",
    title: { id: "Audit & Pendampingan PT Kopi Loer Group", en: "Field Audit – PT Kopi Loer Group" },
    caption: { id: "Pendampingan menyeluruh pengecekan bahan baku hingga proses produksi Kopi Loer & Rumah Loer.", en: "Comprehensive raw material screening & operational review for Kopi Loer & Rumah Loer." },
  },
  {
    id: "gal-kopi-loer-cafe",
    category: "dokumentasi",
    src: "/images/documentation/kopi-loer-cafe.jpg",
    title: { id: "Verifikasi Outlet & Menu Kopi Loer", en: "Outlet & Menu Verification – Kopi Loer" },
    caption: { id: "Verifikasi daftar menu, bahan minuman, dan implementasi SJPH bersama tim Kopi Loer.", en: "Menu list, beverage ingredient screening, and SJPH implementation with Kopi Loer." },
  },
  {
    id: "gal-lapas",
    category: "sertifikat",
    src: "/images/certificates/lapas-banyuasin.jpg",
    title: { id: "Penyerahan Sertifikat Lapas Kelas IIA Banyuasin", en: "Certificate Handover – Lapas Kelas IIA Banyuasin" },
    caption: { id: "Penerbitan Sertifikat Halal BPJPH untuk dapur institusi Banyuasin.", en: "BPJPH Halal Certification achieved for institutional kitchen operations." },
  },
  {
    id: "gal-sppg-cert",
    category: "sertifikat",
    src: "/images/certificates/sppg-palembang.jpg",
    title: { id: "Penyerahan Sertifikat Dapur SPPG Badan Gizi Nasional", en: "Certificate Handover – National Nutrition SPPG" },
    caption: { id: "Pendampingan penuh dapur SPPG hingga terbit sertifikat halal resmi.", en: "Full-cycle SPPG kitchen certification through official BPJPH issuance." },
  },
  {
    id: "gal-workshop-santika",
    category: "sertifikat",
    src: "/images/certificates/workshop-santika.jpg",
    title: { id: "Workshop Halal Lifestyle Untuk Umat – Hotel Santika", en: "Halal Lifestyle Workshop – Santika Hotel" },
    caption: { id: "Pelatihan peningkatan kapasitas pendamping PPH Korwil Sumatera Selatan.", en: "Halal capacity-building workshop across South Sumatra." },
  },
  {
    id: "gal-kayu-manis",
    category: "dokumentasi",
    src: "/images/documentation/audit-resto-kayu-manis.jpg",
    title: { id: "Audit & Pendampingan Lapangan Resto Kayu Manis", en: "On-site Field Audit – Kayu Manis Restaurant" },
    caption: { id: "Verifikasi fasilitas dapur dan bahan baku langsung oleh tim supervisor.", en: "Direct kitchen & ingredient verification by our halal supervisor team." },
  },
  {
    id: "gal-sppg-oku",
    category: "dokumentasi",
    src: "/images/documentation/sppg-oku-timur.jpg",
    title: { id: "Pendampingan SPPG Badan Gizi Nasional OKU Timur", en: "Field Assistance – SPPG OKU Timur" },
    caption: { id: "Implementasi standar SJPH di fasilitas dapur pemenuhan gizi.", en: "Implementing SJPH compliance standards in regional nutrition facilities." },
  },
  {
    id: "gal-konsultasi",
    category: "dokumentasi",
    src: "/images/documentation/konsultasi-sjph.jpg",
    title: { id: "Sesi Konsultasi & Penyusunan Dokumen SJPH", en: "SJPH Consultation & Documentation Session" },
    caption: { id: "Pendampingan interaktif pemetaan bahan dan input portal SIHALAL.", en: "Interactive ingredient mapping and SIHALAL registration session." },
  },
  {
    id: "gal-umkm",
    category: "sertifikat",
    src: "/images/certificates/umkm-kuliner.jpg",
    title: { id: "Penyerahan Sertifikat Halal Pelaku UMKM", en: "MSME Halal Certificate Handover" },
    caption: { id: "Mendampingi pelaku usaha kuliner lokal naik kelas dengan sertifikat halal.", en: "Empowering local culinary MSMEs with official halal certification." },
  },
  {
    id: "gal-poster-reguler",
    category: "poster",
    src: "/images/posters/poster-reguler.jpg",
    title: { id: "Program Pendampingan Sertifikasi Halal Reguler", en: "Regular Halal Certification Advisory" },
    caption: { id: "Layanan full-service mudah, cepat, dan amanah hingga terbit halal.", en: "Easy, fast, trustworthy full-service advisory until certified." },
  },
  {
    id: "gal-poster-logistik",
    category: "poster",
    src: "/images/posters/poster-logistik.jpg",
    title: { id: "Sertifikasi Halal Usaha Jasa Logistik", en: "Halal Certification for Logistics Services" },
    caption: { id: "Solusi kepatuhan UU No. 33/2014 untuk sektor distribusi & logistik.", en: "Law No. 33/2014 compliance program for distribution & logistics." },
  },
  {
    id: "gal-poster-hotel",
    category: "poster",
    src: "/images/posters/poster-hotel-resto.jpg",
    title: { id: "Sertifikasi Halal Restoran & Hotel", en: "Hotel & Restaurant Halal Certification" },
    caption: { id: "Meningkatkan kepercayaan tamu dan daya saing industri hospitality.", en: "Elevating guest trust and hospitality competitiveness." },
  },
  {
    id: "gal-poster-catering",
    category: "poster",
    src: "/images/posters/poster-catering.jpg",
    title: { id: "Sertifikasi Halal Usaha Jasa Boga & Catering", en: "Catering & Foodservice Halal Program" },
    caption: { id: "Mendukung kepatuhan halal katering & program pemenuhan gizi nasional.", en: "Supporting halal compliance for catering & national nutrition programs." },
  },
];
