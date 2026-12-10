"use client";

import { track } from "@vercel/analytics";

type EventProperties = Record<string, string | number | boolean>;

/**
 * Best-effort analytics wrapper. Never let tracking break the UI.
 */
export function trackEvent(name: string, properties?: EventProperties) {
  if (typeof window === "undefined") return;

  try {
    track(name, properties);
  } catch {
    // Ignore analytics failures (blocked scripts, offline, etc.)
  }
}
