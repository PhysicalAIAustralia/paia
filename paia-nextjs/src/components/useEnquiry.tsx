"use client";

import { useState } from "react";
import { sendEnquiry, type Enquiry } from "@/app/actions";
import { paia } from "@/content/paia";

export type EnquiryStatus = "idle" | "sending" | "sent" | "failed";

/** Sends a form straight to the PAIA inbox and tracks how it went. */
export function useEnquiry() {
  const [status, setStatus] = useState<EnquiryStatus>("idle");

  async function send(form: HTMLFormElement, enquiry: Pick<Enquiry, "subject" | "body">) {
    if (status === "sending") return;
    const data = new FormData(form);
    setStatus("sending");
    try {
      const { ok } = await sendEnquiry({
        ...enquiry,
        replyTo: String(data.get("email") ?? ""),
        trap: String(data.get("website") ?? ""),
      });
      setStatus(ok ? "sent" : "failed");
    } catch {
      setStatus("failed"); // offline, or the site was redeployed while the page was open
    }
  }

  return { status, send };
}

/** Hidden field that catches form bots. */
export function BotTrap() {
  return (
    <div className="hidden" aria-hidden>
      <input name="website" tabIndex={-1} autoComplete="off" />
    </div>
  );
}

export function SendFailed({ className = "" }: { className?: string }) {
  return (
    <p role="alert" className={`text-xs text-soft ${className}`}>
      Sorry, that didn&apos;t send. Your details are still here, so please try again, or write to{" "}
      <span className="text-white select-all">{paia.email}</span>.
    </p>
  );
}
