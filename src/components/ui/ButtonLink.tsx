import Link from "next/link";
import type { ReactNode } from "react";
import { Icon } from "./Icon";

const base =
  "group/button inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 text-sm font-semibold transition-[transform,box-shadow,background-color,border-color] duration-200 active:scale-[0.98]";
const variants = {
  primary:
    "bg-brand-gradient text-accent-fg shadow-[0_10px_30px_-12px_var(--accent),inset_0_1px_0_rgb(255_255_255/0.25)] hover:-translate-y-0.5 hover:shadow-[0_16px_40px_-14px_var(--accent),inset_0_1px_0_rgb(255_255_255/0.25)]",
  secondary: "border border-border-strong bg-surface/70 text-fg backdrop-blur hover:border-fg/30 hover:bg-surface",
} as const;

export function ButtonLink({ href, children, variant = "primary", arrow = false }: { href: string; children: ReactNode; variant?: keyof typeof variants; arrow?: boolean }) {
  return (
    <Link href={href} className={`${base} ${variants[variant]}`}>
      {children}
      {arrow && <Icon name="arrow" className="size-4 transition-transform group-hover/button:translate-x-0.5" />}
    </Link>
  );
}
