import type { MetadataRoute } from "next";
import { absUrl } from "@/lib/paths";

export const dynamic = "force-static";

// Crawling is allowed so search engines can read the noindex meta on demo builds.
export default function robots(): MetadataRoute.Robots {
  return { rules: [{ userAgent: "*", allow: "/" }], sitemap: absUrl("/sitemap.xml").replace(/\/$/, "") };
}
