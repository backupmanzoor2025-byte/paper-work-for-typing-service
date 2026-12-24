import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site-meta";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: siteUrl ? siteUrl + "/" : "/", changeFrequency: "monthly", priority: 1 }];
}
