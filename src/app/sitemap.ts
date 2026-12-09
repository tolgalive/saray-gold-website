import type { MetadataRoute } from "next";
import { categories } from "@/content/data/categories";
import { pieces, primaryCategory } from "@/content/data/pieces";
import { absoluteUrl } from "@/lib/site";

// Generated once at build time (static export).
export const dynamic = "force-static";

/** Every page in both languages, each with its TR/EN alternates. */
export default function sitemap(): MetadataRoute.Sitemap {
  const paths: { path: string; priority: number }[] = [
    { path: "", priority: 1 },
    { path: "/collections", priority: 0.9 },
    ...categories.map((category) => ({ path: `/collections/${category.slug}`, priority: 0.8 })),
    ...pieces.map((piece) => ({ path: `/collections/${primaryCategory(piece)}/${piece.id}`, priority: 0.6 })),
    { path: "/gallery", priority: 0.7 },
    { path: "/about", priority: 0.7 },
    { path: "/contact", priority: 0.8 },
    { path: "/privacy", priority: 0.2 },
  ];

  const lastModified = new Date();
  return paths.flatMap(({ path, priority }) =>
    (["tr", "en"] as const).map((locale) => ({
      url: absoluteUrl(`/${locale}${path}`),
      lastModified,
      changeFrequency: "monthly" as const,
      priority,
      alternates: {
        languages: {
          tr: absoluteUrl(`/tr${path}`),
          en: absoluteUrl(`/en${path}`),
        },
      },
    }))
  );
}
