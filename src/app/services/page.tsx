"use client";

import React, { useState } from "react";
import Link from "next/link";
import { B2B_SERVICE_GUIDES } from "@/data/diyAndServices";

export default function ServicesPage() {
  const [name, setName] = useState("");
  const [org, setOrg] = useState("");
  const [email, setEmail] = useState("");
  const [serviceType, setServiceType] = useState("Custom 3D Virtual Lab");
  const [budget, setBudget] = useState("$2,000 - $5,000");
  const [details, setDetails] = useState("");
  const [website, setWebsite] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (sending) return;
    setSending(true);
    setError("");
    try {
      const res = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, org, email, serviceType, budget, details, website }),
      });
      const result = await res.json();
      if (result.ok) {
        setSubmitted(true);
      } else if (res.status === 400) {
        setError(result.error);
      } else {
        setError("Sorry, your inquiry was not sent. Your answers are still here, so please try again in a few minutes.");
      }
    } catch {
      setError("Sorry, your inquiry was not sent. Please check your internet connection and try again.");
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 py-10 space-y-12">
      <div className="bg-[#001f3f] text-white rounded-2xl p-6 sm:p-8 space-y-3">
        <div className="text-xs font-bold text-[#f5b700]">Custom Curriculum &amp; Training Builds</div>
        <h1 className="font-display text-3xl sm:text-4xl font-bold">
          Commission Custom Learning Games &amp; Simulations
        </h1>
        <p className="text-sm sm:text-base text-slate-200 max-w-2xl leading-relaxed">
          Serious games, interactive textbooks, 3D virtual labs, and SCORM / xAPI LMS training modules tailored to your curriculum (custom projects starting at $2,000).
        </p>
      </div>

      {/* Not For Callout + Custom Offerings */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-5 bg-rose-50 border-2 border-rose-300 rounded-2xl p-6 space-y-3">
          <div className="text-xs font-extrabold text-rose-900">NOT A FIT FOR</div>
          <h2 className="font-display text-xl font-bold text-[#001f3f]">What we do not build</h2>
          <ul className="space-y-2 text-sm text-slate-800 list-disc pl-5">
            <li>Slide-deck click-next compliance PDFs with a token multiple choice end quiz</li>
            <li>Pay-to-win consumer entertainment apps with ads or loot crates</li>
            <li>Closed black-box codebases your team cannot update or host</li>
            <li>Rush overnight builds that skip educational prototyping</li>
          </ul>
        </div>

        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            { title: "Serious Games & Curriculum Quests", desc: "Story adventures, phonics maps, and math missions aligned to your exact syllabus." },
            { title: "3D Virtual Labs & Sandboxes", desc: "Deterministic physics, chemistry, biology, and engineering experiments with printable reports." },
            { title: "SCORM & xAPI LMS Modules", desc: "Drop-in HTML5 packages for Moodle, Canvas, TalentLMS, and Articulate Storyline web objects." },
            { title: "Interactive Textbooks", desc: "Multi-chapter Hook-to-Review lessons with built-in audio narration and teacher answer keys." },
          ].map((item) => (
            <div key={item.title} className="bg-white rounded-2xl border border-[#e5dec9] p-5 space-y-1.5">
              <h3 className="font-bold text-base text-[#001f3f]">{item.title}</h3>
              <p className="text-sm text-slate-700">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Every Project Includes + How It Works */}
      <section className="space-y-5">
        <h2 className="font-display text-2xl font-bold text-[#001f3f]">Every project includes</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {[
            "Full ownership & clean source code",
            "Works across Chromebook, iPad & desktop",
            "SCORM 1.2 / 2004 / xAPI package ready",
            "Interactive Playwright-tested controls",
            "Zero third-party ad or tracking bloat",
            "Optional voiceover & captions support",
            "Custom art direction in your palette",
            "Teacher guides & answer keys",
            "Post-launch bugfix warranty window",
          ].map((inc) => (
            <div key={inc} className="bg-[#fffff0] border border-[#e5dec9] rounded-xl px-4 py-3 text-xs font-bold text-[#001f3f]">
              {inc}
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-5">
        <h2 className="font-display text-2xl font-bold text-[#001f3f]">How it works</h2>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
          {[
            { step: "1. Brief", desc: "Share your curriculum topic, audience age, and delivery goals." },
            { step: "2. Call", desc: "20-minute scoping review covering mechanics and timeline." },
            { step: "3. Contract", desc: "Fixed-price statement of work with clear IP ownership." },
            { step: "4. Milestones", desc: "Weekly playable links you test live in your browser." },
            { step: "5. Launch", desc: "Tested web or SCORM/xAPI build handed to your team." },
          ].map((m) => (
            <div key={m.step} className="bg-white border-2 border-[#001f3f] rounded-2xl p-4 space-y-1">
              <div className="font-extrabold text-sm text-[#92400e]">{m.step}</div>
              <p className="text-xs text-slate-700">{m.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Questions buyers ask */}
        <div className="lg:col-span-6 space-y-3">
          <h2 className="font-display text-2xl font-bold text-[#001f3f]">Questions buyers ask</h2>
          {[
            { q: "How much does a custom learning game cost?", a: "Focused mini-games start around $2,000; multi-lab simulators and interactive books range $5,000 to $15,000+." },
            { q: "How long does a project take?", a: "Most single-topic simulations ship in 2 to 4 weeks with weekly browser demos." },
            { q: "Do the games work in our LMS?", a: "Yes. We package clean HTML5, SCORM 1.2/2004, or xAPI zips for Moodle, Canvas, and TalentLMS." },
            { q: "Who owns the source code when done?", a: "You receive full rights and deployable source code for your commissioned curriculum." },
          ].map((faq) => (
            <div key={faq.q} className="bg-white rounded-xl border border-[#e5dec9] p-4 space-y-1">
              <div className="font-bold text-sm text-[#001f3f]">{faq.q}</div>
              <p className="text-xs text-slate-700">{faq.a}</p>
            </div>
          ))}
        </div>

        {/* Commission Inquiry Form */}
        <div className="lg:col-span-6 bg-white rounded-2xl border-2 border-[#001f3f] p-6 space-y-4">
          <h2 className="font-display text-2xl font-bold text-[#001f3f]">Commission Inquiry</h2>
          {submitted ? (
            <div role="status" className="bg-emerald-50 border border-emerald-300 text-emerald-900 p-5 rounded-xl space-y-2">
              <div className="font-bold text-base">Inquiry Sent</div>
              <p className="text-sm">
                Thank you, {name}. Your brief for <strong>{serviceType}</strong> ({budget}) has been sent to our team.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setDetails("");
                }}
                className="bg-[#001f3f] text-white font-bold px-4 py-2 rounded-lg text-xs min-h-[38px]"
              >
                New Inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="srv-name" className="block text-xs font-bold text-[#001f3f] mb-1">Your Name</label>
                  <input id="srv-name" type="text" required value={name} onChange={(e) => setName(e.target.value)} className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm" />
                </div>
                <div>
                  <label htmlFor="srv-org" className="block text-xs font-bold text-[#001f3f] mb-1">School / Organization</label>
                  <input id="srv-org" type="text" value={org} onChange={(e) => setOrg(e.target.value)} className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm" />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="srv-email" className="block text-xs font-bold text-[#001f3f] mb-1">Email</label>
                  <input id="srv-email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm" />
                </div>
                <div>
                  <label htmlFor="srv-budget" className="block text-xs font-bold text-[#001f3f] mb-1">Estimated Budget</label>
                  <select id="srv-budget" value={budget} onChange={(e) => setBudget(e.target.value)} className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white">
                    <option>$2,000 - $5,000</option>
                    <option>$5,000 - $15,000</option>
                    <option>$15,000+</option>
                  </select>
                </div>
              </div>
              <div>
                <label htmlFor="srv-type" className="block text-xs font-bold text-[#001f3f] mb-1">Project Type</label>
                <select id="srv-type" value={serviceType} onChange={(e) => setServiceType(e.target.value)} className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white">
                  <option>Custom 3D Virtual Lab</option>
                  <option>SCORM / xAPI Training Simulation</option>
                  <option>Interactive Playbook Series</option>
                  <option>Learning Game for K-10</option>
                </select>
              </div>
              <div>
                <label htmlFor="srv-details" className="block text-xs font-bold text-[#001f3f] mb-1">Curriculum / Project Notes</label>
                <textarea id="srv-details" rows={3} value={details} onChange={(e) => setDetails(e.target.value)} className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm" placeholder="Describe grade level, learning goals, and LMS requirements..." />
              </div>
              <div className="hidden" aria-hidden="true">
                <label htmlFor="srv-website">Leave this empty</label>
                <input id="srv-website" type="text" tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
              </div>
              {error && (
                <p role="alert" className="text-sm text-red-800 bg-red-50 border border-red-300 p-3 rounded-xl">{error}</p>
              )}
              <button type="submit" disabled={sending} className="disabled:opacity-60 w-full bg-[#f5b700] hover:bg-amber-300 text-[#001f3f] font-bold py-3 rounded-xl text-sm min-h-[44px]">
                {sending ? "Sending..." : "Submit Commission Inquiry"}
              </button>
            </form>
          )}
        </div>
      </div>

      {/* 8 Guides for Training Teams */}
      <section id="guides" className="space-y-5">
        <h2 className="font-display text-2xl font-bold text-[#001f3f]">
          Guides for Training Teams &amp; Schools ({B2B_SERVICE_GUIDES.length})
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {B2B_SERVICE_GUIDES.map((g) => (
            <Link
              key={g.slug}
              href={`/services/${g.slug}`}
              className="bg-white rounded-xl border border-[#e5dec9] p-4 hover:border-[#001f3f] transition-colors flex flex-col justify-between gap-3"
            >
              <div className="space-y-1.5">
                <h3 className="font-bold text-sm text-[#001f3f]">{g.title}</h3>
                <p className="text-xs text-slate-700">{g.summary}</p>
              </div>
              <span className="text-xs font-bold text-[#92400e] underline">Read Guide</span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
