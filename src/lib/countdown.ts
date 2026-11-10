export interface CountdownParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export type CountdownState = { status: "upcoming"; parts: CountdownParts } | { status: "live" };

const SECOND = 1000;
const MINUTE = 60 * SECOND;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;

export function getCountdown(target: Date, now: Date): CountdownState {
  const remaining = target.getTime() - now.getTime();
  if (!Number.isFinite(remaining) || remaining <= 0) return { status: "live" };
  return {
    status: "upcoming",
    parts: {
      days: Math.floor(remaining / DAY),
      hours: Math.floor((remaining % DAY) / HOUR),
      minutes: Math.floor((remaining % HOUR) / MINUTE),
      seconds: Math.floor((remaining % MINUTE) / SECOND),
    },
  };
}

const pad = (value: number) => String(value).padStart(2, "0");

/** "DD:HH:MM:SS" — the string drawn by the 3D typography scene. Days grow past two digits when needed. */
export function formatClock(parts: CountdownParts): string {
  return [parts.days, parts.hours, parts.minutes, parts.seconds].map(pad).join(":");
}
