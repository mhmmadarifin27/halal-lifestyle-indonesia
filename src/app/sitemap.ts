import type { MetadataRoute } from "next";

const BASE_URL = "https://www.halallifestyleind.id";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    { path: "", priority: 1.0, changeFrequency: "weekly" as const },
    { path: "/regulasi", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/layanan", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/layanan/sihalal", priority: 0.85, changeFrequency: "monthly" as const },
    { path: "/layanan/sjph-audit", priority: 0.85, changeFrequency: "monthly" as const },
    { path: "/layanan/usaha-nasional", priority: 0.85, changeFrequency: "monthly" as const },
    { path: "/layanan/importir-global", priority: 0.85, changeFrequency: "monthly" as const },
    { path: "/profil/tentang", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/profil/ceo", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/profil/tim", priority: 0.75, changeFrequency: "monthly" as const },
    { path: "/kontak", priority: 0.85, changeFrequency: "monthly" as const },
  ];

  const lastModified = new Date();

  return routes.map(({ path, priority, changeFrequency }) => ({
    url: `${BASE_URL}${path}`,
    lastModified,
    changeFrequency,
    priority,
  }));
}
