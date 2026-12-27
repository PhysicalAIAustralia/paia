"use server";

export type Enquiry = {
  subject: string;
  body: string;
  /** The visitor's address, so replying in the inbox goes to them. */
  replyTo: string;
  /** Hidden field people never see. Bots fill it in. */
  trap: string;
};

/** Sends a form enquiry through eliticomarketing.com, which emails it to info@eliticomarketing.com. */
export async function sendEnquiry(enquiry: Enquiry): Promise<{ ok: boolean }> {
  try {
    const res = await fetch("https://eliticomarketing.com/api/paia-enquiry", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        subject: enquiry?.subject,
        body: enquiry?.body,
        replyTo: enquiry?.replyTo,
        trap: enquiry?.trap,
      }),
      cache: "no-store",
      signal: AbortSignal.timeout(15_000),
    });
    if (!res.ok) console.error("Enquiry not sent: eliticomarketing.com answered", res.status);
    return { ok: res.ok };
  } catch (error) {
    console.error("Enquiry not sent:", error);
    return { ok: false };
  }
}
