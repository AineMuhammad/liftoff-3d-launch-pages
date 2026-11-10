import type { ReactNode } from "react";
import type { LandingContent } from "@/content/schema";
import { posterSrc } from "@/content/templates";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Icon } from "@/components/ui/Icon";

/** Title on the left, supporting copy on the right: keeps section openers compact on wide screens. */
function SectionHeading({ id, eyebrow, title, aside }: { id: string; eyebrow?: string; title: string; aside?: ReactNode }) {
  return (
    <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between md:gap-12">
      <div className="max-w-xl">
        {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
        <h2 id={id} className="mt-3 text-3xl leading-[1.08] font-bold tracking-[-0.035em] text-balance sm:text-[2.75rem]">
          {title}
        </h2>
      </div>
      {aside && <div className="max-w-md text-pretty text-fg-muted md:pb-1 md:text-right">{aside}</div>}
    </div>
  );
}

function Section({ id, children, subtle = false }: { id: string; children: ReactNode; subtle?: boolean }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`defer-render px-4 py-16 sm:px-6 sm:py-20 ${subtle ? "border-y border-border bg-bg-subtle" : ""}`}>
      <div className="mx-auto max-w-6xl">{children}</div>
    </section>
  );
}

const initials = (name: string) =>
  name
    .split(/\s+/)
    .map((part) => part.charAt(0))
    .slice(0, 2)
    .join("");

// Sections with no items render nothing, so a template can drop a section by emptying its array.

