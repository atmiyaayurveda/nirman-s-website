"use client";

import React, { useState } from "react";

export default function SportsSectionPage() {
  const [selectedSport, setSelectedSport] = useState("Athletics & Running");
  const [coachMsg, setCoachMsg] = useState("");
  const [saved, setSaved] = useState(false);

  const tracks = [
    { name: "Athletics & Running", focus: "Warmups, sprint posture, breathing rhythm, and hydration.", stage: "All Stages" },
    { name: "Badminton & Racquet Footwork", focus: "Split-step agility, wrist control, and fair line calls.", stage: "Primary & Secondary" },
    { name: "Cricket & Fielding Basics", focus: "Safe catching technique, running between wickets, team spirit.", stage: "Primary & Secondary" },
    { name: "Yoga & Flexibility", focus: "Balance poses, calm breathing, and back care after study.", stage: "Playgroup to 10th" },
  ];

  return (
    <div className="max-w-6xl mx-auto w-full px-4 sm:px-6 py-10 space-y-8">
      <div className="bg-[#001f3f] text-white rounded-2xl p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-7 space-y-2">
          <div className="text-xs font-bold text-[#f5b700]">Nirmaan Section 9 | Exclusive Sports Community</div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold">Sports</h1>
          <p className="text-sm sm:text-base text-slate-200 max-w-2xl">
            Dedicated space for sports learning, training routines, updates, and connecting safely with sports teachers.
          </p>
        </div>
        <div className="lg:col-span-5">
          <svg viewBox="0 0 360 150" className="w-full h-36 bg-[#064e3b] rounded-xl border-2 border-[#f5b700]" role="img" aria-label="Sports track and field diagram">
            <rect x="20" y="20" width="320" height="110" rx="55" fill="none" stroke="#f5b700" strokeWidth="4" />
            <rect x="42" y="38" width="276" height="74" rx="37" fill="none" stroke="#ffffff" strokeWidth="2" strokeDasharray="6 4" />
            <circle cx="180" cy="75" r="18" fill="none" stroke="#f5b700" strokeWidth="3" />
            <text x="180" y="79" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="bold">FIELD</text>
          </svg>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {tracks.map((tr) => (
          <div
            key={tr.name}
            className={`rounded-2xl border p-5 space-y-2 ${
              selectedSport === tr.name ? "bg-[#faf7e8] border-2 border-[#001f3f]" : "bg-white border-[#e5dec9]"
            }`}
          >
            <div className="text-xs font-bold text-[#92400e]">{tr.stage} (Sample Track)</div>
            <h2 className="font-bold text-lg text-[#001f3f]">{tr.name}</h2>
            <p className="text-sm text-slate-700">{tr.focus}</p>
            <button
              type="button"
              onClick={() => setSelectedSport(tr.name)}
              className="bg-[#001f3f] text-white font-bold px-4 py-2 rounded-lg text-xs min-h-[38px]"
            >
              Select Track
            </button>
          </div>
        ))}
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (!coachMsg.trim()) return;
          setSaved(true);
          setCoachMsg("");
        }}
        className="bg-white rounded-2xl border border-[#e5dec9] p-6 space-y-4 max-w-2xl"
      >
        <h2 className="text-lg font-bold text-[#001f3f]">Connect with a Sports Teacher ({selectedSport})</h2>
        <div>
          <label htmlFor="sport-note" className="block text-xs font-bold text-[#001f3f] mb-1">Training Question or Parent Note</label>
          <textarea id="sport-note" rows={3} required value={coachMsg} onChange={(e) => setCoachMsg(e.target.value)} className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm" placeholder="Ask about beginner warmup drills or age-safe training..." />
        </div>
        <button type="submit" className="bg-[#f5b700] text-[#001f3f] font-bold px-5 py-2.5 rounded-xl text-sm min-h-[44px]">
          Save Sports Inquiry
        </button>
        {saved && <p className="text-sm font-semibold text-emerald-900 bg-emerald-50 p-3 rounded-xl">Inquiry noted for {selectedSport}.</p>}
      </form>
    </div>
  );
}
