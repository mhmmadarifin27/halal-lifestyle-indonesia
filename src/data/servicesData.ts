import type { Locale } from "@/context/LanguageContext";

export type ServiceTabId = "sihalal" | "corporate";

export interface AccordionStage {
  id: string;
  stepCode: string;
  iconKey:
    | "clipboardCheck"
    | "fileSpreadsheet"
    | "users"
    | "award"
    | "searchCheck"
    | "shieldCheck"
    | "graduationCap"
    | "refreshCw";
  title: Record<Locale, string>;
  summary: Record<Locale, string>;
  deliverables: Record<Locale, string[]>;
  visualImage: string;
  visualTitle: Record<Locale, string>;
}

export const SERVICE_TABS: Record<
  ServiceTabId,
  {
    label: Record<Locale, string>;
    stages: AccordionStage[];
  }
> = {
  sihalal: {
    label: {
      id: "Alur Pendampingan SIHALAL BPJPH",
      en: "SIHALAL BPJPH Certification Flow",
    },
    stages: [
      {
        id: "konsultasi-sihalal",
        stepCode: "01",
        iconKey: "clipboardCheck",
        title: {
          id: "Konsultasi Awal & Pengisian SIHALAL",
          en: "Initial Consultation & SIHALAL Filing",
        },
        summary: {
          id: "Meninjau bahan baku, pemasok, fasilitas produksi, dan risiko ketidaksesuaian, dilanjutkan pendampingan pengisian akun serta berkas pada portal SIHALAL BPJPH.",
          en: "Reviewing raw materials, suppliers, production facilities, and compliance risks, followed by complete filing assistance on the BPJPH SIHALAL portal.",
        },
        deliverables: {
          id: [
            "Screening matriks bahan baku & dokumen pendukung pemasok",
            "Identifikasi titik kritis fasilitas & alur produksi",
            "Registrasi & pengisian berkas resmi di sistem SIHALAL BPJPH",
          ],
          en: [
            "Raw material matrix & supplier certificate screening",
            "Facility & production critical-point assessment",
            "Official registration & submission in BPJPH SIHALAL portal",
          ],
        },
        visualImage: "/images/documentation/konsultasi-sjph.jpg",
        visualTitle: {
          id: "Pemetaan Bahan & Penginputan Sistem SIHALAL",
          en: "Material Mapping & SIHALAL Portal Submission",
        },
      },
      {
        id: "penyusunan-sjph",
        stepCode: "02",
        iconKey: "fileSpreadsheet",
        title: {
          id: "Penyusunan Sistem Jaminan Produk Halal (SJPH)",
          en: "Halal Product Assurance System (SJPH)",
        },
        summary: {
          id: "Membangun manual dan sistem internal halal yang terstandar guna memudahkan verifikasi auditor sekaligus mempertahankan status halal operasional secara konsisten.",
          en: "Building standardized internal halal manuals and SOPs to streamline auditor verification while sustaining long-term halal compliance.",
        },
        deliverables: {
          id: [
            "Penyusunan dokumen Manual SJPH & Kebijakan Halal perusahaan",
            "Standarisasi SOP pencucian fasilitas, penerimaan bahan & penyimpanan",
            "Pembuatan poster edukasi & form pencatatan operasional harian",
          ],
          en: [
            "Corporate SJPH Manual & Halal Policy drafting",
            "Standardized SOPs for sanitation, receiving & storage",
            "Educational workplace posters & daily compliance logs",
          ],
        },
        visualImage: "/images/documentation/pendampingan-umkm.jpg",
        visualTitle: {
          id: "Dokumentasi & Implementasi Sistem SJPH",
          en: "SJPH Documentation & System Setup",
        },
      },
      {
        id: "pelatihan-persiapan-audit",
        stepCode: "03",
        iconKey: "users",
        title: {
          id: "Pelatihan Tim Internal & Persiapan Audit",
          en: "Internal Team Training & Audit Readiness",
        },
        summary: {
          id: "Membekali penyelia halal dan karyawan agar memahami prinsip halal dari hulu ke hilir, sekaligus melakukan persiapan dokumen dan simulasi pra-audit.",
          en: "Equipping internal halal supervisors and staff with end-to-end halal knowledge while preparing documentation and conducting mock audits.",
        },
        deliverables: {
          id: [
            "Pelatihan internal pemahaman halal dari hulu ke hilir",
            "Simulasi inspeksi lapangan & wawancara persiapan audit",
            "Pemenuhan kelengkapan bukti implementasi sebelum pemeriksaan",
          ],
          en: [
            "End-to-end halal compliance training for internal teams",
            "On-site mock inspection & audit interview preparation",
            "Pre-audit evidence verification & gap closure",
          ],
        },
        visualImage: "/images/certificates/workshop-bpjph.jpg",
        visualTitle: {
          id: "Peningkatan Kapasitas Tim & Simulasi Audit",
          en: "Team Capacity Building & Mock Audit",
        },
      },
      {
        id: "audit-lph-terbit",
        stepCode: "04",
        iconKey: "award",
        title: {
          id: "Pendampingan Audit LPH & Follow-Up Sertifikat",
          en: "LPH Audit Accompaniment & Issuance Follow-Up",
        },
        summary: {
          id: "Mendampingi langsung di lokasi saat pemeriksaan Lembaga Pemeriksa Halal (LPH), menyelesaikan tindak lanjut, hingga Sertifikat Halal BPJPH resmi diterbitkan.",
          en: "On-site accompaniment during LPH audit inspection, resolving corrective actions, and continuous follow-up until your BPJPH certificate is issued.",
        },
        deliverables: {
          id: [
            "Pendampingan langsung saat audit lapangan oleh LPH",
            "Penyelesaian tindak lanjut catatan auditor secara terarah",
            "Pengawalan proses hingga Sertifikat Halal BPJPH diterbitkan",
          ],
          en: [
            "Direct on-site support during LPH auditor inspection",
            "Guided resolution of auditor notes and corrective actions",
            "Follow-up tracking through official BPJPH certificate issuance",
          ],
        },
        visualImage: "/images/certificates/pempek-saga.jpg",
        visualTitle: {
          id: "Audit LPH Lancar Hingga Sertifikat Halal Terbit",
          en: "Seamless LPH Audit Through Official Certificate Handover",
        },
      },
    ],
  },
  corporate: {
    label: {
      id: "Layanan Konsultasi, SJPH & Audit",
      en: "Advisory, SJPH & Governance Services",
    },
    stages: [
      {
        id: "konsultasi-sertifikasi",
        stepCode: "01",
        iconKey: "searchCheck",
        title: {
          id: "Konsultasi Sertifikasi Halal",
          en: "Halal Certification Advisory",
        },
        summary: {
          id: "Audit awal menyeluruh meninjau bahan baku, pemasok, fasilitas produksi, serta pemetaan risiko ketidaksesuaian bagi pelaku usaha nasional maupun importir.",
          en: "Comprehensive baseline screening of raw materials, suppliers, facilities, and non-compliance risk mapping for domestic firms and importers.",
        },
        deliverables: {
          id: [
            "Gap analysis regulasi Wajib Halal Tahun 2028 & standar internasional",
            "Pemetaan rantai pasok (supply chain) & alternatif bahan bersertifikat",
            "Perencanaan jadwal & tahapan sertifikasi yang efisien",
          ],
          en: [
            "2028 national regulation & international standard gap analysis",
            "Supply chain mapping & certified ingredient alternatives",
            "Structured timeline roadmap & efficient certification planning",
          ],
        },
        visualImage: "/images/documentation/audit-resto-kayu-manis.jpg",
        visualTitle: {
          id: "Tinjauan Bahan Baku, Fasilitas & Supply Chain",
          en: "Raw Material, Facility & Supply Chain Review",
        },
      },
      {
        id: "implementasi-sjph",
        stepCode: "02",
        iconKey: "shieldCheck",
        title: {
          id: "Implementasi SJPH Terintegrasi",
          en: "Integrated SJPH Implementation",
        },
        summary: {
          id: "Penerapan Sistem Jaminan Produk Halal secara menyeluruh ke dalam alur operasional harian agar status halal terjaga di setiap lini cabang maupun pabrik.",
          en: "Embedding the Halal Product Assurance System directly into daily operations to safeguard halal integrity across every outlet or plant.",
        },
        deliverables: {
          id: [
            "Integrasi kriteria SJPH ke operasional dapur & fasilitas produksi",
            "Sistem ketertelusuran (traceability) bahan masuk hingga produk jadi",
            "Tata kelola penanganan bahan & fasilitas sesuai ketentuan",
          ],
          en: [
            "Integration of SJPH criteria into kitchen & plant operations",
            "End-to-end traceability from inbound ingredients to finished goods",
            "Compliant material & facility handling governance",
          ],
        },
        visualImage: "/images/documentation/pusri-fasilitas.jpg",
        visualTitle: {
          id: "Penerapan Standar Halal pada Fasilitas Industri",
          en: "Consistent Halal Operations Across Industrial Facilities",
        },
      },
      {
        id: "pelatihan-karyawan",
        stepCode: "03",
        iconKey: "graduationCap",
        title: {
          id: "Pelatihan Halal untuk Tim & Karyawan",
          en: "Corporate Team & Staff Halal Training",
        },
        summary: {
          id: "Program pelatihan dan workshop praktis guna meningkatkan pemahaman serta kepatuhan proses halal karyawan dari hulu hingga hilir.",
          en: "Structured training and practical workshops building halal awareness and operational discipline across every department.",
        },
        deliverables: {
          id: [
            "Workshop regulasi UU JPH & implementasi praktis bagi staf",
            "Pembekalan peran & tanggung jawab Penyelia Halal internal",
            "Evaluasi pemahaman & dokumentasi bukti pelatihan untuk audit",
          ],
          en: [
            "Practical Halal Law & daily SOP workshops for personnel",
            "Internal Halal Supervisor role & accountability briefing",
            "Competency assessment & audit-ready training records",
          ],
        },
        visualImage: "/images/certificates/workshop-santika.jpg",
        visualTitle: {
          id: "Edukasi & Pelatihan Kapasitas Tim Halal",
          en: "Halal Team Capacity & Awareness Training",
        },
      },
      {
        id: "audit-perpanjangan",
        stepCode: "04",
        iconKey: "refreshCw",
        title: {
          id: "Audit Internal & Perpanjangan Sertifikat",
          en: "Internal Audit & Certificate Renewal",
        },
        summary: {
          id: "Mengawal kepatuhan berkala, penambahan produk/menu baru, hingga proses perpanjangan sertifikat halal agar usaha selalu patuh regulasi yang berlaku.",
          en: "Ongoing compliance oversight, new product/menu additions, and timely renewals to ensure uninterrupted regulatory compliance.",
        },
        deliverables: {
          id: [
            "Pelaksanaan audit internal SJPH berkala",
            "Pendampingan penambahan varian produk, bahan, atau cabang baru",
            "Pengurusan perpanjangan & pemeliharaan kepatuhan BPJPH",
          ],
          en: [
            "Scheduled internal SJPH compliance audits",
            "Registration of new SKUs, ingredients, or branch expansions",
            "Proactive renewal & ongoing BPJPH regulatory maintenance",
          ],
        },
        visualImage: "/images/documentation/importir-global.jpg",
        visualTitle: {
          id: "Pengawalan Audit Internal & Pembaruan Sertifikat",
          en: "Internal Audit Oversight & Renewal Assurance",
        },
      },
    ],
  },
};
