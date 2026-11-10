import { ButtonLink } from "@/components/ui/ButtonLink";

export default function NotFound() {
  return (
    <main id="main" className="relative flex min-h-svh flex-col items-center justify-center overflow-hidden px-4 text-center">
      <div className="dot-grid absolute inset-0" aria-hidden="true" />
      <div className="glow absolute top-1/2 left-1/2 size-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full" aria-hidden="true" />
      <div className="relative">
        <p className="bg-brand-gradient bg-clip-text font-mono text-7xl font-bold tracking-tighter text-transparent sm:text-8xl" aria-hidden="true">
          404
        </p>
        <h1 className="mt-4 text-3xl font-bold tracking-[-0.035em] sm:text-4xl">Page not found</h1>
        <p className="mx-auto mt-3 max-w-sm text-fg-muted">The page you were looking for doesn&apos;t exist or has moved.</p>
        <div className="mt-8">
          <ButtonLink href="/" arrow>
            Back to all templates
          </ButtonLink>
        </div>
      </div>
    </main>
  );
}
