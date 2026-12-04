import { NextResponse } from "next/server";
import { enquirySchema, normaliseIndianMobile } from "@/lib/validation";
import { PROGRAM_LABELS, SCHOOL } from "@/lib/constants";

/**
 * Optional server-side delivery of admission enquiries.
 *
 * The website always hands enquiries to WhatsApp. If you also want a copy by
 * email / spreadsheet / CRM, set these environment variables (server-only,
 * never exposed to the browser):
 *
 *   ENQUIRY_WEBHOOK_URL     e.g. a Make / Zapier / Pipedream / Google Apps
 *                           Script / Formspree endpoint that accepts JSON
 *   ENQUIRY_WEBHOOK_SECRET  optional; sent as the "X-Webhook-Secret" header
 *
 * Without them this endpoint validates the data and replies
 * { delivered: false, configured: false }.
 */

const WINDOW_MS = 60_000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string, now: number) {
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > MAX_PER_WINDOW;
}

export async function POST(request: Request) {
  const now = Date.now();
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (rateLimited(ip, now)) {
    return NextResponse.json({ delivered: false, error: "Too many requests" }, { status: 429 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ delivered: false, error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = enquirySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { delivered: false, error: "Validation failed", issues: parsed.error.issues.map((i) => i.message) },
      { status: 422 },
    );
  }

  const { website, ...data } = parsed.data;
  // Honeypot filled → silently accept without forwarding
  if (website) return NextResponse.json({ delivered: false, configured: true });

  const webhook = process.env.ENQUIRY_WEBHOOK_URL;
  if (!webhook) return NextResponse.json({ delivered: false, configured: false });

  const payload = {
    school: SCHOOL.name,
    source: "website-admission-form",
    submittedAt: new Date(now).toISOString(),
    parentName: data.parentName,
    childName: data.childName,
    childAge: data.childAge,
    phone: `+91${normaliseIndianMobile(data.phone)}`,
    program: PROGRAM_LABELS[data.program],
    visitDate: data.visitDate || null,
    message: data.message || null,
    consent: data.consent,
  };

  try {
    const res = await fetch(webhook, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(process.env.ENQUIRY_WEBHOOK_SECRET ? { "X-Webhook-Secret": process.env.ENQUIRY_WEBHOOK_SECRET } : {}),
      },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(7000),
    });
    if (!res.ok) {
      console.error(`Enquiry webhook responded with ${res.status}`);
      return NextResponse.json({ delivered: false, configured: true }, { status: 502 });
    }
    return NextResponse.json({ delivered: true, configured: true });
  } catch (err) {
    console.error("Enquiry webhook failed", err);
    return NextResponse.json({ delivered: false, configured: true }, { status: 502 });
  }
}
