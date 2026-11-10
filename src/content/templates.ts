import type { LandingContent } from "./schema";
import { eventContent } from "./event";
import { hardwareContent } from "./hardware";
import { mobileAppContent } from "./mobile-app";
import { saasContent } from "./saas";

export interface TemplateEntry {
  content: LandingContent;
  label: string;
  summary: string;
  tags: string[];
}

/** Order here is the order on the gallery page. */
export const templates: TemplateEntry[] = [
  { content: hardwareContent, label: "Hardware product", summary: "Earbuds whose case opens and whose parts explode apart as you scroll.", tags: ["Opening case", "Exploded view"] },
  { content: mobileAppContent, label: "Mobile app", summary: "A 3D phone whose screen changes with every section.", tags: ["Screen per section", "Content-driven UI"] },
  { content: saasContent, label: "SaaS", summary: "An iridescent liquid form that ripples with scroll and swells toward the cursor.", tags: ["Custom shader", "Cursor reactive"] },
  { content: eventContent, label: "Event countdown", summary: "3D dot-matrix typography with a live countdown.", tags: ["Live countdown", "Dark theme"] },
];

export const posterSrc = (slug: string, frame: number, width: 640 | 1080) => `/renders/${slug}-${frame}-${width}.webp`;
