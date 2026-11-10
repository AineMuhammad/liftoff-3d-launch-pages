const FALLBACK_SITE_URL = "http://localhost:3000";

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || FALLBACK_SITE_URL).replace(/\/+$/, "");

export const waitlistEndpoint = process.env.NEXT_PUBLIC_WAITLIST_ENDPOINT || undefined;
