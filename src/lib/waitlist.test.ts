import { describe, expect, it, vi } from "vitest";
import { NETWORK_ERROR, SERVER_ERROR, TIMEOUT_ERROR, submitWaitlist, validateWaitlist } from "./waitlist";

const valid = { email: "ada@example.com", name: "Ada", template: "saas", page: "/saas/" };
const okFetch = () => vi.fn<typeof fetch>().mockResolvedValue(new Response("{}", { status: 200 }));

describe("validateWaitlist", () => {
  it("accepts a valid payload and trims the name", () => {
    expect(validateWaitlist({ ...valid, name: "  Ada  " })).toEqual({ ok: true, data: { ...valid, name: "Ada" } });
  });

  it("allows the name to be omitted", () => {
    expect(validateWaitlist({ ...valid, name: undefined }).ok).toBe(true);
  });

  it("reports field errors for a bad email and an overlong name", () => {
    const result = validateWaitlist({ ...valid, email: "not-an-email", name: "x".repeat(81) });
    expect(result).toEqual({
      ok: false,
      fieldErrors: { email: "Enter a valid email address.", name: "Keep your name under 80 characters." },
    });
  });
});

describe("submitWaitlist", () => {
  it("does not call the endpoint when input is invalid", async () => {
    const fetchImpl = okFetch();
    const result = await submitWaitlist({ ...valid, email: "" }, { endpoint: "https://api.test/waitlist", fetchImpl });
    expect(result.status).toBe("invalid");
    expect(fetchImpl).not.toHaveBeenCalled();
  });

  it("POSTs the validated JSON payload", async () => {
    const fetchImpl = okFetch();
    const result = await submitWaitlist(valid, { endpoint: "https://api.test/waitlist", fetchImpl });
    expect(result).toEqual({ status: "success", demo: false });
    const [url, init] = fetchImpl.mock.calls[0]!;
    expect(url).toBe("https://api.test/waitlist");
    expect(init?.method).toBe("POST");
    expect(JSON.parse(String(init?.body))).toEqual(valid);
  });

  it("runs in demo mode without an endpoint", async () => {
    const fetchImpl = okFetch();
    const result = await submitWaitlist(valid, { endpoint: "  ", fetchImpl, demoDelayMs: 0 });
    expect(result).toEqual({ status: "success", demo: true });
    expect(fetchImpl).not.toHaveBeenCalled();
  });

  it("silently drops honeypot submissions", async () => {
    const fetchImpl = okFetch();
    const result = await submitWaitlist(valid, { endpoint: "https://api.test/waitlist", fetchImpl, honeypot: "Acme" });
    expect(result).toEqual({ status: "success", demo: false });
    expect(fetchImpl).not.toHaveBeenCalled();
  });

  it("maps non-2xx responses to a server error", async () => {
    const fetchImpl = vi.fn<typeof fetch>().mockResolvedValue(new Response("nope", { status: 500 }));
    expect(await submitWaitlist(valid, { endpoint: "https://api.test/waitlist", fetchImpl })).toEqual({ status: "error", message: SERVER_ERROR });
  });

  it("maps network failures to a connection error", async () => {
    const fetchImpl = vi.fn<typeof fetch>().mockRejectedValue(new TypeError("Failed to fetch"));
    expect(await submitWaitlist(valid, { endpoint: "https://api.test/waitlist", fetchImpl })).toEqual({ status: "error", message: NETWORK_ERROR });
  });

  it("aborts slow requests", async () => {
    const fetchImpl = vi.fn<typeof fetch>((_url, init) =>
      new Promise((_resolve, reject) => {
        init?.signal?.addEventListener("abort", () => reject(new DOMException("Aborted", "AbortError")));
      }),
    );
    expect(await submitWaitlist(valid, { endpoint: "https://api.test/waitlist", fetchImpl, timeoutMs: 5 })).toEqual({ status: "error", message: TIMEOUT_ERROR });
  });
});
