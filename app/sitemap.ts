import type { MetadataRoute } from "next";
import { articles, blogs, plants, solutions } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://capl.example.com";
  const routes = ["", "/about", "/solutions", "/plants", "/team", "/blogs", "/articles", "/contact"];
  const dynamicRoutes = [
    ...solutions.map((item) => `/solutions/${item.slug}`),
    ...plants.map((item) => `/plants/${item.slug}`),
    ...blogs.map((item) => `/blogs/${item.slug}`),
    ...articles.map((item) => `/articles/${item.slug}`)
  ];

  return [...routes, ...dynamicRoutes].map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.75
  }));
}
