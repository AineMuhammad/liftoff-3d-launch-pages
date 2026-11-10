import type { Metadata } from "next";
import type { LandingContent } from "@/content/schema";
import { posterSrc } from "@/content/templates";

export function landingMetadata(content: LandingContent): Metadata {
  const path = `/${content.slug}/`;
  return {
    title: content.meta.title,
    description: content.meta.description,
    alternates: { canonical: path },
    openGraph: {
      title: content.meta.title,
      description: content.meta.description,
      url: path,
      type: "website",
      images: [{ url: posterSrc(content.slug, 0, 1080), width: 1080, height: 1215, alt: content.story.posterAlts[0] }],
    },
  };
}
