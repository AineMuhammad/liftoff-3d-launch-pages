import Link from "next/link";
import type { LandingContent } from "@/content/schema";
import { BrandMark } from "@/components/ui/BrandMark";
import { Icon } from "@/components/ui/Icon";

export function Footer({ brand, footer }: { brand: string; footer: LandingContent["footer"] }) {
  return (
    <footer className="defer-render border-t border-border bg-bg-subtle px-4 pt-16 pb-10 sm:px-6">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 md:flex-row md:justify-between">
        <div>
          <p className="flex items-center gap-2.5 text-lg font-semibold tracking-tight">
            <BrandMark name={brand} />
            {brand}
          </p>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-fg-muted">{footer.blurb}</p>
        </div>
        <div className="grid grid-cols-2 gap-10 sm:flex sm:gap-20">
        {footer.columns.map((column) => (
          <nav key={column.title} aria-label={column.title}>
            <p className="text-xs font-semibold tracking-wider text-fg-muted uppercase">{column.title}</p>
            <ul className="mt-4 space-y-3 text-sm">
              {column.links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-fg/80 transition-colors hover:text-accent">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
        </div>
      </div>
      <div className="mx-auto mt-14 flex max-w-6xl flex-col-reverse items-start justify-between gap-4 border-t border-border pt-8 sm:flex-row sm:items-center">
        <p className="text-xs text-fg-muted">{footer.legal}</p>
        <a href="#top" className="inline-flex items-center gap-1.5 text-xs font-semibold text-fg-muted transition-colors hover:text-fg">
          Back to top
          <Icon name="arrowUp" className="size-3.5" />
        </a>
      </div>
    </footer>
  );
}
