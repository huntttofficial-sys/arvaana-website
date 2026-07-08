import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { brands } from "@/lib/brands";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const staticPages = [
    { path: "", priority: 1 },
    { path: "/about", priority: 0.8 },
    { path: "/brands", priority: 0.9 },
    { path: "/products", priority: 0.9 },
    { path: "/downloads", priority: 0.7 },
    { path: "/contact", priority: 0.7 },
  ];

  return [
    ...staticPages.map(({ path, priority }) => ({
      url: `${site.url}${path}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority,
    })),
    ...brands.map((brand) => ({
      url: `${site.url}/brands/${brand.slug}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
