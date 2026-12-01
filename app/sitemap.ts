import type { MetadataRoute } from "next";
import { localePaths } from "@/lib/locale";
import { getSiteOrigin } from "@/lib/server";

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = getSiteOrigin();
  const pt = new URL(localePaths.pt, origin).href;
  const en = new URL(localePaths.en, origin).href;
  return [pt, en].map((url) => ({
    url,
    alternates: { languages: { "pt-PT": pt, en, "x-default": pt } },
  }));
}
