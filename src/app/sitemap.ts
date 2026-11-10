import type { MetadataRoute } from "next";
import { templates } from "@/content/templates";
import { siteUrl } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: `${siteUrl}/` }, ...templates.map(({ content }) => ({ url: `${siteUrl}/${content.slug}/` }))];
}
