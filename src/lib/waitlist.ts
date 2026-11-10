import * as z from "zod/mini";

/** Shape of the JSON body the waitlist form POSTs. Reuse it on the receiving endpoint. */
export const waitlistSchema = z.object({
  email: z.email("Enter a valid email address."),
  name: z.optional(z.string().check(z.trim(), z.maxLength(80, "Keep your name under 80 characters."))),
  template: z.string().check(z.minLength(1)),
  page: z.string().check(z.minLength(1)),
});

export type WaitlistPayload = z.infer<typeof waitlistSchema>;
export type WaitlistField = "email" | "name";

export type WaitlistResult =
  | { status: "success"; demo: boolean }
  | { status: "invalid"; fieldErrors: Partial<Record<WaitlistField, string>> }
  | { status: "error"; message: string };

export interface SubmitOptions {
  /** Absolute URL to POST to. Empty or undefined switches to demo mode. */
  endpoint: string | undefined;
  /** Value of the hidden honeypot input. Bots fill it in; people never see it. */
  honeypot?: string;
  fetchImpl?: typeof fetch;
  timeoutMs?: number;
  demoDelayMs?: number;
}

export const NETWORK_ERROR = "We couldn't reach the waitlist. Check your connection and try again.";
export const SERVER_ERROR = "Something went wrong on our side. Please try again in a moment.";
export const TIMEOUT_ERROR = "The request took too long. Please try again.";

export function validateWaitlist(input: unknown): { ok: true; data: WaitlistPayload } | { ok: false; fieldErrors: Partial<Record<WaitlistField, string>> } {
  const parsed = waitlistSchema.safeParse(input);
  if (parsed.success) return { ok: true, data: parsed.data };
  const fieldErrors: Partial<Record<WaitlistField, string>> = {};
  for (const issue of parsed.error.issues) {
    const field = issue.path[0];
    if ((field === "email" || field === "name") && !fieldErrors[field]) fieldErrors[field] = issue.message;
  }
  return { ok: false, fieldErrors };
}

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function submitWaitlist(input: unknown, options: SubmitOptions): Promise<WaitlistResult> {
  const validation = validateWaitlist(input);
  if (!validation.ok) return { status: "invalid", fieldErrors: validation.fieldErrors };

  // Pretend success so bots get no signal that they were filtered out.
  if (options.honeypot) return { status: "success", demo: false };

  const endpoint = options.endpoint?.trim();
  if (!endpoint) {
    await wait(options.demoDelayMs ?? 600);
    return { status: "success", demo: true };
  }

  const fetchImpl = options.fetchImpl ?? fetch;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), options.timeoutMs ?? 10_000);
  try {
    const response = await fetchImpl(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(validation.data),
      signal: controller.signal,
    });
    return response.ok ? { status: "success", demo: false } : { status: "error", message: SERVER_ERROR };
  } catch (error) {
    const aborted = error instanceof Error && error.name === "AbortError";
    return { status: "error", message: aborted ? TIMEOUT_ERROR : NETWORK_ERROR };
  } finally {
    clearTimeout(timer);
  }
}
