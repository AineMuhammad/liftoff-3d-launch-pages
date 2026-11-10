import Link from "next/link";
import type { LandingContent } from "@/content/schema";
import { BrandMark } from "@/components/ui/BrandMark";
import { MobileMenu } from "./MobileMenu";

export function Header({ brand, nav, cta }: { brand: string; nav: LandingContent["nav"]; cta: LandingContent["hero"]["primaryCta"] }) {
  return (
    <header className="fixed inset-x-0 top-0 z-30 px-3 pt-3 sm:px-4">
      <div className="relative mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 rounded-full border border-border/70 bg-bg/70 pr-2 pl-4 shadow-[var(--shadow-soft)] backdrop-blur-xl backdrop-saturate-150">
        <Link href="#top" className="flex items-center gap-2.5 text-[15px] font-semibold tracking-tight">
          <BrandMark name={brand} />
          {brand}
        </Link>
        <nav aria-label="Main" className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-1 md:flex">
          {nav.map((item) => (
            <a key={item.href} href={item.href} className="rounded-full px-3.5 py-2 text-sm font-medium text-fg-muted transition-colors hover:bg-bg-subtle hover:text-fg">
              {item.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-1.5">
          <a
            href={cta.href}
            className="bg-brand-gradient inline-flex min-h-10 items-center rounded-full px-4 text-sm font-semibold text-accent-fg shadow-[inset_0_1px_0_rgb(255_255_255/0.25)] transition-transform hover:-translate-y-px"
          >
            {cta.label}
          </a>
          {nav.length > 0 && <MobileMenu nav={nav} />}
        </div>
        {/* Page scroll progress, driven by a CSS scroll timeline (hidden where unsupported or with reduced motion). */}
        <span aria-hidden="true" className="scroll-progress bg-brand-gradient absolute inset-x-8 -bottom-px h-0.5 rounded-full" />
      </div>
    </header>
  );
}
