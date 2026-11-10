/** Placeholder logo: the brand's initial on the template's gradient. Swap for your own SVG. */
export function BrandMark({ name, className = "size-7 text-sm" }: { name: string; className?: string }) {
  return (
    <span aria-hidden="true" className={`bg-brand-gradient inline-flex shrink-0 items-center justify-center rounded-lg font-bold text-accent-fg shadow-[inset_0_1px_0_rgb(255_255_255/0.3)] ${className}`}>
      {name.charAt(0)}
    </span>
  );
}
