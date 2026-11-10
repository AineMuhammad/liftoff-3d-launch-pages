import Link from "next/link";
import { posterSrc, templates } from "@/content/templates";
import type { IconName } from "@/components/ui/Icon";
import { BrandMark } from "@/components/ui/BrandMark";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Icon } from "@/components/ui/Icon";

const KIT_FEATURES: { icon: IconName; title: string; body: string }[] = [
  { icon: "bolt", title: "Lazy-loaded 3D", body: "three.js loads after the first interaction. Initial JS stays around 165 KB." },
  { icon: "shield", title: "Reduced-motion ready", body: "Visitors who opt out of motion get crisp per-section static renders." },
  { icon: "layers", title: "One content file each", body: "Hero, story, pricing, FAQ and footer copy live in a single typed file." },
  { icon: "spark", title: "Rebrand with CSS variables", body: "UI and 3D scene colours both read from tokens in globals.css." },
  { icon: "globe", title: "Static export", body: "Plain HTML in ./out. Host on Vercel, Netlify, S3 or anywhere else." },
  { icon: "chart", title: "Tested and budgeted", body: "Playwright smoke tests and a Lighthouse CI budget run in GitHub Actions." },
];

export default function GalleryPage() {
  return (
    <div className="relative min-h-svh overflow-hidden">
      <div className="dot-grid absolute inset-x-0 top-0 h-[36rem]" aria-hidden="true" />
      <div className="glow absolute -top-72 left-1/2 size-[44rem] -translate-x-1/2 rounded-full opacity-80" aria-hidden="true" />

      <header className="relative mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <p className="flex items-center gap-2.5 text-[15px] font-semibold tracking-tight">
          <BrandMark name="Liftoff" />
          Liftoff
        </p>
        <nav aria-label="Main" className="flex items-center gap-1 text-sm font-medium text-fg-muted">
          <a href="#templates" className="rounded-full px-3 py-2 hover:bg-bg-subtle hover:text-fg">
            Templates
          </a>
          <a href="#kit" className="rounded-full px-3 py-2 hover:bg-bg-subtle hover:text-fg">
            What&apos;s inside
          </a>
        </nav>
      </header>

      <main id="main" className="relative mx-auto max-w-6xl px-4 pt-10 pb-20 sm:px-6 sm:pt-16">
        <div className="mx-auto max-w-3xl text-center">
          <Eyebrow live>Starter kit · 4 templates</Eyebrow>
          <h1 className="mt-5 text-[2.6rem] leading-[1.02] font-bold tracking-[-0.045em] text-balance sm:text-6xl lg:text-[4.25rem]">Launch pages that move when you scroll</h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-pretty text-fg-muted">
            Scroll-driven 3D landing pages for hardware, apps, SaaS and events. Swap the copy in one file, set your waitlist endpoint and deploy a static site.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <a
              href="#templates"
              className="bg-brand-gradient inline-flex min-h-11 items-center gap-2 rounded-full px-5 text-sm font-semibold text-accent-fg shadow-[0_10px_30px_-12px_var(--accent),inset_0_1px_0_rgb(255_255_255/0.25)] transition-transform hover:-translate-y-0.5"
            >
              Browse templates
              <Icon name="arrow" className="size-4" />
            </a>
            <Link href="/saas/" className="inline-flex min-h-11 items-center rounded-full border border-border-strong bg-surface/70 px-5 text-sm font-semibold backdrop-blur hover:bg-surface">
              Open a live demo
            </Link>
          </div>
        </div>

        <section id="templates" aria-label="Templates" className="mt-14 sm:mt-16">
          <ul className="grid gap-4 sm:grid-cols-2">
            {templates.map(({ content, label, summary, tags }, index) => (
              <li key={content.slug}>
                <Link
                  href={`/${content.slug}/`}
                  className="group flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-border bg-surface shadow-[var(--shadow-soft)] transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-border-strong hover:shadow-[var(--shadow-lifted)]"
                >
                  <div data-template={content.slug} data-theme={content.theme} className="relative aspect-[16/10] overflow-hidden bg-bg-subtle">
                    <div className="dot-grid absolute inset-0" aria-hidden="true" />
                    <div className="glow absolute inset-[10%] rounded-full" aria-hidden="true" />
                    {/* eslint-disable-next-line @next/next/no-img-element -- pre-sized static render, no optimiser in static export */}
                    <img
                      src={posterSrc(content.slug, 0, 640)}
                      alt=""
                      width={640}
                      height={720}
                      loading={index < 2 ? "eager" : "lazy"}
                      decoding="async"
                      className="relative size-full object-contain p-4 transition-transform duration-500 group-hover:scale-[1.05]"
                    />
                    <span className="absolute top-3 left-3 rounded-full border border-border bg-surface/80 px-2.5 py-1 text-xs font-semibold text-fg backdrop-blur">{content.brand.name}</span>
                  </div>
                  <div className="flex flex-1 items-start justify-between gap-4 border-t border-border p-5">
                    <div>
                      <h2 className="font-semibold tracking-tight">{label}</h2>
                      <p className="mt-1 text-sm text-fg-muted">{summary}</p>
                      <ul className="mt-3 flex flex-wrap gap-1.5">
                        {tags.map((tag) => (
                          <li key={tag} className="rounded-md border border-border bg-bg-subtle px-2 py-0.5 text-xs font-medium text-fg-muted">
                            {tag}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-full border border-border text-fg-muted transition-colors group-hover:border-accent group-hover:bg-accent group-hover:text-accent-fg">
                      <Icon name="arrow" className="size-4" />
                    </span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section id="kit" aria-labelledby="kit-title" className="mt-16 rounded-[1.75rem] border border-border bg-bg-subtle p-6 sm:mt-20 sm:p-10">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <h2 id="kit-title" className="max-w-md text-3xl leading-[1.08] font-bold tracking-[-0.035em] sm:text-4xl">
              Everything a launch page needs
            </h2>
            <p className="max-w-sm text-fg-muted md:text-right">Production defaults, so you only change what makes your launch yours.</p>
          </div>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {KIT_FEATURES.map((feature) => (
              <li key={feature.title} className="flex gap-4 rounded-2xl border border-border bg-surface p-5">
                <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent">
                  <Icon name={feature.icon} />
                </span>
                <div>
                  <h3 className="font-semibold tracking-tight">{feature.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-fg-muted">{feature.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <footer className="relative border-t border-border px-4 py-6 sm:px-6">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-2 text-xs text-fg-muted sm:flex-row">
          <p>Liftoff starter kit</p>
          <p>Templates use placeholder brands and copy.</p>
        </div>
      </footer>
    </div>
  );
}
