"use client";

import { useId, useState, type FormEvent } from "react";
import type { LandingContent } from "@/content/schema";
import { Icon } from "@/components/ui/Icon";
import { waitlistEndpoint } from "@/lib/site";
import { submitWaitlist, type WaitlistField } from "@/lib/waitlist";

type FormState =
  | { status: "idle" }
  | { status: "submitting" }
  | { status: "success"; demo: boolean }
  | { status: "error"; message: string };

interface WaitlistFormProps {
  template: string;
  cta: LandingContent["cta"];
}

export function WaitlistForm({ template, cta }: WaitlistFormProps) {
  const id = useId();
  const [state, setState] = useState<FormState>({ status: "idle" });
  const [fieldErrors, setFieldErrors] = useState<Partial<Record<WaitlistField, string>>>({});

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") ?? "").trim();
    setState({ status: "submitting" });
    const result = await submitWaitlist(
      { email: String(form.get("email") ?? "").trim(), name: name || undefined, template, page: window.location.pathname },
      { endpoint: waitlistEndpoint, honeypot: String(form.get("company") ?? "") },
    );
    if (result.status === "invalid") {
      setFieldErrors(result.fieldErrors);
      setState({ status: "idle" });
      const firstInvalid = result.fieldErrors.name && !result.fieldErrors.email ? "name" : "email";
      document.getElementById(`${id}-${firstInvalid}`)?.focus();
      return;
    }
    setFieldErrors({});
    setState(result.status === "success" ? { status: "success", demo: result.demo } : { status: "error", message: result.message });
  }

  if (state.status === "success") {
    return (
      <div role="status" className="flex flex-col items-center px-2 py-6 text-center" data-testid="waitlist-success">
        <span className="bg-brand-gradient inline-flex size-14 items-center justify-center rounded-full text-accent-fg shadow-[0_12px_30px_-12px_var(--accent)]">
          <Icon name="check" className="size-7" />
        </span>
        <p className="mt-5 text-xl font-semibold tracking-tight">{cta.successTitle}</p>
        <p className="mt-2 text-fg-muted">{cta.successBody}</p>
        {state.demo && (
          <p className="mt-5 rounded-xl border border-dashed border-border-strong px-4 py-3 text-sm text-fg-muted">
            Demo mode: nothing was sent. Set <code className="font-mono text-fg">NEXT_PUBLIC_WAITLIST_ENDPOINT</code> to collect signups.
          </p>
        )}
      </div>
    );
  }

  const submitting = state.status === "submitting";
  const fieldClass =
    "mt-1.5 block min-h-12 w-full rounded-xl border bg-bg px-4 text-base text-fg shadow-[inset_0_1px_2px_rgb(0_0_0/0.04)] transition-[border-color,box-shadow] placeholder:text-fg-muted/70 focus:border-accent focus:ring-4 focus:ring-accent/15 focus:outline-none";

  return (
    <form noValidate onSubmit={onSubmit} aria-busy={submitting} className="text-left" data-testid="waitlist-form">
      <div className={`grid gap-3 ${cta.askName ? "sm:grid-cols-2" : ""}`}>
        {cta.askName && (
          <div>
            <label htmlFor={`${id}-name`} className="text-sm font-semibold">
              Name <span className="font-normal text-fg-muted">(optional)</span>
            </label>
            <input
              id={`${id}-name`}
              name="name"
              autoComplete="name"
              aria-invalid={Boolean(fieldErrors.name)}
              aria-describedby={fieldErrors.name ? `${id}-name-error` : undefined}
              className={`${fieldClass} ${fieldErrors.name ? "border-danger" : "border-border"}`}
            />
            {fieldErrors.name && (
              <p id={`${id}-name-error`} className="mt-1.5 text-sm text-danger">
                {fieldErrors.name}
              </p>
            )}
          </div>
        )}
        <div>
          <label htmlFor={`${id}-email`} className="text-sm font-semibold">
            Email
          </label>
          <input
            id={`${id}-email`}
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            required
            placeholder="you@example.com"
            aria-invalid={Boolean(fieldErrors.email)}
            aria-describedby={fieldErrors.email ? `${id}-email-error` : `${id}-privacy`}
            className={`${fieldClass} ${fieldErrors.email ? "border-danger" : "border-border"}`}
          />
          {fieldErrors.email && (
            <p id={`${id}-email-error`} className="mt-1.5 text-sm text-danger">
              {fieldErrors.email}
            </p>
          )}
        </div>
      </div>
      {/* Honeypot: hidden from people and assistive tech, tempting to bots. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor={`${id}-company`}>Company</label>
        <input id={`${id}-company`} name="company" tabIndex={-1} autoComplete="off" />
      </div>
      <button
        type="submit"
        disabled={submitting}
        className="bg-brand-gradient group/button mt-5 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full px-6 font-semibold text-accent-fg shadow-[0_10px_30px_-12px_var(--accent),inset_0_1px_0_rgb(255_255_255/0.25)] transition-[transform,box-shadow] hover:-translate-y-0.5 hover:shadow-[0_16px_40px_-14px_var(--accent)] active:scale-[0.99] disabled:translate-y-0 disabled:opacity-70"
      >
        {submitting && <span className="size-4 animate-spin rounded-full border-2 border-accent-fg border-t-transparent" aria-hidden="true" />}
        {submitting ? "Sending…" : cta.buttonLabel}
        {!submitting && <Icon name="arrow" className="size-4 transition-transform group-hover/button:translate-x-0.5" />}
      </button>
      {state.status === "error" && (
        <p role="alert" className="mt-4 rounded-xl border border-danger/30 bg-danger/10 px-4 py-3 text-sm font-medium text-danger" data-testid="waitlist-error">
          {state.message}
        </p>
      )}
      <p id={`${id}-privacy`} className="mt-4 text-center text-xs text-fg-muted">
        {cta.privacyNote}
      </p>
    </form>
  );
}
