import type { MetadataRoute } from "next";
import { SERVICES, SITE_URL, serviceHref } from "@/lib/services-data";

export const dynamic = "force-static";

/** /sitemap.xml — the home page, the services index and one page per service. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE_URL}/`, changeFrequency: "monthly", priority: 1 },
    { url: `${SITE_URL}/services/`, changeFrequency: "monthly", priority: 0.9 },
    ...SERVICES.map((s) => ({
      url: `${SITE_URL}${serviceHref(s.slug)}`,
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
  ];
}
