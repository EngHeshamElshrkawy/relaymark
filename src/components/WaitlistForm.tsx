"use client";

import { useState } from "react";

type Status = "idle" | "loading" | "success" | "error";

export default function WaitlistForm({ compact = false }: { compact?: boolean }) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setMessage("");
    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok) throw new Error(data.error ?? "Something went wrong.");
      setStatus("success");
      setMessage("You're on the list. We'll email you when your invite is ready.");
      setEmail("");
    } catch (err) {
      setStatus("error");
      setMessage(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  return (
    <div className={compact ? "w-full max-w-md" : "w-full max-w-lg"}>
      <form onSubmit={onSubmit} className="flex flex-col gap-3 sm:flex-row">
        <label htmlFor={compact ? "email-bottom" : "email-top"} className="sr-only">
          Work email
        </label>
        <input
          id={compact ? "email-bottom" : "email-top"}
          type="email"
          required
          placeholder="you@company.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className={`flex-1 rounded-xl border px-4 py-3 text-white outline-none focus:ring-2 ${
            compact
              ? "border-white/30 bg-white/15 placeholder:text-brand-100/80 focus:ring-white/50"
              : "border-white/10 bg-white/5 placeholder:text-gray-500 focus:border-brand-500 focus:ring-brand-500/40"
          }`}
        />
        <button
          type="submit"
          disabled={status === "loading"}
          className={`whitespace-nowrap rounded-xl px-6 py-3 font-semibold shadow-lg transition disabled:opacity-60 ${
            compact
              ? "bg-white text-brand-700 hover:bg-brand-50"
              : "bg-brand-600 text-white shadow-brand-600/30 hover:bg-brand-500"
          }`}
        >
          {status === "loading" ? "Joining..." : "Join the waitlist"}
        </button>
      </form>
      <p
        role="status"
        aria-live="polite"
        className={`mt-3 min-h-5 text-sm ${
          status === "error" ? (compact ? "text-rose-200" : "text-rose-400") : compact ? "text-white" : "text-emerald-400"
        }`}
      >
        {message}
      </p>
    </div>
  );
}
