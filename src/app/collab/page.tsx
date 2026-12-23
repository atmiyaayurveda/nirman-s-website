"use client";

import React, { useState } from "react";

export default function CollabSectionPage() {
  const [topic, setTopic] = useState("Nutrition & Child Habits");
  const [question, setQuestion] = useState("");
  const [sent, setSent] = useState(false);

  const mentors = [
    { area: "Child Health & Nutrition (Sample)", focus: "Balanced school lunches, hydration, sleep schedules for ages 2 to 16." },
    { area: "Learning & Study Habits (Sample)", focus: "Helping reluctant readers, test anxiety calm routines, dyslexia-friendly pacing." },
    { area: "Value Education & Manners (Sample)", focus: "Screen-time boundaries, sibling kindness, building responsibility." },
  ];

  return (
    <div className="max-w-6xl mx-auto w-full px-4 sm:px-6 py-10 space-y-8">
      <div className="bg-[#001f3f] text-white rounded-2xl p-6 sm:p-8 space-y-2">
        <div className="text-xs font-bold text-[#f5b700]">Nirmaan Section 7 | Parents &amp; Experts</div>
        <h1 className="font-display text-3xl sm:text-4xl font-bold">Collab</h1>
        <p className="text-sm sm:text-base text-slate-200 max-w-2xl">
          Collaboration between parents, health &amp; wellness specialists, and educators to guide child development. Live expert directory onboarding is open for final setup.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {mentors.map((m) => (
          <div key={m.area} className="bg-white rounded-2xl border border-[#e5dec9] p-5 space-y-2">
            <h2 className="font-bold text-base text-[#001f3f]">{m.area}</h2>
            <p className="text-sm text-slate-700">{m.focus}</p>
          </div>
        ))}
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (!question.trim()) return;
          setSent(true);
          setQuestion("");
        }}
        className="bg-white rounded-2xl border border-[#e5dec9] p-6 space-y-4 max-w-2xl"
      >
        <h2 className="text-lg font-bold text-[#001f3f]">Submit a Parent-Expert Collab Topic</h2>
        <div>
          <label htmlFor="collab-topic" className="block text-xs font-bold text-[#001f3f] mb-1">Niche / Topic</label>
          <select id="collab-topic" value={topic} onChange={(e) => setTopic(e.target.value)} className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white">
            <option>Nutrition &amp; Child Habits</option>
            <option>Study &amp; Exam Stress</option>
            <option>Outdoor Movement &amp; Posture</option>
            <option>Manners &amp; Emotional Growth</option>
          </select>
        </div>
        <div>
          <label htmlFor="collab-q" className="block text-xs font-bold text-[#001f3f] mb-1">Question or Topic Idea</label>
          <textarea id="collab-q" rows={3} required value={question} onChange={(e) => setQuestion(e.target.value)} className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm" placeholder="Share what guidance would help your family..." />
        </div>
        <button type="submit" className="bg-[#f5b700] text-[#001f3f] font-bold px-5 py-2.5 rounded-xl text-sm min-h-[44px]">
          Submit Collab Request
        </button>
        {sent && <p className="text-sm font-semibold text-emerald-900 bg-emerald-50 p-3 rounded-xl">Saved collab topic for {topic}.</p>}
      </form>
    </div>
  );
}
