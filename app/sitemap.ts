import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

// Only the landing page and the docs are meant to rank. The sign-in and
// sign-up pages are noindex, and the dashboard needs a session.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${site.url}/`, changeFrequency: "monthly", priority: 1 },
    { url: `${site.url}/docs`, changeFrequency: "monthly", priority: 0.8 },
  ];
}
