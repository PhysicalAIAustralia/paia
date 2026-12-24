import type { MetadataRoute } from "next";
import { paia } from "@/content/paia";

export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${paia.url}/sitemap.xml` };
}
