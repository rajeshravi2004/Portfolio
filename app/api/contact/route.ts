import { ChatError, failure, json, rateLimit, readJson, requireSameOrigin } from "@/lib/chat/http";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const unavailable = "Your message could not be sent. Please email me directly instead.";

function field(value: unknown, label: string, max: number) {
  const text = typeof value === "string" ? value.trim() : "";
  if (!text) throw new ChatError(`Please enter your ${label}.`, 400);
  if (text.length > max) throw new ChatError(`Your ${label} is too long.`, 400);
  return text;
}

export async function POST(request: Request) {
  try {
    requireSameOrigin(request);
    rateLimit(request, "contact", 5, 10 * 60_000);
    const body = await readJson(request, 40_000);
    const oneLine = (value: string) => value.replace(/\s+/g, " ");
    const from_name = oneLine(field(body.name, "name", 100));
    const from_email = field(body.email, "email address", 254);
    const subject = oneLine(field(body.subject, "subject", 200));
    const message = field(body.message, "message", 5000);
    if (!/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(from_email)) throw new ChatError("Please enter a valid email address.", 400);

    const { EMAILJS_SERVICE_ID: service_id, EMAILJS_TEMPLATE_ID: template_id, EMAILJS_PUBLIC_KEY: user_id } = process.env;
    if (!service_id || !template_id || !user_id) {
      console.error("Contact form: EmailJS settings are missing");
      throw new ChatError(unavailable);
    }
    const response = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ service_id, template_id, user_id, template_params: { from_name, from_email, subject, message } }),
      cache: "no-store",
      signal: AbortSignal.timeout(15_000),
    }).catch(() => null);
    if (!response?.ok) {
      // EmailJS replies with a short reason, such as a wrong template ID.
      const reason = await response?.text().catch(() => "");
      console.error("Contact form: EmailJS failed", response?.status ?? "no response", reason?.slice(0, 200) ?? "");
      throw new ChatError(unavailable, 502);
    }
    return json({ ok: true });
  } catch (error) { return failure(error); }
}
