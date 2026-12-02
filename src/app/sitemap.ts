import type { MetadataRoute } from "next";
const routes = ["", "/about", "/services", "/membership", "/timetable", "/gallery", "/team", "/why-us", "/events", "/testimonials", "/faq", "/contact", "/privacy", "/terms"];
export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL || "https://example.com";
  return routes.map(route => ({ url: `${base}${route}`, lastModified: new Date(), changeFrequency: route === "" ? "weekly" : "monthly", priority: route === "" ? 1 : 0.7 }));
}
