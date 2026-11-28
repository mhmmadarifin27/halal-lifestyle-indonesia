import { NextResponse } from "next/server";
import { buildWhatsAppUrl } from "@/data/siteConfig";

interface ConsultationPayload {
  name?: unknown;
  scale?: unknown;
  category?: unknown;
  contact?: unknown;
  companyWebsite?: unknown;
  locale?: unknown;
}

function sanitizeText(value: unknown, maxLen: number): string {
  if (typeof value !== "string") return "";
  return value
    .replace(/[\u0000-\u001F\u007F<>]/g, "")
    .trim()
    .slice(0, maxLen);
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ConsultationPayload;

    // Honeypot anti-spam validation
    if (typeof body.companyWebsite === "string" && body.companyWebsite.trim().length > 0) {
      return NextResponse.json({ ok: true, whatsappUrl: buildWhatsAppUrl("Halo PT Halal Lifestyle Indonesia") });
    }

    const name = sanitizeText(body.name, 120);
    const scale = sanitizeText(body.scale, 80) || "UMKM";
    const category = sanitizeText(body.category, 120) || "Makanan & Minuman";
    const contact = sanitizeText(body.contact, 120);
    const locale = body.locale === "en" ? "en" : "id";

    if (name.length < 2) {
      return NextResponse.json(
        {
          error:
            locale === "id"
              ? "Nama atau nama perusahaan minimal 2 karakter."
              : "Name or company must be at least 2 characters.",
        },
        { status: 400 }
      );
    }

    if (contact.length < 6) {
      return NextResponse.json(
        {
          error:
            locale === "id"
              ? "Mohon masukkan nomor WhatsApp atau alamat email yang valid."
              : "Please provide a valid WhatsApp number or email address.",
        },
        { status: 400 }
      );
    }

    const message =
      locale === "id"
        ? `Halo PT Halal Lifestyle Indonesia,\nSaya ingin mengklaim Konsultasi Awal Gratis Sertifikasi Halal 2026:\n\n• Nama / Perusahaan: ${name}\n• Skala Usaha: ${scale}\n• Kategori Produk/Jasa: ${category}\n• Kontak: ${contact}\n\nMohon arahan mengenai langkah kesiapan sertifikasi halal kami.`
        : `Hello PT Halal Lifestyle Indonesia,\nI would like to claim a Free Initial Consultation for 2026 Halal Certification:\n\n• Name / Company: ${name}\n• Business Scale: ${scale}\n• Category: ${category}\n• Contact: ${contact}\n\nPlease advise on our next readiness steps.`;

    const whatsappUrl = buildWhatsAppUrl(message);

    return NextResponse.json(
      {
        ok: true,
        receivedAt: new Date().toISOString(),
        whatsappUrl,
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { error: "Permintaan tidak valid. Silakan periksa kembali isian formulir." },
      { status: 400 }
    );
  }
}
