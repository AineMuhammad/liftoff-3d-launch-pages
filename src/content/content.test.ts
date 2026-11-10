import { existsSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { landingContentSchema } from "./schema";
import { posterSrc, templates } from "./templates";

describe.each(templates.map((entry) => [entry.content.slug, entry.content] as const))("%s content", (slug, content) => {
  it("matches the content schema", () => {
    const result = landingContentSchema.safeParse(content);
    expect(result.error?.issues ?? []).toEqual([]);
  });

  it("uses clearly placeholder testimonial names", () => {
    for (const item of content.testimonials.items) {
      expect(item.name).toMatch(/Placeholder|Example|Sample/);
      expect(item.role).toMatch(/placeholder/i);
    }
  });

  it("only links to sections that exist on the page", () => {
    const sectionIds = new Set(["top", "features", "testimonials", "pricing", "faq", "waitlist", ...content.story.steps.map((_, i) => `story-${i + 1}`)]);
    const links = [...content.nav, content.hero.primaryCta, ...(content.hero.secondaryCta ? [content.hero.secondaryCta] : []), ...content.footer.columns.flatMap((column) => column.links)];
    for (const link of links) {
      if (link.href.startsWith("#")) expect(sectionIds, link.href).toContain(link.href.slice(1));
    }
  });

  it("has a static render for every story frame", () => {
    const frames = content.story.steps.length + 1;
    for (let frame = 0; frame < frames; frame++) {
      for (const width of [640, 1080] as const) {
        const file = path.join(process.cwd(), "public", posterSrc(slug, frame, width));
        expect(existsSync(file), `${file} missing — run npm run renders`).toBe(true);
      }
    }
  });
});

describe("template registry", () => {
  it("has unique slugs", () => {
    const slugs = templates.map((entry) => entry.content.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });
});

describe("content schema", () => {
  it("rejects a phone scene whose screens don't match the frame count", () => {
    const phone = templates.find((entry) => entry.content.story.scene.kind === "phone")!.content;
    const broken = { ...phone, story: { ...phone.story, steps: phone.story.steps.slice(1) } };
    expect(landingContentSchema.safeParse(broken).success).toBe(false);
  });

  it("requires a countdown for the typography scene", () => {
    const event = templates.find((entry) => entry.content.story.scene.kind === "typography")!.content;
    const broken = { ...event, hero: { ...event.hero, countdown: undefined } };
    expect(landingContentSchema.safeParse(broken).success).toBe(false);
  });
});
