import type { Locale } from "@/context/LanguageContext";

export type ServicePageKey =
  | "sihalal"
  | "sjphAudit"
  | "usahaNasional"
  | "importirGlobal";

export interface BilingualScopeRow {
  label: Record<Locale, string>;
  detail: Record<Locale, string>;
}

export interface BilingualProcessStep {
  step: string;
  title: Record<Locale, string>;
  desc: Record<Locale, string>;
}

export interface BilingualRelatedLink {
  label: Record<Locale, string>;
  href: string;
}

export interface ServiceDetailContent {
  breadcrumbLabel: Record<Locale, string>;
  title: Record<Locale, string>;
  subtitle: Record<Locale, string>;
  featuredImage: string;
  featuredCaption: Record<Locale, string>;
  scopeHeading: Record<Locale, string>;
  scopeIntro: Record<Locale, string>;
  scopeRows: BilingualScopeRow[];
  processHeading: Record<Locale, string>;
  processSteps: BilingualProcessStep[];
  deliverables: Record<Locale, string[]>;
  relatedServices: BilingualRelatedLink[];
}

export const SERVICE_PAGES_DATA: Record<ServicePageKey, ServiceDetailContent> = {
  sihalal: {
    breadcrumbLabel: {
      id: "Pendampingan SIHALAL BPJPH",
      en: "SIHALAL BPJPH Accompaniment",
    },
    title: {
      id: "Pendampingan SIHALAL BPJPH",
      en: "SIHALAL BPJPH Accompaniment",
    },
    subtitle: {
      id: "Pendampingan penuh mulai dari pembuatan akun SIHALAL, verifikasi legalitas & bahan baku, koordinasi LPH, hingga Sertifikat Halal BPJPH terbit.",
      en: "Full accompaniment from SIHALAL account setup, legality & ingredient verification, and LPH coordination through official BPJPH certificate issuance.",
    },
    featuredImage: "/images/documentation/pendampingan-umkm.jpg",
    featuredCaption: {
      id: "Dokumentasi pendampingan verifikasi berkas & pendaftaran SIHALAL BPJPH.",
      en: "Documentation of BPJPH SIHALAL file verification and registration accompaniment.",
    },
    scopeHeading: {
      id: "Lingkup pendampingan portal SIHALAL.",
      en: "Scope of SIHALAL portal accompaniment.",
    },
    scopeIntro: {
      id: "Kami membantu menyiapkan seluruh kelengkapan administrasi dan teknis pada sistem SIHALAL BPJPH sehingga proses pengajuan berjalan lancar tanpa revisi berulang.",
      en: "We prepare all administrative and technical requirements inside the BPJPH SIHALAL system so your submission proceeds smoothly without repeated revisions.",
    },
    scopeRows: [
      {
        label: { id: "Legalitas & akun SIHALAL", en: "Legality & SIHALAL account" },
        detail: {
          id: "Verifikasi NIB, KBLI, data pelaku usaha, penyelia halal, serta aktivasi akun resmi SIHALAL BPJPH.",
          en: "Verification of NIB, KBLI, business entity data, halal supervisor, and official BPJPH SIHALAL account activation.",
        },
      },
      {
        label: { id: "Matriks bahan & produk", en: "Material & product matrix" },
        detail: {
          id: "Penyusunan daftar produk, komposisi bahan, dokumen halal pemasok, serta penelusuran titik kritis.",
          en: "Structuring product lists, ingredient compositions, supplier halal certificates, and critical-point traceability.",
        },
      },
      {
        label: { id: "Unggah & validasi berkas", en: "Document upload & validation" },
        detail: {
          id: "Input menyeluruh dokumen SJPH, diagram alur produksi, fasilitas, dan surat permohonan sertifikasi.",
          en: "Complete submission of SJPH documents, production flow diagrams, facility records, and certification applications.",
        },
      },
      {
        label: { id: "Koordinasi LPH & Fatwa", en: "LPH & Fatwa coordination" },
        detail: {
          id: "Pemantauan verifikasi BPJPH, penjadwalan pemeriksaan LPH, hingga terbitnya Ketetapan Halal & Sertifikat.",
          en: "Monitoring BPJPH verification, LPH inspection scheduling, through Fatwa Decree and Certificate issuance.",
        },
      },
    ],
    processHeading: {
      id: "Empat Tahap Menuju Sertifikat Halal BPJPH",
      en: "Four Stages to BPJPH Halal Certification",
    },
    processSteps: [
      {
        step: "01",
        title: { id: "Analisis Awal & Skema", en: "Baseline & Scheme Review" },
        desc: {
          id: "Menentukan jalur reguler atau self-declare serta memetakan kelengkapan NIB dan daftar produk.",
          en: "Determining regular or self-declare pathways while mapping NIB readiness and product lists.",
        },
      },
      {
        step: "02",
        title: { id: "Kompilasi Dokumen SIHALAL", en: "SIHALAL File Compilation" },
        desc: {
          id: "Menyusun matriks bahan baku, bukti halal pemasok, dan berkas penyelia halal sesuai format BPJPH.",
          en: "Preparing raw material matrices, supplier halal proofs, and halal supervisor files to BPJPH standards.",
        },
      },
      {
        step: "03",
        title: { id: "Pengajuan & Monitoring", en: "Submission & Monitoring" },
        desc: {
          id: "Input data lengkap di portal SIHALAL, pemantauan STTD, dan komunikasi aktif bersama LPH.",
          en: "Full data entry on the SIHALAL portal, STTD tracking, and active coordination with the LPH.",
        },
      },
      {
        step: "04",
        title: { id: "Audit & Terbit Sertifikat", en: "Audit & Certificate Issuance" },
        desc: {
          id: "Pendampingan saat pemeriksaan auditor hingga keputusan Komisi Fatwa dan pengunduhan sertifikat.",
          en: "On-site audit guidance through Fatwa Commission approval and official certificate download.",
        },
      },
    ],
    deliverables: {
      id: [
        "Akun SIHALAL terverifikasi & bebas kendala administrasi",
        "Matriks bahan baku tervalidasi sesuai regulasi BPJPH",
        "Monitoring progres pengajuan secara transparan",
        "Sertifikat Halal resmi BPJPH siap digunakan",
      ],
      en: [
        "Verified SIHALAL account free of administrative bottlenecks",
        "Validated raw material matrix compliant with BPJPH rules",
        "Transparent real-time application progress tracking",
        "Official BPJPH Halal Certificate ready for commercial use",
      ],
    },
    relatedServices: [
      {
        label: { id: "Konsultasi, SJPH & Audit", en: "Advisory, SJPH & Audit" },
        href: "/layanan/sjph-audit",
      },
      {
        label: { id: "Pelaku Usaha Nasional", en: "Indonesian Businesses" },
        href: "/layanan/usaha-nasional",
      },
      {
        label: { id: "Importir & Produk Global", en: "Importers & Global Goods" },
        href: "/layanan/importir-global",
      },
      {
        label: { id: "Kewajiban Regulasi Tahun 2028", en: "2028 Mandatory Compliance" },
        href: "/regulasi",
      },
    ],
  },

  sjphAudit: {
    breadcrumbLabel: {
      id: "Konsultasi, SJPH & Audit",
      en: "Advisory, SJPH & Audit",
    },
    title: {
      id: "Konsultasi, SJPH & Audit Halal",
      en: "Halal Advisory, SJPH & Audit",
    },
    subtitle: {
      id: "Membangun Sistem Jaminan Produk Halal (SJPH) yang rapi, aplikatif, serta melatih tim internal agar siap menghadapi pemeriksaan auditor LPH.",
      en: "Building a structured, practical Halal Product Assurance System (SJPH) and training internal teams for smooth LPH auditor inspections.",
    },
    featuredImage: "/images/documentation/audit-resto-kayu-manis.jpg",
    featuredCaption: {
      id: "Dokumentasi inspeksi fasilitas produksi dan simulasi audit lapangan bersama tim klien.",
      en: "Documentation of production facility inspection and on-site pre-audit simulation with client teams.",
    },
    scopeHeading: {
      id: "Lingkup penyusunan SJPH & kesiapan audit.",
      en: "Scope of SJPH design & audit readiness.",
    },
    scopeIntro: {
      id: "Kami mempelajari operasional harian usaha Anda, memeriksa praktik produksi secara langsung, lalu menyusun dokumen SJPH serta langkah perbaikan yang konkret.",
      en: "We study your daily operations, inspect production practices on site, and craft practical SJPH manuals alongside concrete corrective actions.",
    },
    scopeRows: [
      {
        label: { id: "Manual & SOP SJPH", en: "SJPH Manual & SOPs" },
        detail: {
          id: "Penyusunan kebijakan halal, tim manajemen halal, prosedur seleksi bahan baru, serta catatan produksi.",
          en: "Drafting halal policies, halal management teams, new ingredient screening procedures, and production logs.",
        },
      },
      {
        label: { id: "Pemeriksaan fasilitas", en: "Facility inspection" },
        detail: {
          id: "Evaluasi alur dapur/pabrik, peralatan, area penyimpanan, pencucian, dan pencegahan kontaminasi silang.",
          en: "Evaluating kitchen/plant flows, equipment, storage, washing protocols, and cross-contamination prevention.",
        },
      },
      {
        label: { id: "Pelatihan tim & karyawan", en: "Team & staff training" },
        detail: {
          id: "Peningkatan pemahaman standar halal bagi manajemen, penyelia halal, tim pembelian, dan staf operasional.",
          en: "Upskilling management, halal supervisors, procurement teams, and operational staff on halal standards.",
        },
      },
      {
        label: { id: "Simulasi & audit internal", en: "Simulation & internal audit" },
        detail: {
          id: "Uji kesiapan menyeluruh (pre-audit) sebelum kedatangan auditor LPH sekaligus pendampingan perpanjangan.",
          en: "Comprehensive pre-audit readiness checks ahead of LPH visits plus ongoing certificate renewal support.",
        },
      },
    ],
    processHeading: {
      id: "Membangun Sistem Halal yang Berkelanjutan",
      en: "Building a Sustainable Halal Assurance System",
    },
    processSteps: [
      {
        step: "01",
        title: { id: "Gap Analysis Lapangan", en: "On-Site Gap Analysis" },
        desc: {
          id: "Meninjau kondisi dapur, pabrik, bahan baku, dan SOP eksisting dibandingkan standar SJPH BPJPH.",
          en: "Reviewing kitchens, plants, raw materials, and existing SOPs against official BPJPH SJPH criteria.",
        },
      },
      {
        step: "02",
        title: { id: "Penyusunan Manual SJPH", en: "SJPH Manual Drafting" },
        desc: {
          id: "Merancang dokumen kebijakan, formulir pencatatan, dan tata kelola halal yang mudah dijalankan tim.",
          en: "Designing clear policies, record-keeping forms, and halal governance easy for your team to operate.",
        },
      },
      {
        step: "03",
        title: { id: "Training & Implementasi", en: "Training & Rollout" },
        desc: {
          id: "Pelatihan langsung untuk penyelia halal dan karyawan agar standar halal diterapkan konsisten.",
          en: "Hands-on training for halal supervisors and staff to ensure consistent daily compliance.",
        },
      },
      {
        step: "04",
        title: { id: "Simulasi Audit & Review", en: "Mock Audit & Review" },
        desc: {
          id: "Audit internal menyeluruh untuk menutup potensi temuan sebelum pemeriksaan resmi auditor LPH.",
          en: "Thorough internal pre-audit to resolve potential findings before official LPH auditor inspection.",
        },
      },
    ],
    deliverables: {
      id: [
        "Dokumen Manual SJPH lengkap & siap audit",
        "SOP operasional bahan, produksi, dan penyimpanan",
        "Materi & dokumentasi pelatihan halal internal",
        "Laporan audit internal & daftar tindakan korektif",
      ],
      en: [
        "Complete, audit-ready SJPH Manual documentation",
        "Operational SOPs for materials, production, and storage",
        "Internal halal training materials & attendance records",
        "Internal audit report & corrective action checklist",
      ],
    },
    relatedServices: [
      {
        label: { id: "Pendampingan SIHALAL BPJPH", en: "SIHALAL BPJPH Accompaniment" },
        href: "/layanan/sihalal",
      },
      {
        label: { id: "Pelaku Usaha Nasional", en: "Indonesian Businesses" },
        href: "/layanan/usaha-nasional",
      },
      {
        label: { id: "Importir & Produk Global", en: "Importers & Global Goods" },
        href: "/layanan/importir-global",
      },
      {
        label: { id: "Kewajiban Regulasi Tahun 2028", en: "2028 Mandatory Compliance" },
        href: "/regulasi",
      },
    ],
  },

  usahaNasional: {
    breadcrumbLabel: {
      id: "Pelaku Usaha Nasional",
      en: "Indonesian Businesses",
    },
    title: {
      id: "Layanan Pelaku Usaha Nasional",
      en: "Services for Indonesian Businesses",
    },
    subtitle: {
      id: "Pendampingan menyeluruh bagi UMKM, restoran, katering, distributor, institusi, hingga korporasi skala besar di seluruh Indonesia sampai Sertifikat Halal BPJPH terbit.",
      en: "End-to-end accompaniment for MSMEs, restaurants, catering, distributors, institutions, and large corporations across Indonesia until BPJPH certification is issued.",
    },
    featuredImage: "/images/documentation/pusri-fasilitas.jpg",
    featuredCaption: {
      id: "Dokumentasi kunjungan dan peninjauan fasilitas produksi pelaku usaha nasional.",
      en: "Documentation of on-site facility visits and production reviews for Indonesian enterprises.",
    },
    scopeHeading: {
      id: "Solusi tepat guna bagi bisnis di Indonesia.",
      en: "Tailored halal solutions for businesses across Indonesia.",
    },
    scopeIntro: {
      id: "Baik usaha kuliner berkembang, jaringan restoran, dapur institusi, maupun pabrik pengolahan, pendekatan kami menyesuaikan skala dan kebutuhan operasional Anda.",
      en: "Whether you operate a growing culinary brand, restaurant chain, institutional kitchen, or manufacturing plant, our workflow adapts to your operational scale.",
    },
    scopeRows: [
      {
        label: { id: "UMKM & Kuliner", en: "MSMEs & Culinary" },
        detail: {
          id: "Pendampingan praktis bagi produsen makanan, minuman, bakery, kafe, dan usaha rumahan naik kelas.",
          en: "Practical guidance for food, beverage, bakery, café, and scaling home-based producers.",
        },
      },
      {
        label: { id: "Restoran, Hotel & Katering", en: "Restaurants, Hotels & Catering" },
        detail: {
          id: "Audit dapur terpusat, menu multi-outlet, dapur SPPG, serta katering skala institusi dan korporasi.",
          en: "Central kitchen audits, multi-outlet menus, SPPG kitchens, and institutional or corporate catering.",
        },
      },
      {
        label: { id: "Industri & Manufaktur", en: "Industry & Manufacturing" },
        detail: {
          id: "Tata kelola SJPH komprehensif untuk lini produksi besar, gudang bahan, serta pengemasan massal.",
          en: "Comprehensive SJPH governance for large-scale production lines, ingredient warehouses, and mass packaging.",
        },
      },
      {
        label: { id: "Distribusi & Jasa Logistik", en: "Distribution & Logistics" },
        detail: {
          id: "Kepatuhan penyimpanan, transportasi dingin, dan distribusi agar integritas produk halal tetap terjaga.",
          en: "Compliant storage, cold-chain transport, and distribution safeguarding halal product integrity.",
        },
      },
    ],
    processHeading: {
      id: "Alur Pendampingan Usaha Nasional",
      en: "Indonesian Business Accompaniment Workflow",
    },
    processSteps: [
      {
        step: "01",
        title: { id: "Pemetaan Skala Usaha", en: "Business Scale Mapping" },
        desc: {
          id: "Menentukan skema sertifikasi paling efisien berdasarkan jumlah produk, outlet, dan fasilitas.",
          en: "Selecting the most efficient certification scheme based on SKUs, outlets, and facility count.",
        },
      },
      {
        step: "02",
        title: { id: "Screening Bahan & Dapur", en: "Material & Kitchen Screening" },
        desc: {
          id: "Memeriksa seluruh daftar bahan, pemasok, dan alur pengolahan di lokasi produksi.",
          en: "Inspecting every ingredient, supplier document, and processing flow at your production site.",
        },
      },
      {
        step: "03",
        title: { id: "Pendaftaran & SJPH", en: "Registration & SJPH" },
        desc: {
          id: "Menyiapkan dokumen SJPH serta menuntaskan pendaftaran di portal SIHALAL BPJPH.",
          en: "Preparing SJPH manuals and completing full registration on the BPJPH SIHALAL portal.",
        },
      },
      {
        step: "04",
        title: { id: "Audit LPH & Sertifikasi", en: "LPH Audit & Certification" },
        desc: {
          id: "Mendampingi tim saat audit hingga Sertifikat Halal resmi terbit dan siap dipublikasikan.",
          en: "Guiding your team through LPH inspection until your official Halal Certificate is issued.",
        },
      },
    ],
    deliverables: {
      id: [
        "Skema sertifikasi halal paling sesuai untuk skala usaha",
        "Verifikasi penuh bahan baku, menu, dan fasilitas produksi",
        "Pendampingan langsung saat inspeksi auditor LPH",
        "Dukungan pengembangan produk baru & perpanjangan berkala",
      ],
      en: [
        "Optimal halal certification scheme tailored to business scale",
        "Complete verification of ingredients, menus, and facilities",
        "Direct on-site accompaniment during LPH auditor inspection",
        "Ongoing support for new product launches & periodic renewals",
      ],
    },
    relatedServices: [
      {
        label: { id: "Pendampingan SIHALAL BPJPH", en: "SIHALAL BPJPH Accompaniment" },
        href: "/layanan/sihalal",
      },
      {
        label: { id: "Konsultasi, SJPH & Audit", en: "Advisory, SJPH & Audit" },
        href: "/layanan/sjph-audit",
      },
      {
        label: { id: "Importir & Produk Global", en: "Importers & Global Goods" },
        href: "/layanan/importir-global",
      },
      {
        label: { id: "Kewajiban Regulasi Tahun 2028", en: "2028 Mandatory Compliance" },
        href: "/regulasi",
      },
    ],
  },

  importirGlobal: {
    breadcrumbLabel: {
      id: "Importir & Produk Global",
      en: "Importers & Global Goods",
    },
    title: {
      id: "Layanan Importir & Produk Global",
      en: "Services for Importers & Global Goods",
    },
    subtitle: {
      id: "Solusi kepatuhan halal bagi setiap produk impor dan produsen internasional yang memasuki pasar Indonesia menuju Wajib Halal Tahun 2028.",
      en: "Dedicated halal compliance solutions for imported products and international principals entering Indonesia under the 2028 mandatory halal regime.",
    },
    featuredImage: "/images/documentation/importir-global.jpg",
    featuredCaption: {
      id: "Dokumentasi penyerahan Sertifikat Halal BPJPH bersama tim PT Halal Lifestyle Indonesia.",
      en: "Official BPJPH Halal Certificate handover documentation with the PT Halal Lifestyle Indonesia team.",
    },
    scopeHeading: {
      id: "Kepatuhan produk impor untuk pasar Indonesia.",
      en: "Import compliance for the Indonesian market.",
    },
    scopeIntro: {
      id: "Kami membantu importir, prinsipal luar negeri, dan distributor memastikan setiap SKU impor memenuhi ketentuan BPJPH tanpa hambatan distribusi di pasar domestik.",
      en: "We help importers, overseas principals, and distributors ensure every imported SKU meets BPJPH requirements without domestic market disruption.",
    },
    scopeRows: [
      {
        label: { id: "Review bahan & sertifikat LN", en: "Material & foreign cert review" },
        detail: {
          id: "Verifikasi keabsahan sertifikat halal Lembaga Halal Luar Negeri (LHLN) yang diakui MRA BPJPH.",
          en: "Verifying foreign halal certificates issued by Overseas Halal Bodies (LHLN) recognized via BPJPH MRA.",
        },
      },
      {
        label: { id: "Registrasi Sertifikat Halal LN", en: "Foreign Halal Registration" },
        detail: {
          id: "Pendampingan proses registrasi sertifikat halal luar negeri pada sistem SIHALAL sebelum edar.",
          en: "Accompanying overseas halal certificate registration in the SIHALAL system prior to market circulation.",
        },
      },
      {
        label: { id: "Analisis risiko supply chain", en: "Supply chain risk analysis" },
        detail: {
          id: "Audit kepatuhan alur pengiriman, gudang importir, pelabelan, serta pemisahan penyimpanan.",
          en: "Auditing shipping flows, importer warehouses, labeling compliance, and segregated storage.",
        },
      },
      {
        label: { id: "Pemetaan kewajiban tahun 2028", en: "2028 mandate mapping" },
        detail: {
          id: "Identifikasi kode produk dan kategori barang gunaan, makanan, kosmetik, serta obat impor wajib halal.",
          en: "Mapping HS/product codes across consumer goods, food, cosmetics, and pharmaceuticals subject to 2028 rules.",
        },
      },
    ],
    processHeading: {
      id: "Langkah Kepatuhan Produk Impor di Indonesia",
      en: "Steps to Import Halal Compliance in Indonesia",
    },
    processSteps: [
      {
        step: "01",
        title: { id: "Screening SKU & Negara Asal", en: "SKU & Origin Screening" },
        desc: {
          id: "Memetakan daftar produk impor, status lembaga penerbit halal luar negeri, dan tenggat regulasi.",
          en: "Mapping imported SKUs, foreign halal certifier recognition status, and regulatory deadlines.",
        },
      },
      {
        step: "02",
        title: { id: "Validasi Dokumen Prinsipal", en: "Principal Dossier Validation" },
        desc: {
          id: "Memeriksa spesifikasi bahan baku, sertifikat fasilitas pabrik asal, dan dokumen pendukung.",
          en: "Reviewing raw material specs, origin plant certificates, and supporting technical dossiers.",
        },
      },
      {
        step: "03",
        title: { id: "Registrasi / Sertifikasi BPJPH", en: "BPJPH Registration / Audit" },
        desc: {
          id: "Menjalankan registrasi SHLN atau jalur sertifikasi reguler BPJPH bagi produk tanpa MRA.",
          en: "Executing SHLN registration or regular BPJPH certification for products outside MRA scope.",
        },
      },
      {
        step: "04",
        title: { id: "Kepatuhan Label & Edar", en: "Labeling & Market Clearance" },
        desc: {
          id: "Memastikan nomor registrasi halal, pencantuman label, dan tata kelola gudang sesuai aturan.",
          en: "Ensuring halal registration numbers, packaging labels, and warehouse handling meet Indonesian law.",
        },
      },
    ],
    deliverables: {
      id: [
        "Laporan pemetaan status kepatuhan seluruh SKU impor",
        "Verifikasi pengakuan MRA Lembaga Halal Luar Negeri",
        "Pendampingan registrasi SIHALAL untuk produk impor",
        "Panduan kepatuhan label halal & rantai pasok domestik",
      ],
      en: [
        "Compliance status mapping report across all imported SKUs",
        "BPJPH MRA recognition check for Overseas Halal Bodies",
        "SIHALAL registration accompaniment for imported products",
        "Halal labeling & domestic supply chain compliance guide",
      ],
    },
    relatedServices: [
      {
        label: { id: "Pendampingan SIHALAL BPJPH", en: "SIHALAL BPJPH Accompaniment" },
        href: "/layanan/sihalal",
      },
      {
        label: { id: "Konsultasi, SJPH & Audit", en: "Advisory, SJPH & Audit" },
        href: "/layanan/sjph-audit",
      },
      {
        label: { id: "Pelaku Usaha Nasional", en: "Indonesian Businesses" },
        href: "/layanan/usaha-nasional",
      },
      {
        label: { id: "12 Kategori Wajib Halal Tahun 2028", en: "12 Mandatory 2028 Categories" },
        href: "/regulasi",
      },
    ],
  },
};
