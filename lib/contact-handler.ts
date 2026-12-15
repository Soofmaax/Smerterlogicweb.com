import { z } from "zod";

const fields = z.object({
  name: z.string().trim().min(1).max(100),
  email: z.string().trim().email().max(254),
  website: z
    .string()
    .trim()
    .max(2048)
    .refine((value) => {
      if (!value) return true;
      try {
        const url = new URL(value.includes("://") ? value : "https://" + value);
        return (
          ["http:", "https:"].includes(url.protocol) &&
          url.hostname.includes(".") &&
          !url.username &&
          !url.password
        );
      } catch {
        return false;
      }
    })
    .optional(),
  message: z.string().trim().min(1).max(4000),
  phone: z
    .string()
    .max(32)
    .regex(/^(?:[+\d][\d\s().-]{5,31})?$/)
    .optional(),

  consent: z.literal(true),
  "bot-field": z.literal("").optional(),
});

type MailBindings = {
  CONTACT_MODE?: string;
  RESEND_API_KEY?: string;
  CONTACT_FROM?: string;
  CONTACT_RATE_LIMIT?: { limit(options: { key: string }): Promise<{ success: boolean }> };
};

export async function handleContact(
  request: Request,
  env: MailBindings = {},
  transport: typeof fetch = fetch
) {
  const reply = (status: number, errors: string[] = []) =>
    Response.json(
      { simulated: status === 200 && env.CONTACT_MODE !== "live", errors },
      {
        status,
        headers: { "Cache-Control": "no-store" },
      }
    );
  const origin = request.headers.get("origin");
  // A TLS-terminating preview proxy can change the scheme and host seen by workerd.
  const sameOriginBrowser = request.headers.get("sec-fetch-site") === "same-origin";
  if (
    !origin ||
    origin === "null" ||
    (origin !== new URL(request.url).origin && !sameOriginBrowser)
  )
    return reply(403);
  if (request.headers.get("content-type")?.split(";")[0] !== "application/json") return reply(415);
  const reader = request.body?.getReader();
  if (!reader) return reply(400);
  const decoder = new TextDecoder();
  let size = 0;
  let text = "";
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > 24576) {
        await reader.cancel();
        return reply(413);
      }
      text += decoder.decode(value, { stream: true });
    }
    const result = fields.safeParse(JSON.parse(text + decoder.decode()));
    if (!result.success)
      return reply(
        422,
        result.error.issues.map((issue) => String(issue.path[0]))
      );
    if (env.CONTACT_MODE !== "live") return reply(200);
    if (
      !env.RESEND_API_KEY ||
      !z.string().email().safeParse(env.CONTACT_FROM).success ||
      !env.CONTACT_RATE_LIMIT
    )
      return reply(503);
    const id = request.headers.get("idempotency-key");
    if (!z.string().uuid().safeParse(id)) return reply(400);
    const { name, email, message, phone, website } = result.data;
    try {
      const limited = await env.CONTACT_RATE_LIMIT.limit({
        key: request.headers.get("cf-connecting-ip") || "unknown",
      });
      if (!limited.success) return reply(429);
      const sent = await transport("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: "Bearer " + env.RESEND_API_KEY,
          "Content-Type": "application/json",
          "Idempotency-Key": "contact/" + id,
        },
        body: JSON.stringify({
          from: env.CONTACT_FROM,
          to: ["sonia@smarterlogicweb.com"],
          reply_to: email,
          subject: "Demande depuis le site",
          text: [name, message, website, phone].filter(Boolean).join("\n\n"),
        }),
        signal: AbortSignal.timeout(8000),
      });
      return reply(sent.ok ? 200 : 503);
    } catch {
      return reply(503);
    }
  } catch {
    return reply(400);
  }
}
