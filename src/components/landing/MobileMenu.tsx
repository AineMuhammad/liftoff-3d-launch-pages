"use client";

import { useRef } from "react";
import type { LandingContent } from "@/content/schema";
import { Icon } from "@/components/ui/Icon";

/** Disclosure menu for small screens. Built on <details> so it works before hydration; closes after a link is chosen. */
export function MobileMenu({ nav }: { nav: LandingContent["nav"] }) {
  const details = useRef<HTMLDetailsElement>(null);
  return (
    <details ref={details} className="group md:hidden">
      <summary className="flex size-10 cursor-pointer list-none items-center justify-center rounded-full border border-border bg-surface/60 transition-colors hover:bg-bg-subtle [&::-webkit-details-marker]:hidden">
        <Icon name="menu" />
        <span className="sr-only">Menu</span>
      </summary>
      <nav aria-label="Mobile" className="absolute inset-x-0 top-[calc(100%+0.5rem)] rounded-2xl border border-border bg-surface-raised/95 p-2 shadow-[var(--shadow-lifted)] backdrop-blur-xl">
        {nav.map((item) => (
          <a
            key={item.href}
            href={item.href}
            onClick={() => details.current?.removeAttribute("open")}
            className="flex items-center justify-between rounded-xl px-4 py-3.5 text-base font-medium hover:bg-bg-subtle"
          >
            {item.label}
            <Icon name="arrow" className="size-4 text-fg-muted" />
          </a>
        ))}
      </nav>
    </details>
  );
}
