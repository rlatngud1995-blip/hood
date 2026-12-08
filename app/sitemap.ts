import type { MetadataRoute } from "next";
import { UPDATED, plans } from "../lib/pageplan";
import { servicePages } from "../lib/servicepages";
import { SITE } from "../lib/services";

export default function sitemap(): MetadataRoute.Sitemap {
  const page = (path: string, priority: number) => ({ url: `${SITE.url}${path}`, lastModified: UPDATED, priority });
  return [
    page("", 1),
    ...servicePages.map((s) => page(`/services/${s.slug}`, 0.9)),
    page("/guide", 0.9),
    page("/area", 0.8),
    ...plans.map((p) => page(p.path, p.path.split("/").length === 3 ? 0.8 : 0.7)),
  ];
}
