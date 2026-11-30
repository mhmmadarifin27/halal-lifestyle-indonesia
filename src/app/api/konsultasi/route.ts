import { NextResponse } from "next/server";
import { buildConsultationMessage, buildWhatsAppUrl } from "@/data/siteConfig";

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

    const message = buildConsultationMessage({
      name,
      scale,
      category,
      contact,
      locale,
    });

    const whatsappUrl = buildWhatsAppUrl(message);

    return NextResponse.json(
      {
        ok: true,
        receivedAt: new Date().toISOString(),
        message,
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
