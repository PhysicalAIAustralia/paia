"use server";

import { paia } from "@/content/paia";

export type Enquiry = {
  subject: string;
  body: string;
  /** The visitor's address, so replying in the inbox goes to them. */
  replyTo: string;
  /** Hidden field people never see. Bots fill it in. */
  trap: string;
};

const EMAIL = /^[^\s@<>,;"]+@[^\s@<>,;"]+\.[^\s@<>,;"]+$/;

/**
 * Emails a form enquiry to the PAIA inbox (paia.email in src/content/paia.ts) through Resend.
 * The recipient is fixed here, so the forms can't be used to email anyone else.
 * Needs RESEND_API_KEY. ENQUIRY_FROM is optional: set it once the sending
 * domain is verified in Resend. Until then Resend only delivers to the account's own address.
 */
export async function sendEnquiry(enquiry: Enquiry): Promise<{ ok: boolean }> {
  const text = (value: unknown, max: number) => (typeof value === "string" ? value.trim().slice(0, max) : "");
  const replyTo = text(enquiry?.replyTo, 254);
  const subject = text(enquiry?.subject, 200).replace(/\s+/g, " ");
  const body = text(enquiry?.body, 10_000);

  if (enquiry?.trap) return { ok: true }; // a bot: pretend it worked
  if (!EMAIL.test(replyTo) || !subject || !body) return { ok: false };

  const key = process.env.RESEND_API_KEY;
  if (!key) {
    console.error("Enquiry not sent: RESEND_API_KEY is not set");
    return { ok: false };
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json", "User-Agent": "website-forms/1.0" },
      body: JSON.stringify({
        from: process.env.ENQUIRY_FROM || "Physical AI Australia website <onboarding@resend.dev>",
        to: [paia.email],
        reply_to: replyTo,
        subject,
        text: body,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) {
      console.error("Enquiry not sent: Resend answered", res.status, await res.text());
      return { ok: false };
    }
    return { ok: true };
  } catch (error) {
    console.error("Enquiry not sent:", error);
    return { ok: false };
  }
}
