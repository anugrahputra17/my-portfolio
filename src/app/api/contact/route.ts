import { NextResponse } from "next/server";

export const runtime = "nodejs";

const TO_EMAIL =
  process.env.CONTACT_TO_EMAIL ?? "its.putra.workspace@gmail.com";

const FROM_EMAIL =
  process.env.CONTACT_FROM_EMAIL ??
  "Portfolio Contact <onboarding@resend.dev>";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 5;

/**
 * Best-effort in-memory rate limit. Serverless instances are ephemeral, but
 * this still stops naive floods within a single warm instance.
 */
const rateLimit = new Map<string, { count: number; resetAt: number }>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimit.get(ip);

  if (!entry || now > entry.resetAt) {
    rateLimit.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }

  entry.count += 1;
  return entry.count > RATE_LIMIT_MAX;
}

export async function POST(request: Request) {
  const apiKey = process.env.RESEND_API_KEY;

  if (!apiKey) {
    return NextResponse.json(
      { error: "not_configured" },
      { status: 503 }
    );
  }

  let payload: unknown;

  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "invalid_body" }, { status: 400 });
  }

  const data = payload as {
    name?: unknown;
    email?: unknown;
    message?: unknown;
    website?: unknown;
  };

  // Honeypot: accept silently so bots believe they succeeded.
  if (typeof data.website === "string" && data.website.trim() !== "") {
    return NextResponse.json({ ok: true });
  }

  const name = typeof data.name === "string" ? data.name.trim() : "";
  const email = typeof data.email === "string" ? data.email.trim() : "";
  const message = typeof data.message === "string" ? data.message.trim() : "";

  if (!name || name.length > 80) {
    return NextResponse.json({ error: "invalid_name" }, { status: 400 });
  }

  if (
    !email ||
    email.length > 200 ||
    !EMAIL_PATTERN.test(email)
  ) {
    return NextResponse.json({ error: "invalid_email" }, { status: 400 });
  }

  if (message.length < 10 || message.length > 5000) {
    return NextResponse.json({ error: "invalid_message" }, { status: 400 });
  }

  const forwardedFor = request.headers.get("x-forwarded-for");
  const ip = forwardedFor?.split(",")[0]?.trim() || "unknown";

  if (isRateLimited(ip)) {
    return NextResponse.json({ error: "rate_limited" }, { status: 429 });
  }

  const resendResponse = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: FROM_EMAIL,
      to: [TO_EMAIL],
      reply_to: email,
      subject: `Portfolio contact — ${name}`,
      text: [
        `Name: ${name}`,
        `Email: ${email}`,
        "",
        message,
      ].join("\n"),
    }),
  });

  if (!resendResponse.ok) {
    return NextResponse.json(
      { error: "send_failed" },
      { status: 502 }
    );
  }

  return NextResponse.json({ ok: true });
}
