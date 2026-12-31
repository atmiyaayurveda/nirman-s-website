"use client";

import { useState } from "react";
import { PageShell } from "@/components/PageShell";

export default function NewsletterPage() {
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("Parent");
  const [website, setWebsite] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (sending) return;
    setSending(true);
    setError("");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, role, website }),
      });
      const result = await res.json();
      if (result.ok) setSubscribed(true);
      else setError(res.status === 400 ? result.error : "Sorry, you were not subscribed. Please try again in a few minutes.");
    } catch {
      setError("Sorry, you were not subscribed. Please check your internet connection and try again.");
    } finally {
      setSending(false);
    }
  };

  return (
    <PageShell title="Newsletter" tagline="Stay updated with new stories, cards, activities and games.">
      <div className="max-w-xl space-y-6">
        {subscribed ? (
          <div role="status" className="bg-[var(--emerald-light)] border border-[var(--emerald)] text-[var(--emerald-dark)] p-5 rounded-xl text-sm font-semibold">
            Thank you. {email} is now on our update list.
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="card p-5 space-y-4">
            <p className="text-sm">Parents only. Do not enter a child&apos;s email. See <a href="/privacy" className="underline">Privacy</a>.</p>
            <label className="flex gap-2 text-sm"><input type="checkbox" required /> I agree to the privacy note for this message.</label>
            <div>
              <label htmlFor="nl-email" className="block text-xs font-bold text-[var(--maroon)] mb-1">Email Address</label>
              <input
                id="nl-email"
                name="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full min-h-11 px-3 rounded-xl border"
                placeholder="parent@example.com"
              />
            </div>
            <div>
              <label htmlFor="nl-role" className="block text-xs font-bold text-[var(--maroon)] mb-1">I am a</label>
              <select
                id="nl-role"
                name="role"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="w-full min-h-11 px-3 rounded-xl border"
              >
                <option>Parent</option>
                <option>Teacher / School Leader</option>
                <option>Homeschool Educator</option>
                <option>Instructional Designer</option>
              </select>
            </div>
            <div className="hidden" aria-hidden="true">
              <label htmlFor="nl-website">Leave this empty</label>
              <input id="nl-website" type="text" tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
            </div>
            {error && (
              <p role="alert" className="text-sm text-[var(--rose)] bg-[var(--rose-light)] border border-[var(--rose)] p-3 rounded-xl">
                {error}
              </p>
            )}
            <button type="submit" disabled={sending} className="disabled:opacity-60 btn btn-primary w-full min-h-[44px]">
              {sending ? "Subscribing..." : "Subscribe for Updates"}
            </button>
          </form>
        )}
      </div>
    </PageShell>
  );
}