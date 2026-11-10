import type { LandingContent } from "@/content/schema";
import { ScrollStory } from "@/components/stage/ScrollStory";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Icon } from "@/components/ui/Icon";
import { Faq, Features, Pricing, Testimonials } from "./Sections";
import { HeroCopy, StepCopy } from "./StoryCopy";
import { WaitlistForm } from "./WaitlistForm";

/** Renders a whole template from its content file. Section order lives here. */
export function LandingPage({ content }: { content: LandingContent }) {
  const frames = [
    <HeroCopy key="hero" hero={content.hero} highlights={content.highlights} />,
    ...content.story.steps.map((step, i) => <StepCopy key={step.title} step={step} number={i + 1} total={content.story.steps.length} />),
  ];

  return (
    <div data-template={content.slug} data-theme={content.theme} className="min-h-svh bg-bg text-fg">
      <a href="#main" className="sr-only z-50 rounded-full bg-accent px-4 py-2 font-semibold text-accent-fg focus:not-sr-only focus:fixed focus:top-20 focus:left-4">
        Skip to content
      </a>
      <Header brand={content.brand.name} nav={content.nav} cta={content.hero.primaryCta} />
      <main id="main">
        <ScrollStory slug={content.slug} scene={content.story.scene} posterAlts={content.story.posterAlts} countdownTarget={content.hero.countdown?.startsAt} frames={frames} />
        <Features features={content.features} slug={content.slug} frames={frames.length} />
        <Testimonials testimonials={content.testimonials} />
        <Pricing pricing={content.pricing} />
        <Faq faq={content.faq} />
        <section id="waitlist" aria-labelledby="waitlist-title" className="defer-render px-4 pt-4 pb-16 sm:px-6 sm:pb-20">
          <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] border border-border bg-bg-subtle p-6 sm:p-10 lg:p-12">
            <div className="glow absolute -top-40 -left-24 size-[36rem] rounded-full" aria-hidden="true" />
            <div className="dot-grid absolute inset-0" aria-hidden="true" />
            <div className="relative grid items-center gap-8 lg:grid-cols-[1fr_minmax(0,28rem)] lg:gap-14">
              <div>
                <Eyebrow live>{content.brand.name}</Eyebrow>
                <h2 id="waitlist-title" className="mt-4 text-3xl leading-[1.05] font-bold tracking-[-0.04em] text-balance sm:text-5xl">
                  {content.cta.title}
                </h2>
                <p className="mt-4 max-w-lg text-lg leading-relaxed text-pretty text-fg-muted">{content.cta.body}</p>
                {content.cta.points.length > 0 && (
                  <ul className="mt-6 grid gap-2.5 text-sm font-medium sm:grid-cols-2">
                    {content.cta.points.map((point) => (
                      <li key={point} className="flex items-center gap-2.5">
                        <span className="bg-brand-gradient inline-flex size-5 shrink-0 items-center justify-center rounded-full text-accent-fg">
                          <Icon name="check" className="size-3.5" />
                        </span>
                        {point}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
              <div className="rounded-3xl border border-border bg-surface-raised p-6 shadow-[var(--shadow-lifted)] sm:p-7">
                <WaitlistForm template={content.slug} cta={content.cta} />
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer brand={content.brand.name} footer={content.footer} />
    </div>
  );
}
