"use client";

import { useState } from "react";
import { BotTrap, SendFailed, useEnquiry } from "@/components/useEnquiry";
import { memberTypes } from "@/content/paia";

// Sends straight to the PAIA inbox.
export function JoinForm() {
  const [type, setType] = useState<string | null>(null);
  const { status, send } = useEnquiry();

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const subject = `Physical AI Australia — ${type ?? "membership"} enquiry${f.get("org") ? ` — ${f.get("org")}` : ""}`;
    const body = [
      `I am a: ${type ?? "—"}`,
      `Name: ${f.get("name") ?? ""}`,
      `Organisation: ${f.get("org") ?? ""}`,
      `Email: ${f.get("email") ?? ""}`,
      `Country: ${f.get("country") ?? ""}`,
      "",
      String(f.get("message") ?? ""),
    ].join("\n");
    send(e.currentTarget, { subject, body });
  }

  const input =
    "w-full rounded-xl border border-line bg-white/[0.03] px-3.5 py-3 text-sm text-white placeholder:text-dim focus:border-volt focus:outline-none";

  if (status === "sent")
    return (
      <div role="status" className="rounded-3xl border border-line-strong bg-surface/90 px-6 py-16 text-center shadow-[0_30px_100px_-30px_rgba(94,240,200,0.35)]">
        <p className="headline text-2xl">Thanks, you&apos;re registered</p>
        <p className="mt-3 text-sm text-soft">We have your details and will reply to the email address you gave.</p>
      </div>
    );

  return (
    <form onSubmit={submit} className="rounded-3xl border border-line-strong bg-surface/90 p-6 shadow-[0_30px_100px_-30px_rgba(94,240,200,0.35)] sm:p-8">
      <fieldset>
        <legend className="text-sm text-soft">I am a…</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {memberTypes.map((t) => (
            <button
              key={t}
              type="button"
              aria-pressed={type === t}
              onClick={() => setType(type === t ? null : t)}
              className={`rounded-full border px-3.5 py-1.5 text-sm transition-colors ${
                type === t ? "border-volt bg-volt text-black" : "border-line-strong text-soft hover:text-white"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </fieldset>
      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        <input name="name" required autoComplete="name" placeholder="Name" aria-label="Name" className={input} />
        <input name="org" autoComplete="organization" placeholder="Startup / organisation" aria-label="Organisation" className={input} />
        <input name="email" type="email" required autoComplete="email" placeholder="Email" aria-label="Email" className={input} />
        <input name="country" autoComplete="country-name" placeholder="Country" aria-label="Country" className={input} />
      </div>
      <textarea
        name="message"
        rows={4}
        placeholder="What are you building, and where do you want to go?"
        aria-label="Message"
        className={`${input} mt-3 resize-none`}
      />
      <button type="submit" disabled={status === "sending"} className="disabled:opacity-60 mt-4 w-full rounded-xl bg-volt px-5 py-3 text-sm font-semibold text-black transition-colors hover:bg-white sm:w-auto">
        {status === "sending" ? "Sending…" : "Register interest"}
      </button>
      <BotTrap />
      {status === "failed" && <SendFailed className="mt-3" />}
    </form>
  );
}
