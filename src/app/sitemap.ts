import type { MetadataRoute } from "next";
import { AREAS } from "@/content/areas";
import { GUIDES } from "@/content/guides";
import { SERVICES } from "@/content/services";
import { PATHS } from "@/lib/paths";
import { abs } from "@/lib/schema";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    PATHS.home,
    PATHS.services,
    PATHS.areas,
    PATHS.cost,
    PATHS.guides,
    PATHS.media,
    PATHS.about,
    PATHS.faq,
    PATHS.contact,
    ...SERVICES.map((s) => PATHS.service(s.slug)),
    ...AREAS.map((a) => PATHS.area(a.slug)),
    ...GUIDES.map((g) => PATHS.guide(g.slug)),
  ];
  return pages.map((p) => ({ url: abs(p) }));
}
