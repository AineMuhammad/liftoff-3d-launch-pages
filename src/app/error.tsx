"use client";

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <main id="main" role="alert" className="relative flex min-h-svh flex-col items-center justify-center overflow-hidden px-4 text-center">
      <div className="dot-grid absolute inset-0" aria-hidden="true" />
      <div className="relative">
        <h1 className="text-3xl font-bold tracking-[-0.035em] sm:text-4xl">Something went wrong</h1>
        <p className="mx-auto mt-3 max-w-sm text-fg-muted">Please try again. If it keeps happening, reload the page.</p>
        <button
          type="button"
          onClick={reset}
          className="bg-brand-gradient mt-8 inline-flex min-h-11 items-center rounded-full px-6 font-semibold text-accent-fg shadow-[0_10px_30px_-12px_var(--accent)] transition-transform hover:-translate-y-0.5"
        >
          Try again
        </button>
      </div>
    </main>
  );
}
