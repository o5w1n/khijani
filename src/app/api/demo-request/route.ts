import { NextRequest, NextResponse } from "next/server";
import { DEMO_ROLES, demoRequestSchema, type DemoRequest } from "@/lib/demo-request";
import { CONTACT_EMAIL, WHATSAPP_NUMBER } from "@/lib/site";

type SaveResult = "ok" | "rate_limited" | "failed";

function requiredEnv(): { supabaseUrl: string; supabaseAnonKey: string; resendKey: string; notifyTo: string } | null {
  const supabaseUrl = process.env.SUPABASE_URL;
  const supabaseAnonKey = process.env.SUPABASE_ANON_KEY;
  const resendKey = process.env.RESEND_API_KEY;
  const notifyTo = process.env.DEMO_REQUEST_TO;
  if (!supabaseUrl || !supabaseAnonKey || !resendKey || !notifyTo) return null;
  return { supabaseUrl, supabaseAnonKey, resendKey, notifyTo };
}

// submit_demo_request (migration 012) applies the durable per-IP and global
// limits in the database; anon has no direct INSERT on demo_requests.
async function saveRequest(req: DemoRequest, clientIp: string, url: string, anonKey: string): Promise<SaveResult> {
  const res = await fetch(`${url}/rest/v1/rpc/submit_demo_request`, {
    method: "POST",
    headers: {
      apikey: anonKey,
      Authorization: `Bearer ${anonKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      p_full_name: req.full_name,
      p_email: req.email,
      p_phone: req.phone,
      p_school_name: req.school_name,
      p_role: req.role,
      p_country: req.country,
      p_message: req.message ?? null,
      p_client_ip: clientIp,
    }),
  });
  if (!res.ok) {
    console.error("[demo-request] save failed:", res.status, await res.text());
    return "failed";
  }
  const result: unknown = await res.json();
  return result === "rate_limited" ? "rate_limited" : "ok";
}

async function notifyTeam(req: DemoRequest, resendKey: string, to: string): Promise<boolean> {
  const roleLabel = DEMO_ROLES.find((r) => r.value === req.role)?.label ?? req.role;
  const text = [
    `New demo request from www.khijani.africa`,
    ``,
    `Name:    ${req.full_name}`,
    `Email:   ${req.email}`,
    `Phone:   ${req.phone}`,
    `School:  ${req.school_name}`,
    `Role:    ${roleLabel}`,
    `Country: ${req.country}`,
    ``,
    `Message:`,
    req.message ?? "(none)",
    ``,
    `Reply to this email to answer them directly.`,
  ].join("\n");

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${resendKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: "Khijani Website <noreply@khijani.africa>",
      to: to.split(",").map((addr) => addr.trim()).filter(Boolean),
      reply_to: req.email,
      subject: `Demo request: ${req.school_name} (${req.country})`.replace(/\s+/g, " "),
      text,
    }),
  });
  if (!res.ok) console.error("[demo-request] email failed:", res.status, await res.text());
  return res.ok;
}

export async function POST(request: NextRequest) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";

  const body: unknown = await request.json().catch(() => null);
  const parsed = demoRequestSchema.safeParse(body);
  if (!parsed.success) {
    const honeypotTripped = parsed.error.issues.some((i) => i.path[0] === "company_website");
    // Pretend success to bots so they don't retry.
    if (honeypotTripped) return NextResponse.json({ ok: true });

    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "");
      if (key && !(key in fieldErrors)) {
        fieldErrors[key] = issue.message;
      }
    }
    return NextResponse.json(
      {
        error: parsed.error.issues[0]?.message ?? "Please review the highlighted fields below.",
        fieldErrors,
      },
      { status: 400 }
    );
  }

  const env = requiredEnv();
  if (!env) {
    console.error("[demo-request] missing SUPABASE_URL / SUPABASE_ANON_KEY / RESEND_API_KEY / DEMO_REQUEST_TO");
    return NextResponse.json(
      { error: `We couldn't submit the form right now. Please email ${CONTACT_EMAIL} or message ${WHATSAPP_NUMBER} on WhatsApp.` },
      { status: 500 }
    );
  }

  const saved = await saveRequest(parsed.data, ip, env.supabaseUrl, env.supabaseAnonKey).catch(
    (e: unknown): SaveResult => {
      console.error("[demo-request] save threw:", e);
      return "failed";
    }
  );

  // Checked before emailing so a flood can't spam the team's inbox either.
  if (saved === "rate_limited") {
    return NextResponse.json(
      { error: "Too many demo requests right now. Wait a few minutes and try again." },
      { status: 429 }
    );
  }

  const emailed = await notifyTeam(parsed.data, env.resendKey, env.notifyTo).catch((e: unknown) => {
    console.error("[demo-request] email threw:", e);
    return false;
  });

  // One channel is enough for the team to see it; only fail if both are lost.
  if (saved === "failed" && !emailed) {
    return NextResponse.json(
      {
        error: `Could not deliver your request. Please try again, or reach us at ${CONTACT_EMAIL} or ${WHATSAPP_NUMBER} on WhatsApp.`,
      },
      { status: 502 }
    );
  }
  return NextResponse.json({ ok: true });
}
