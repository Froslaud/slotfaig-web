import type { MetadataRoute } from "next";

import { businessConfig } from "@/config/business.config";
import { absoluteUrl } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = businessConfig.legal.lastUpdated;
  return ["/", "/soporte/", "/privacidad/", "/terminos/"].map((path) => ({
    url: absoluteUrl(path),
    lastModified,
  }));
}
