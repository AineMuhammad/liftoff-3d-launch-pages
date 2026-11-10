"use client";

import { useSyncExternalStore } from "react";
import { getCountdown, type CountdownParts } from "@/lib/countdown";

function subscribe(onTick: () => void) {
  const id = window.setInterval(onTick, 1000);
  return () => window.clearInterval(id);
}

// Whole seconds keep the snapshot stable between ticks, as useSyncExternalStore requires.
const nowInSeconds = () => Math.floor(Date.now() / 1000);

const UNITS: { key: keyof CountdownParts; label: string }[] = [
  { key: "days", label: "Days" },
  { key: "hours", label: "Hours" },
  { key: "minutes", label: "Minutes" },
  { key: "seconds", label: "Seconds" },
];

interface CountdownProps {
  startsAt: string;
  label: string;
  liveLabel: string;
  location: string;
}

/** Text countdown. It is the accessible source of truth and stays visible when the 3D digits are not shown. */
export function Countdown({ startsAt, label, liveLabel, location }: CountdownProps) {
  // The static HTML is built ahead of time, so the server snapshot is "unknown" and the real time fills in on hydration.
  const seconds = useSyncExternalStore(subscribe, nowInSeconds, () => null);
  const state = seconds === null ? null : getCountdown(new Date(startsAt), new Date(seconds * 1000));

  return (
    <div className="mt-6" data-testid="countdown">
      {state?.status === "live" ? (
        <p className="inline-flex items-center gap-2.5 rounded-full border border-accent/40 bg-accent-soft px-4 py-2 text-base font-semibold text-accent" data-testid="countdown-live">
          <span className="pulse-dot size-2 rounded-full bg-accent" aria-hidden="true" />
          {liveLabel}
        </p>
      ) : (
        <>
          <p className="text-xs font-semibold tracking-wider text-fg-muted uppercase" id="countdown-label">
            {label}
          </p>
          <dl className="mt-3 grid max-w-md grid-cols-4 gap-2 sm:gap-3" aria-labelledby="countdown-label">
            {UNITS.map(({ key, label: unit }) => (
              <div key={key} className="flex flex-col-reverse rounded-2xl border border-border bg-surface/80 px-2 py-3 text-center shadow-[var(--shadow-soft)] backdrop-blur">
                <dt className="mt-1 text-[11px] font-medium tracking-wide text-fg-muted uppercase">{unit}</dt>
                <dd className="font-mono text-3xl font-bold tracking-tight tabular-nums" data-testid={`countdown-${key}`}>
                  {state ? String(state.parts[key]).padStart(2, "0") : "--"}
                </dd>
              </div>
            ))}
          </dl>
        </>
      )}
      <p className="mt-4 text-sm text-fg-muted">
        <time dateTime={startsAt}>{location}</time>
      </p>
    </div>
  );
}
