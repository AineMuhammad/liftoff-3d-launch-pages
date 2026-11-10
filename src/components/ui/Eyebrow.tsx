import type { ReactNode } from "react";

/** Small pill label above headings. `live` adds a pulsing dot. */
export function Eyebrow({ children, live = false }: { children: ReactNode; live?: boolean }) {
  return (
    <p className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 text-xs font-semibold tracking-wide text-fg">
      <span className={`size-1.5 rounded-full bg-accent ${live ? "pulse-dot" : ""}`} aria-hidden="true" />
      {children}
    </p>
  );
}
