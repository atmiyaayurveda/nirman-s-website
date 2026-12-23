"use client";

import React, { useState } from "react";
import { useNirmaan } from "@/lib/nirmaanStore";

export default function JournalingSectionPage() {
  const { journals, addJournalEntry, parentName, children, activeChildId } = useNirmaan();
  const activeChild = children.find((c) => c.id === activeChildId) || children[0];

  const [authorType, setAuthorType] = useState<"child" | "parent">("child");
  const [title, setTitle] = useState("");
  const [mood, setMood] = useState("Grateful");
  const [body, setBody] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !body.trim()) return;
    addJournalEntry({
      authorType,
      authorName: authorType === "parent" ? parentName : activeChild.name.split(" ")[0],
      mood,
      title: title.trim(),
      body: body.trim(),
    });
    setTitle("");
    setBody("");
  };

  return (
    <div className="max-w-6xl mx-auto w-full px-4 sm:px-6 py-10 space-y-8">
      <div className="bg-[#001f3f] text-white rounded-2xl p-6 sm:p-8 space-y-2">
        <div className="text-xs font-bold text-[#f5b700]">Nirmaan Section 5 | Two Reflection Spaces</div>
        <h1 className="font-display text-3xl sm:text-4xl font-bold">Journaling</h1>
        <p className="text-sm sm:text-base text-slate-200 max-w-2xl">
          Dedicated reflection journals for Parents and Children to celebrate effort, curiosity, and daily gratitude.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-[#e5dec9] p-6 space-y-4">
        <h2 className="text-lg font-bold text-[#001f3f]">Write New Journal Entry</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <label htmlFor="j-space" className="block text-xs font-bold text-[#001f3f] mb-1">Journal Space</label>
            <select id="j-space" value={authorType} onChange={(e) => setAuthorType(e.target.value as "child" | "parent")} className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-sm bg-white">
              <option value="child">Kids&apos; Journal ({activeChild.name.split(" ")[0]})</option>
              <option value="parent">Parents&apos; Journal ({parentName})</option>
            </select>
          </div>
          <div>
            <label htmlFor="j-mood" className="block text-xs font-bold text-[#001f3f] mb-1">Mood / Value</label>
            <select id="j-mood" value={mood} onChange={(e) => setMood(e.target.value)} className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-sm bg-white">
              <option>Grateful</option>
              <option>Curious</option>
              <option>Proud</option>
              <option>Calm</option>
            </select>
          </div>
          <div>
            <label htmlFor="j-title" className="block text-xs font-bold text-[#001f3f] mb-1">Title</label>
            <input id="j-title" type="text" required value={title} onChange={(e) => setTitle(e.target.value)} placeholder="What went well today?" className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-sm" />
          </div>
        </div>
        <div>
          <label htmlFor="j-body" className="block text-xs font-bold text-[#001f3f] mb-1">Reflection</label>
          <textarea id="j-body" rows={3} required value={body} onChange={(e) => setBody(e.target.value)} placeholder="Write one honest thing you learned or helped with today..." className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-sm" />
        </div>
        <button type="submit" className="bg-[#f5b700] text-[#001f3f] font-bold px-5 py-2.5 rounded-xl text-sm min-h-[44px]">
          Save Journal Entry
        </button>
      </form>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {(["child", "parent"] as const).map((type) => {
          const list = journals.filter((j) => j.authorType === type);
          return (
            <section key={type} className="space-y-4">
              <h2 className="font-display text-2xl font-bold text-[#001f3f] border-b border-[#e5dec9] pb-2">
                {type === "child" ? "Kids' Journal" : "Parents' Journal"}
              </h2>
              {list.length === 0 ? (
                <p className="text-sm text-slate-600 bg-white p-5 rounded-xl border border-[#e5dec9]">No entries yet.</p>
              ) : (
                list.map((entry) => (
                  <article key={entry.id} className="bg-white rounded-2xl border border-[#e5dec9] p-5 space-y-2">
                    <div className="flex justify-between text-xs font-bold text-[#92400e]">
                      <span>{entry.authorName} | {entry.mood}</span>
                      <span>{entry.date}</span>
                    </div>
                    <h3 className="font-bold text-base text-[#001f3f]">{entry.title}</h3>
                    <p className="text-sm text-slate-700 leading-relaxed">{entry.body}</p>
                  </article>
                ))
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
}
