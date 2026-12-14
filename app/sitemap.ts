import type { MetadataRoute } from "next";
import { PROFILE } from "@/lib/portfolio-data";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: PROFILE.siteUrl,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
