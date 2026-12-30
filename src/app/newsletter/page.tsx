"use client";

import React, { useState } from "react";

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
    <div className="max-w-3xl mx-auto w-full px-4 sm:px-6 py-12 space-y-6">
      <div className="bg-white rounded-2xl border-2 border-[#001f3f] p-6 sm:p-8 space-y-5">
        <h1 className="font-display text-3xl font-bold text-[#001f3f]">Nirmaan &amp; Lesson2Play Newsletter</h1>
        <p className="text-sm sm:text-base text-slate-700">
          Receive updates when new virtual labs, Playbooks, DIY guides, and value-education activities launch.
        </p>

        {subscribed ? (
          <div role="status" className="bg-emerald-50 border border-emerald-300 text-emerald-900 p-4 rounded-xl text-sm font-semibold">
            Thank you. {email} is now on our update list.
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="nl-email" className="block text-sm font-bold text-[#001f3f] mb-1">Email Address</label>
              <input id="nl-email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="parent@example.com" className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm" />
            </div>
            <div>
              <label htmlFor="nl-role" className="block text-sm font-bold text-[#001f3f] mb-1">I am a</label>
              <select id="nl-role" value={role} onChange={(e) => setRole(e.target.value)} className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm bg-white">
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
              <p role="alert" className="text-sm text-red-800 bg-red-50 border border-red-300 p-3 rounded-xl">{error}</p>
            )}
            <button type="submit" disabled={sending} className="disabled:opacity-60 bg-[#f5b700] hover:bg-amber-300 text-[#001f3f] font-bold px-6 py-3 rounded-xl text-sm min-h-[44px]">
              {sending ? "Subscribing..." : "Subscribe for Updates"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
