import type { MetadataRoute } from "next";
import { business } from "@/content/business";
import { absUrl } from "@/lib/paths";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = business.legal.lastUpdated;
  const routes = ["/", "/about/", "/programmes/", "/personal-training/", "/memberships/", "/trainers/", "/gallery/", "/success-stories/", "/blog/", "/contact/", "/privacy-policy/", "/terms/"];
  return [
    ...routes.map((r) => ({ url: absUrl(r), lastModified: now, changeFrequency: "monthly" as const, priority: r === "/" ? 1 : 0.7 })),
    ...business.programmes.map((p) => ({ url: absUrl(`/programmes/${p.slug}/`), lastModified: now, changeFrequency: "monthly" as const, priority: 0.6 })),
    ...business.blog.map((p) => ({ url: absUrl(`/blog/${p.slug}/`), lastModified: p.date, changeFrequency: "yearly" as const, priority: 0.4 })),
  ];
}
