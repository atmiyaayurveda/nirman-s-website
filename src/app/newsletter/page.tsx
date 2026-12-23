"use client";

import React, { useState } from "react";

export default function NewsletterPage() {
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("Parent");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes("@")) return;
    setSubscribed(true);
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
            Subscribed {email} ({role}) in your local session preferences.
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
            <button type="submit" className="bg-[#f5b700] hover:bg-amber-300 text-[#001f3f] font-bold px-6 py-3 rounded-xl text-sm min-h-[44px]">
              Subscribe for Updates
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
