import { z } from "zod";

const text = z.string().trim().min(1);
const link = z.object({ label: text, href: text });

/** Characters the dot-matrix typography font can draw. Keep in sync with src/three/typography/dot-font.ts. */
export const DOT_FONT_PATTERN = /^[A-Z0-9 :!-]{1,10}$/;

export const screenSchema = z.object({
  kind: z.enum(["home", "stats", "goals", "social"]),
  title: text,
  headline: text,
  accent: z.string().regex(/^#[0-9a-f]{6}$/i, "Use a 6-digit hex color"),
  items: z.array(text).min(2).max(5),
});

const sceneSchema = z.discriminatedUnion("kind", [
  z.object({ kind: z.literal("hardware") }),
  z.object({ kind: z.literal("phone"), screens: z.array(screenSchema).min(1) }),
  z.object({ kind: z.literal("shapes") }),
  z.object({ kind: z.literal("typography"), word: z.string().regex(DOT_FONT_PATTERN, "Use up to 10 of A-Z 0-9 space : ! -") }),
]);

export const landingContentSchema = z
  .object({
    slug: z.string().regex(/^[a-z0-9-]+$/),
    meta: z.object({ title: text, description: text.max(170) }),
    theme: z.enum(["light", "dark", "system"]),
    brand: z.object({ name: text }),
    nav: z.array(link).max(5),
    hero: z.object({
      eyebrow: text,
      title: text,
      subtitle: text,
      primaryCta: link,
      secondaryCta: link.optional(),
      note: text.optional(),
      countdown: z
        .object({ startsAt: z.iso.datetime({ offset: true }), label: text, liveLabel: text, location: text })
        .optional(),
    }),
    story: z.object({
      scene: sceneSchema,
      /** Alt text for each static render, hero frame first. */
      posterAlts: z.array(text).min(1),
      steps: z.array(z.object({ eyebrow: text, title: text, body: text, points: z.array(text.max(40)).max(4) })).max(6),
    }),
    /** Key numbers shown under the hero call to action. Leave the array empty to hide them. */
    highlights: z.array(z.object({ value: text.max(12), label: text })).max(4),
    features: z.object({
      eyebrow: text,
      title: text,
      subtitle: text,
      items: z.array(z.object({ icon: z.enum(["bolt", "shield", "layers", "spark", "battery", "wave", "chart", "users", "calendar", "globe"]), title: text, body: text })),
    }),
    testimonials: z.object({
      title: text,
      items: z.array(z.object({ quote: text, name: text, role: text })),
    }),
    pricing: z.object({
      title: text,
      subtitle: text,
      plans: z.array(
        z.object({
          name: text,
          price: text,
          period: z.string(),
          description: text,
          features: z.array(text).min(1),
          cta: text,
          highlighted: z.boolean().default(false),
        }),
      ),
      note: text.optional(),
    }),
    faq: z.object({ title: text, items: z.array(z.object({ question: text, answer: text })) }),
    cta: z.object({
      title: text,
      body: text,
      buttonLabel: text,
      successTitle: text,
      successBody: text,
      privacyNote: text,
      askName: z.boolean(),
      /** Short reassurances listed beside the form. */
      points: z.array(text.max(60)).max(4),
    }),
    footer: z.object({
      blurb: text,
      columns: z.array(z.object({ title: text, links: z.array(link) })).max(4),
      legal: text,
    }),
  })
  .superRefine((content, ctx) => {
    const frames = content.story.steps.length + 1;
    if (content.story.posterAlts.length !== frames) {
      ctx.addIssue({ code: "custom", path: ["story", "posterAlts"], message: `Need ${frames} poster alts (hero + each step)` });
    }
    const { scene } = content.story;
    if (scene.kind === "phone" && scene.screens.length !== frames) {
      ctx.addIssue({ code: "custom", path: ["story", "scene", "screens"], message: `Need ${frames} screens (hero + each step)` });
    }
    if (scene.kind === "typography" && !content.hero.countdown) {
      ctx.addIssue({ code: "custom", path: ["hero", "countdown"], message: "The typography scene needs hero.countdown" });
    }
  });

export type LandingContent = z.input<typeof landingContentSchema>;
export type SceneConfig = LandingContent["story"]["scene"];
export type PhoneScreen = z.infer<typeof screenSchema>;
export type FeatureIcon = LandingContent["features"]["items"][number]["icon"];
