"use client";

import React, { useState } from "react";
import Link from "next/link";
import { PLAYBOOKS_CATALOG } from "@/data/playbooksCatalog";
import { useNirmaan } from "@/lib/nirmaanStore";

const VIDEO_LESSONS = [
  {
    id: "v-1",
    topic: "Daily Routine",
    title: "How to Plan a Calm Morning Before School",
    stage: "Kindergarten & Primary",
    duration: "4 min lesson (Sample outline)",
    points: ["Wake up on time, stretch, brush teeth", "Pack school bag the night before", "Eat breakfast calmly without rushing"],
  },
  {
    id: "v-2",
    topic: "Manners",
    title: "Respectful Listening & Polite Requests",
    stage: "Playgroup to Primary",
    duration: "3 min lesson (Sample outline)",
    points: ["Look at the person speaking", "Use please, thank you, and excuse me genuinely", "Wait for your turn before interrupting"],
  },
  {
    id: "v-3",
    topic: "Learning Discipline",
    title: "25-Minute Focused Study Sprints",
    stage: "Primary & Secondary",
    duration: "5 min lesson (Sample outline)",
    points: ["Clear desk to one notebook and pen", "Read Hook question before looking at formulas", "Write down what you still need to practice"],
  },
];

export default function LearningSectionPage() {
  const { speakText } = useNirmaan();
  const [activeId, setActiveId] = useState(VIDEO_LESSONS[0].id);
  const current = VIDEO_LESSONS.find((v) => v.id === activeId) || VIDEO_LESSONS[0];

  return (
    <div className="max-w-6xl mx-auto w-full px-4 sm:px-6 py-10 space-y-8">
      <div className="bg-[#001f3f] text-white rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="space-y-2">
          <div className="text-xs font-bold text-[#f5b700]">Nirmaan Section 3 | Video Lessons &amp; Playbooks</div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold">Learning Section</h1>
          <p className="text-sm sm:text-base text-slate-200 max-w-2xl">
            Short lessons on discipline, manners, and daily routines, paired with 30 interactive Playbooks for subject revision.
          </p>
        </div>
        <Link href="/playbooks" className="bg-[#f5b700] text-[#001f3f] font-bold px-5 py-3 rounded-xl text-sm min-h-[44px] inline-flex items-center">
          Open 30 Playbooks
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 space-y-3">
          <h2 className="text-sm font-extrabold text-[#92400e]">Value &amp; Routine Lesson Topics (Sample)</h2>
          {VIDEO_LESSONS.map((v) => (
            <button
              key={v.id}
              type="button"
              onClick={() => setActiveId(v.id)}
              className={`w-full text-left p-4 rounded-xl border transition-colors ${
                activeId === v.id
                  ? "bg-[#001f3f] text-white border-[#001f3f]"
                  : "bg-white text-[#001f3f] border-[#e5dec9] hover:bg-[#faf7e8]"
              }`}
            >
              <div className={`text-xs font-bold ${activeId === v.id ? "text-[#f5b700]" : "text-[#92400e]"}`}>
                {v.topic} | {v.stage}
              </div>
              <div className="font-bold text-base mt-0.5">{v.title}</div>
            </button>
          ))}
        </div>

        <div className="lg:col-span-7 bg-white rounded-2xl border border-[#e5dec9] p-6 space-y-4">
          <div className="flex flex-wrap justify-between items-center gap-2">
            <span className="text-xs font-bold text-[#92400e]">{current.duration}</span>
            <button
              type="button"
              onClick={() => speakText(`${current.title}. ${current.points.join(". ")}`)}
              className="bg-[#001f3f] text-white text-xs font-bold px-4 py-2 rounded-lg min-h-[38px]"
            >
              Narrate Lesson
            </button>
          </div>
          <h3 className="font-display text-2xl font-bold text-[#001f3f]">{current.title}</h3>
          <div className="bg-[#fffff0] p-5 rounded-xl border border-[#e5dec9] space-y-2">
            <div className="text-xs font-bold text-[#001f3f]">Key Steps Covered:</div>
            <ul className="list-disc pl-5 space-y-1.5 text-sm text-slate-800">
              {current.points.map((pt) => (
                <li key={pt}>{pt}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <section className="space-y-4">
        <h2 className="font-display text-2xl font-bold text-[#001f3f]">Featured Subject Playbooks for Revision</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {PLAYBOOKS_CATALOG.slice(0, 6).map((book) => (
            <Link key={book.slug} href={`/playbooks/${book.slug}`} className="bg-white rounded-xl border border-[#e5dec9] p-4 hover:border-[#001f3f] space-y-1">
              <div className="text-xs font-bold text-[#92400e]">{book.subject} | {book.grades}</div>
              <div className="font-bold text-[#001f3f]">{book.title}</div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
