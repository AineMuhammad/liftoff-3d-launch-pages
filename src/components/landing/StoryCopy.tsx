import type { LandingContent } from "@/content/schema";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Icon } from "@/components/ui/Icon";
import { Countdown } from "./Countdown";

export function HeroCopy({ hero, highlights }: { hero: LandingContent["hero"]; highlights: LandingContent["highlights"] }) {
  return (
    <>
      <Eyebrow live>{hero.eyebrow}</Eyebrow>
      <h1 className="mt-5 text-[2.6rem] leading-[1.02] font-bold tracking-[-0.04em] text-balance sm:text-6xl lg:text-[3.6rem] xl:text-[3.9rem]">{hero.title}</h1>
      <p className="mt-5 max-w-lg text-lg leading-relaxed text-pretty text-fg-muted">{hero.subtitle}</p>
      {hero.countdown && <Countdown {...hero.countdown} />}
      <div className="mt-7 flex flex-wrap items-center gap-3">
        <ButtonLink href={hero.primaryCta.href} arrow>
          {hero.primaryCta.label}
        </ButtonLink>
        {hero.secondaryCta && (
          <ButtonLink href={hero.secondaryCta.href} variant="secondary">
            {hero.secondaryCta.label}
          </ButtonLink>
        )}
      </div>
      {hero.note && (
        <p className="mt-5 flex items-center gap-2 text-sm text-fg-muted">
          <Icon name="check" className="size-4 shrink-0 text-accent" />
          {hero.note}
        </p>
      )}
      {highlights.length > 0 && (
        <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-border pt-6 sm:grid-cols-4">
          {highlights.map((item) => (
            <div key={item.label} className="flex flex-col gap-0.5">
              <dt className="order-2 text-xs leading-snug text-fg-muted">{item.label}</dt>
              <dd className="order-1 text-2xl font-bold tracking-[-0.03em] whitespace-nowrap">{item.value}</dd>
            </div>
          ))}
        </dl>
      )}
    </>
  );
}

export function StepCopy({ step, number, total }: { step: LandingContent["story"]["steps"][number]; number: number; total: number }) {
  return (
    <>
      <p className="flex items-center gap-3 text-xs font-semibold tracking-wider uppercase">
        <span className="bg-brand-gradient inline-flex h-6 min-w-6 items-center justify-center rounded-md px-1.5 font-mono text-accent-fg tabular-nums">{String(number).padStart(2, "0")}</span>
        <span className="text-fg-muted">
          {step.eyebrow} · {number} of {total}
        </span>
      </p>
      <h2 className="mt-4 text-3xl leading-[1.08] font-bold tracking-[-0.035em] text-balance sm:text-[2.6rem]">{step.title}</h2>
      <p className="mt-3 text-[17px] leading-relaxed text-pretty text-fg-muted">{step.body}</p>
      {step.points.length > 0 && (
        <ul className="mt-6 grid gap-2 border-t border-border pt-5 text-sm font-medium">
          {step.points.map((point) => (
            <li key={point} className="flex items-center gap-2.5">
              <span className="inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent">
                <Icon name="check" className="size-3.5" />
              </span>
              {point}
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
