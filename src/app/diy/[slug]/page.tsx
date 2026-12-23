"use client";

import React, { use, useState } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DIY_GUIDES } from "@/data/diyAndServices";
import { DiyPopUpTextbook } from "@/components/DiyPopUpTextbook";

export default function DiyGuideDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const [copied, setCopied] = useState(false);

  if (slug === "elearning-gamification-mastery") {
    const chapters = [
      "1. Why Play Beats Passive Reading",
      "2. Picking the Right Game Mechanic",
      "3. Hook-First Chapter Design",
      "4. Designing Sandboxes with Real Variables",
      "5. Phonics & Early Childhood Errand Maps",
      "6. Story Branching for History & Values",
      "7. Building Guided Science Lab Reports",
      "8. 360-Degree Geography Explorations",
      "9. Prompts for Structured Lesson JSON",
      "10. Gentle Feedback & Hint Systems",
      "11. Classroom Links Without Student Logins",
      "12. Publishing & SCORM Readiness",
    ];
    return (
      <div className="max-w-5xl mx-auto w-full px-4 sm:px-6 py-10 space-y-8">
        <div className="text-xs font-bold text-[#92400e]">
          <Link href="/diy" className="underline">DIY Workshop</Link> / eLearning Gamification Mastery
        </div>
        <div className="bg-[#001f3f] text-white rounded-2xl p-6 sm:p-8 space-y-3">
          <div className="text-xs font-bold text-[#f5b700]">134 Pages | 12 Chapters | 5 Walkthroughs | 124 Prompts</div>
          <h1 className="font-display text-3xl font-bold">eLearning Gamification Mastery</h1>
          <p className="text-sm sm:text-base text-slate-200 max-w-2xl">
            Reference edition ($9.99 holiday / $29 regular; also bundled with Classroom Pass). Below is the complete 12-chapter syllabus.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {chapters.map((ch) => (
            <div key={ch} className="bg-white rounded-xl border border-[#e5dec9] p-4 text-sm font-bold text-[#001f3f]">
              {ch}
            </div>
          ))}
        </div>
      </div>
    );
  }

  const guide = DIY_GUIDES.find((g) => g.slug === slug);
  if (!guide) notFound();

  const copyPrompt = async () => {
    try {
      await navigator.clipboard.writeText(guide.promptTemplate);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(true);
    }
  };

  return (
    <div className="max-w-4xl mx-auto w-full px-4 sm:px-6 py-10 space-y-8">
      <div className="text-xs font-bold text-[#92400e]">
        <Link href="/diy" className="underline">DIY Workshop</Link> / Guide {String(guide.id).padStart(2, "0")}
      </div>

      <div className="bg-[#001f3f] text-white rounded-2xl p-6 sm:p-8 space-y-2">
        <div className="text-xs font-bold text-[#f5b700]">{guide.focus} | {guide.duration}</div>
        <h1 className="font-display text-3xl font-bold">{guide.title}</h1>
        <p className="text-sm sm:text-base text-slate-200">{guide.summary}</p>
      </div>

      {guide.slug === "pop-up-3d-textbook-with-ai" && (
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-[#001f3f]">Interactive Open-Book Pop-Up Preview</h2>
          <DiyPopUpTextbook heightClass="h-[340px] sm:h-[400px]" />
        </section>
      )}

      <section className="bg-white rounded-2xl border border-[#e5dec9] p-6 space-y-4">
        <h2 className="text-lg font-bold text-[#001f3f]">Step-by-Step Walkthrough</h2>
        <ol className="space-y-3 list-decimal pl-5 text-sm text-slate-800">
          {guide.steps.map((step) => (
            <li key={step} className="leading-relaxed">{step}</li>
          ))}
        </ol>
      </section>

      <section className="bg-[#faf7e8] rounded-2xl border border-[#e5dec9] p-6 space-y-3">
        <div className="flex flex-wrap justify-between items-center gap-2">
          <h2 className="text-base font-bold text-[#001f3f]">Copy-Paste Prompt Template</h2>
          <button
            type="button"
            onClick={copyPrompt}
            className="bg-[#001f3f] text-white font-bold px-4 py-2 rounded-lg text-xs min-h-[38px]"
          >
            {copied ? "Copied Prompt" : "Copy Prompt"}
          </button>
        </div>
        <pre className="bg-white p-4 rounded-xl border border-[#e5dec9] text-sm whitespace-pre-wrap text-[#001f3f]">
          {guide.promptTemplate}
        </pre>
      </section>
    </div>
  );
}
