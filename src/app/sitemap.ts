import type { MetadataRoute } from "next";
import { projects } from "@/lib/data";
import { projectHref } from "@/lib/navigation";
import { SITE_URL } from "@/lib/site-url";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, changeFrequency: "monthly", priority: 1 },
    ...projects.map((project) => ({
      url: `${SITE_URL}${projectHref(project.slug)}`,
      changeFrequency: "monthly" as const,
      priority: project.category === "sistema" ? 0.8 : 0.6,
    })),
  ];
}
