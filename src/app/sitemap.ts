import type { MetadataRoute } from "next";

const base = process.env.NEXT_PUBLIC_SITE_URL || "https://lawfirm-demo.up.railway.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/practice-areas",
    "/attorneys",
    "/results",
    "/contact",
  ];

  return routes.map((route) => ({
    url: `${base}${route}`,
    lastModified: new Date().toISOString(),
    changeFrequency: "monthly" as const,
    priority: route === "" ? 1 : 0.8,
  }));
}
