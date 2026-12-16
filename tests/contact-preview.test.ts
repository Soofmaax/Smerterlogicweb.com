import { describe, expect, it, vi } from "vitest";
import { POST as closedContact } from "../app/api/contact/route";
import { handleContact as POST } from "../lib/contact-handler";
it("closes the public endpoint", () => expect(closedContact().status).toBe(403));

const origin = "https://preview.example";
const valid = { name: "Test", email: "test@example.org", message: "Projet fictif", consent: true };
function submit(body: string, contentType = "application/json", from = origin) {
  return POST(new Request(origin + "/api/contact", {
    method: "POST", headers: { origin: from, "Content-Type": contentType }, body,
  }));
}

describe("preview contact endpoint", () => {
  it("confirms a simulation without echoing the fields", async () => {
    const res = await submit(JSON.stringify(valid));
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ simulated: true, errors: [] });
    expect(res.headers.get("cache-control")).toBe("no-store");
  });
  it.each([{ email: "invalid" }, { consent: false }, { message: " " }, { phone: "bad" }, { "bot-field": "filled" }, { website: "file:///test" }])(
    "rejects invalid fields", async (change) => {
      expect((await submit(JSON.stringify({ ...valid, ...change }))).status).toBe(422);
    });
  it("rejects malformed, oversized, cross-origin and non-JSON submissions", async () => {
    expect((await submit("{")).status).toBe(400);
    expect((await submit("x".repeat(24577))).status).toBe(413);
    expect((await submit("{}", "application/json", "https://other.example")).status).toBe(403);
    expect((await submit("x", "text/plain")).status).toBe(415);
  });
});

import { handleContact } from "../lib/contact-handler";
describe("server-side mail transport", () => {
  const request = () => new Request(origin+"/api/contact", { method: "POST", headers: {
    origin, "content-type": "application/json", "idempotency-key": "cb5c3680-e3ae-4007-b16d-d4697bb65915",
  }, body: JSON.stringify(valid) });
  const env = { CONTACT_MODE: "live", CONTACT_FROM: "test@example.org", RESEND_API_KEY: "test-only",
    CONTACT_RATE_LIMIT: { limit: async () => ({ success: true }) } };
  it("uses only the fake transport with a fixed recipient and validated reply address", async () => {
    const transport = vi.fn<typeof fetch>().mockResolvedValue(new Response(null, { status: 200 }));
    expect((await handleContact(request(), env, transport)).status).toBe(200);
    const body = JSON.parse(String(transport.mock.calls[0][1]?.body));
    expect(body.to).toEqual(["sonia@smarterlogicweb.com"]);
    expect(body.reply_to).toBe(valid.email);
    expect(body.text).toContain(valid.message);
  });
  it("fails closed for missing bindings, rate limit and provider outage", async () => {
    const transport = vi.fn<typeof fetch>().mockRejectedValue(new Error("offline"));
    expect((await handleContact(request(), { CONTACT_MODE: "live" }, transport)).status).toBe(503);
    expect((await handleContact(request(), { ...env, CONTACT_RATE_LIMIT: { limit: async () => ({ success: false }) } }, transport)).status).toBe(429);
    expect(transport).not.toHaveBeenCalled();
    expect((await handleContact(request(), env, transport)).status).toBe(503);
  });
});
