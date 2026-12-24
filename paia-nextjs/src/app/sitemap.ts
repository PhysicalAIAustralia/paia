import type { MetadataRoute } from "next";
import { paia } from "@/content/paia";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: paia.url }];
}