export function Features({ features, slug, frames }: { features: LandingContent["features"]; slug: string; frames: number }) {
  if (features.items.length === 0) return null;
  const [lead, ...rest] = features.items;
  // The most dramatic static render (e.g. the exploded view) doubles as the lead card's illustration.
  const showcase = posterSrc(slug, Math.min(2, frames - 1), 640);
  return (
    <Section id="features" subtle>
      <SectionHeading id="features-title" eyebrow={features.eyebrow} title={features.title} aside={<p className="text-lg">{features.subtitle}</p>} />
      <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {lead && (
          <li className="relative grid overflow-hidden rounded-brand border border-border bg-surface shadow-[var(--shadow-soft)] sm:col-span-2 sm:grid-cols-[1fr_1fr] lg:row-span-2">
            <div className="relative z-10 flex flex-col justify-between gap-8 p-7">
              <span className="bg-brand-gradient inline-flex size-12 items-center justify-center rounded-2xl text-accent-fg shadow-[0_12px_30px_-12px_var(--accent)]">
                <Icon name={lead.icon} className="size-6" />
              </span>
              <div>
                <h3 className="text-2xl font-semibold tracking-tight">{lead.title}</h3>
                <p className="mt-2 leading-relaxed text-fg-muted">{lead.body}</p>
              </div>
            </div>
            <div className="relative min-h-72 overflow-hidden border-t border-border bg-bg-subtle sm:border-t-0 sm:border-l">
              <div className="dot-grid absolute inset-0" aria-hidden="true" />
              <div className="glow absolute inset-[10%] rounded-full" aria-hidden="true" />
              {/* eslint-disable-next-line @next/next/no-img-element -- pre-sized static render, no optimiser in static export */}
              <img src={showcase} alt="" width={640} height={720} loading="lazy" decoding="async" className="absolute inset-0 size-full scale-110 object-contain" />
            </div>
          </li>
        )}
        {rest.map((item) => (
          <li key={item.title} className="group flex gap-4 rounded-brand border border-border bg-surface p-5 shadow-[var(--shadow-soft)] transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-0.5 hover:border-border-strong hover:shadow-[var(--shadow-lifted)]">
            <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent ring-1 ring-accent/15">
              <Icon name={item.icon} />
            </span>
            <div>
              <h3 className="font-semibold tracking-tight">{item.title}</h3>
              <p className="mt-1 text-[15px] leading-relaxed text-fg-muted">{item.body}</p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}

export function Testimonials({ testimonials }: { testimonials: LandingContent["testimonials"] }) {
  if (testimonials.items.length === 0) return null;
  const [featured, ...rest] = testimonials.items;
  return (
    <Section id="testimonials">
      <SectionHeading id="testimonials-title" eyebrow="Testimonials" title={testimonials.title} />
      <ul className="mt-10 grid gap-3 lg:grid-cols-3">
        {featured && (
          <li className="lg:col-span-2 lg:row-span-2">
            <figure className="relative flex h-full flex-col justify-between overflow-hidden rounded-brand border border-border bg-surface p-8 shadow-[var(--shadow-soft)] sm:p-10">
              <div className="glow absolute -right-24 -bottom-32 size-96 rounded-full opacity-60" aria-hidden="true" />
              <blockquote className="relative text-2xl leading-snug font-medium tracking-tight text-balance sm:text-3xl">
                <span className="text-accent" aria-hidden="true">
                  “
                </span>
                {featured.quote}
                <span className="text-accent" aria-hidden="true">
                  ”
                </span>
              </blockquote>
              <Person name={featured.name} role={featured.role} large />
            </figure>
          </li>
        )}
        {rest.map((item) => (
          <li key={item.name}>
            <figure className="flex h-full flex-col justify-between gap-6 rounded-brand border border-border bg-surface p-6 shadow-[var(--shadow-soft)]">
              <blockquote className="leading-relaxed text-pretty">“{item.quote}”</blockquote>
              <Person name={item.name} role={item.role} />
            </figure>
          </li>
        ))}
      </ul>
    </Section>
  );
}

function Person({ name, role, large = false }: { name: string; role: string; large?: boolean }) {
  return (
    <figcaption className={`relative flex items-center gap-3 text-sm ${large ? "mt-10" : ""}`}>
      <span className={`bg-brand-gradient inline-flex shrink-0 items-center justify-center rounded-full font-bold text-accent-fg ${large ? "size-12 text-sm" : "size-9 text-xs"}`} aria-hidden="true">
        {initials(name)}
      </span>
      <span>
        <span className="block font-semibold">{name}</span>
        <span className="text-fg-muted">{role}</span>
      </span>
    </figcaption>
  );
}

export function Pricing({ pricing }: { pricing: LandingContent["pricing"] }) {
  if (pricing.plans.length === 0) return null;
  return (
    <Section id="pricing" subtle>
      <SectionHeading
        id="pricing-title"
        eyebrow="Pricing"
        title={pricing.title}
        aside={
          <>
            <p className="text-lg">{pricing.subtitle}</p>
            {pricing.note && <p className="mt-1 text-sm">{pricing.note}</p>}
          </>
        }
      />
      <ul className="mt-10 grid gap-3 lg:grid-cols-3">
        {pricing.plans.map((plan) => (
          <li
            key={plan.name}
            className={`relative flex flex-col rounded-brand p-6 ${plan.highlighted ? "border-gradient shadow-[0_30px_60px_-30px_var(--accent)]" : "border border-border bg-surface shadow-[var(--shadow-soft)]"}`}
          >
            <div className="flex items-center justify-between gap-3">
              <h3 className="font-semibold">{plan.name}</h3>
              {plan.highlighted && <span className="bg-brand-gradient rounded-full px-2.5 py-1 text-xs font-semibold text-accent-fg">Most popular</span>}
            </div>
            <p className="mt-4 flex items-baseline gap-1.5">
              <span className="text-[2.75rem] leading-none font-bold tracking-[-0.04em]">{plan.price}</span>
              {plan.period && <span className="text-sm text-fg-muted">{plan.period}</span>}
            </p>
            <p className="mt-2 text-sm text-fg-muted">{plan.description}</p>
            <ul className="mt-5 flex-1 space-y-2.5 border-t border-border pt-5 text-sm">
              {plan.features.map((feature) => (
                <li key={feature} className="flex items-center gap-2.5">
                  <span className="inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent">
                    <Icon name="check" className="size-3.5" />
                  </span>
                  {feature}
                </li>
              ))}
            </ul>
            <div className="mt-6 [&>a]:w-full">
              <ButtonLink href="#waitlist" variant={plan.highlighted ? "primary" : "secondary"}>
                {plan.cta}
              </ButtonLink>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}

export function Faq({ faq }: { faq: LandingContent["faq"] }) {
  if (faq.items.length === 0) return null;
  return (
    <Section id="faq">
      <SectionHeading
        id="faq-title"
        eyebrow="FAQ"
        title={faq.title}
        aside={
          <p>
            Can&apos;t find an answer?{" "}
            <a href="#waitlist" className="font-semibold text-fg underline decoration-accent decoration-2 underline-offset-4 hover:text-accent">
              Reach out below
            </a>
          </p>
        }
      />
      <div className="mt-10 grid items-start gap-3 md:grid-cols-2">
        {faq.items.map((item) => (
          <details key={item.question} className="group rounded-2xl border border-border bg-surface px-5 shadow-[var(--shadow-soft)] transition-colors open:border-border-strong">
            <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-3 font-semibold [&::-webkit-details-marker]:hidden">
              {item.question}
              <span className="inline-flex size-7 shrink-0 items-center justify-center rounded-full border border-border text-fg-muted transition-transform duration-300 group-open:rotate-180 group-open:border-accent group-open:text-accent" aria-hidden="true">
                <Icon name="chevron" className="size-4" />
              </span>
            </summary>
            <p className="pb-5 leading-relaxed text-fg-muted">{item.answer}</p>
          </details>
        ))}
      </div>
    </Section>
  );
}
