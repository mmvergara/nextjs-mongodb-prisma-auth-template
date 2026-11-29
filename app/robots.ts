import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    // Search engines and AI search crawlers may read every public page. The
    // auth API has nothing to index. Pages that should stay out of search
    // (sign-in, sign-up, dashboard) use a noindex tag instead of a Disallow,
    // because a crawler blocked here never sees that tag.
    rules: [{ userAgent: "*", allow: "/", disallow: "/api/" }],
    sitemap: `${site.url}/sitemap.xml`,
  };
}
