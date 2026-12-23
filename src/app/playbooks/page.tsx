"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  CHAPTER_FLOW_STEPS,
  PLAYBOOK_SUBJECTS,
  PLAYBOOKS_CATALOG,
  type PlaybookSubject,
} from "@/data/playbooksCatalog";
import { useNirmaan } from "@/lib/nirmaanStore";
import { SubjectArtwork } from "@/components/VisualSceneArt";

const STEP_CAPTIONS: Record<string, string> = {
  hook: "1 · Hook: A puzzle to guess first, before the lesson",
  learn: "2 · Learn: Live figures that move with every step",
  examples: "3 · Worked Examples: Solved one step at a time",
  sandbox: "4 · Sandbox: Free play with no wrong answers",
  practice: "5 · Practice: Guided rounds, from easy to real-world",
  lab: "6 · Lab: Run it, record the data, graph it, conclude",
  test: "7 · Test: Checkpoint questions with instant review",
  review: "8 · Review: The whole chapter on one page",
};

export default function PlaybooksHubPage() {
  const { playbookSteps } = useNirmaan();
  const [subject, setSubject] = useState<"All" | PlaybookSubject>("All");
  const [query, setQuery] = useState("");
  const [previewStepIdx, setPreviewStepIdx] = useState(5); // default to Lab like screenshot
  const [expandedBooks, setExpandedBooks] = useState<string[]>(["math-1-number-ratios-and-percents"]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PLAYBOOKS_CATALOG.filter((b) => {
      const matchS = subject === "All" || b.subject === subject;
      const matchQ =
        !q ||
        b.title.toLowerCase().includes(q) ||
        b.summary.toLowerCase().includes(q) ||
        b.chapters.some((ch) => ch.toLowerCase().includes(q));
      return matchS && matchQ;
    });
  }, [subject, query]);

  const activePreviewStep = CHAPTER_FLOW_STEPS[previewStepIdx] || CHAPTER_FLOW_STEPS[0];

  const toggleExpand = (slug: string) => {
    setExpandedBooks((prev) =>
      prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug]
    );
  };

  return (
    <div
      className="min-h-screen"
      style={{
        backgroundColor: "#fffff0",
        backgroundImage:
          "linear-gradient(to right, rgba(0,31,63,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,31,63,0.045) 1px, transparent 1px)",
        backgroundSize: "28px 28px",
      }}
    >
      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 py-10 space-y-12">
      {/* Hero matching Lesson2Play Playbooks */}
      <div className="bg-[#001f3f] text-white rounded-2xl p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-7 space-y-4">
          <div className="text-xs font-bold text-[#f5b700]">RYCO x LESSON2PLAY IN NIRMAAN</div>
          <h1 className="font-display text-3xl sm:text-5xl font-bold">Playbooks</h1>
          <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
            30 Interactive Textbooks: Play The Lesson, Run The Lab, Pass The Test. Built for Grades 6 to 11 (Ages 11 to 16).
          </p>
          <div className="flex flex-wrap gap-2 text-xs font-bold">
            <span className="bg-white/10 px-3 py-1.5 rounded-lg">30 books</span>
            <span className="bg-white/10 px-3 py-1.5 rounded-lg">210 chapters</span>
            <span className="bg-white/10 px-3 py-1.5 rounded-lg">6 subjects</span>
            <span className="bg-white/10 px-3 py-1.5 rounded-lg">Ages 11 to 16</span>
          </div>
          <div className="flex flex-wrap gap-3 pt-1">
            <Link
              href="/playbooks/math-1-number-ratios-and-percents"
              className="bg-[#f5b700] hover:bg-amber-300 text-[#001f3f] font-bold px-5 py-3 rounded-xl text-sm min-h-[44px] inline-flex items-center"
            >
              Try Chapter 1 Free (Math 1)
            </Link>
            <a
              href="#browse-books"
              className="bg-white/10 hover:bg-white/20 text-white font-semibold px-5 py-3 rounded-xl text-sm min-h-[44px] inline-flex items-center"
            >
              Browse All 30 Books
            </a>
          </div>
        </div>
        <div className="lg:col-span-5">
          <img
            src="/images/dest-playbooks-library.jpg"
            alt="Open interactive Playbook textbook with 3D planetary orbits, geometric shapes, DNA helix, and balance scale"
            width={1280}
            height={720}
            className="w-full h-52 object-cover rounded-xl border-2 border-[#f5b700]"
          />
        </div>
      </div>

      {/* How a Playbook works: 8 Interactive Preview Tabs + 4 Feature Cards */}
      <section className="bg-white rounded-2xl border border-[#e5dec9] p-6 sm:p-8 space-y-6">
        <div className="space-y-1">
          <h2 className="font-display text-2xl font-bold text-[#001f3f]">How a Playbook works</h2>
          <p className="text-sm text-slate-700">Click any of the 8 chapter parts below to inspect how each lesson progresses.</p>
        </div>

        {/* Live Visual Preview Box for Selected Step */}
        <div className="bg-[#fffff0] border-2 border-[#001f3f] rounded-2xl p-6 space-y-3">
          <div className="text-sm font-extrabold text-[#92400e]">
            {STEP_CAPTIONS[activePreviewStep.id]}
          </div>
          <p className="text-sm text-[#001f3f]">
            {activePreviewStep.desc}. Open any book below to step through all 8 tabs interactively.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5" role="tablist" aria-label="8 Playbook chapter parts">
          {CHAPTER_FLOW_STEPS.map((st, idx) => {
            const active = previewStepIdx === idx;
            return (
              <button
                key={st.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setPreviewStepIdx(idx)}
                className={`p-3 rounded-xl border text-left text-xs font-bold min-h-[44px] flex items-center gap-2 transition-colors ${
                  active
                    ? "bg-[#001f3f] text-white border-[#001f3f]"
                    : "bg-[#faf7e8] text-[#001f3f] border-[#e5dec9] hover:bg-amber-100"
                }`}
              >
                <span className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${active ? "bg-[#f5b700] text-[#001f3f]" : "bg-[#001f3f] text-white"}`}>
                  {st.step}
                </span>
                <span>{st.title}</span>
              </button>
            );
          })}
        </div>

        {/* Bottom 4 Feature Cards matching Playbooks screenshot */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
          {[
            { title: "Narrated", desc: "Every line read aloud, with sound effects. Switch off anytime." },
            { title: "Answer key", desc: "For parents and teachers. Off by default." },
            { title: "Saved progress", desc: "Pick up where you left off in local progress." },
            { title: "Book exams", desc: "A final exam at the end of every book." },
          ].map((fc) => (
            <div key={fc.title} className="bg-[#fffff0] rounded-xl border border-[#e5dec9] p-4 space-y-1">
              <div className="font-bold text-sm text-[#001f3f]">{fc.title}</div>
              <p className="text-xs text-slate-700">{fc.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Filters & Search */}
      <div id="browse-books" className="bg-white rounded-2xl border border-[#e5dec9] p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Playbook subjects">
          {PLAYBOOK_SUBJECTS.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setSubject(s)}
              className={`px-3.5 py-2 rounded-lg text-xs font-bold min-h-[40px] ${
                subject === s
                  ? "bg-[#001f3f] text-white"
                  : "bg-[#faf7e8] text-[#001f3f] border border-[#e5dec9] hover:bg-amber-100"
              }`}
            >
              {s === "All"
                ? `All books (${PLAYBOOKS_CATALOG.length})`
                : `${s} · ${PLAYBOOKS_CATALOG.filter((b) => b.subject === s).length}`}
            </button>
          ))}
        </div>
        <div className="w-full md:w-72">
          <label htmlFor="playbook-search" className="sr-only">
            Search Playbooks and chapters
          </label>
          <input
            id="playbook-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search books and chapters..."
            className="w-full px-4 py-2.5 rounded-xl border border-slate-300 bg-white text-sm text-[#001f3f]"
          />
        </div>
      </div>

      {/* 30 Books Grid with Expandable Chapters List */}
      {filtered.length === 0 ? (
        <div className="bg-white rounded-2xl border border-[#e5dec9] p-10 text-center space-y-3">
          <h2 className="text-lg font-bold text-[#001f3f]">No matching Playbooks found</h2>
          <button
            type="button"
            onClick={() => {
              setSubject("All");
              setQuery("");
            }}
            className="bg-[#001f3f] text-white font-bold px-5 py-2.5 rounded-xl text-sm min-h-[44px]"
          >
            Show All 30 Playbooks
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((book) => {
            const completedStepsCount = Object.keys(playbookSteps)
              .filter((k) => k.startsWith(book.slug + ":"))
              .reduce((sum, k) => sum + (playbookSteps[k]?.length || 0), 0);
            const isExpanded = expandedBooks.includes(book.slug);

            return (
              <div
                key={book.slug}
                className="bg-white rounded-2xl border border-[#e5dec9] p-5 flex flex-col justify-between gap-4 hover:border-[#001f3f] transition-colors"
              >
                <div className="space-y-3">
                  <SubjectArtwork subject={book.subject} label={`${book.title} cover art`} />
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span className="text-[#92400e] bg-[#faf7e8] px-2.5 py-1 rounded-md border border-[#e5dec9]">
                      {book.subject} · Book {book.bookNumber}
                    </span>
                    <span className="text-slate-600">{book.grades} · 7 chapters + Exam</span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#001f3f]">{book.title}</h3>
                  <p className="text-sm text-slate-700 leading-relaxed">{book.summary}</p>

                  {isExpanded && (
                    <ol className="bg-[#fffff0] border border-[#e5dec9] rounded-xl p-3 space-y-1 text-xs text-[#001f3f] list-decimal pl-7">
                      {book.chapters.map((ch) => (
                        <li key={ch}>{ch}</li>
                      ))}
                    </ol>
                  )}
                </div>

                <div className="space-y-2">
                  {completedStepsCount > 0 && (
                    <div className="text-xs font-bold text-emerald-800">
                      Progress saved: {completedStepsCount} chapter steps completed
                    </div>
                  )}
                  <div className="flex gap-2">
                    <Link
                      href={`/playbooks/${book.slug}`}
                      className="flex-1 text-center bg-[#001f3f] hover:bg-[#0a2a4d] text-white font-bold py-2.5 px-4 rounded-xl text-xs min-h-[42px] inline-flex items-center justify-center"
                    >
                      Try Chapter 1
                    </Link>
                    <button
                      type="button"
                      onClick={() => toggleExpand(book.slug)}
                      className="border border-[#e5dec9] hover:bg-[#faf7e8] text-[#001f3f] font-bold px-3.5 py-2.5 rounded-xl text-xs min-h-[42px]"
                    >
                      {isExpanded ? "Hide chapters" : "Chapters"}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Three Passes */}
      <section className="bg-[#faf7e8] border-2 border-[#001f3f] rounded-3xl p-6 sm:p-8 space-y-6">
        <div className="space-y-1 text-center max-w-2xl mx-auto">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#001f3f]">
            Three passes. All 30 Playbooks in every one.
          </h2>
          <p className="text-sm text-slate-700">
            Chapter 1 of every book is playable free right now across Math, Physics, Chemistry, Biology, Finance, and Economics.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {[
            { name: "For students & self-learners", price: "$9.99 starter ($29.99/yr)", detail: "Full 30-book, 210-chapter access for 1 learner across all devices + offline review sheets.", badge: "INDIVIDUAL" },
            { name: "For families & homeschoolers", price: "$99/yr", detail: "Up to 5 children connected under one parent account + shared Planner progress sync.", badge: "FAMILY PASS" },
            { name: "For teachers & tutors", price: "$199/yr", detail: "Up to 150 students via instant class links (zero student sign-up) + eLearning Gamification Mastery eBook.", badge: "CLASSROOM PASS" },
          ].map((tier) => (
            <div key={tier.name} className="bg-white rounded-2xl border-2 border-[#001f3f] p-6 space-y-3 flex flex-col justify-between shadow-sm">
              <div className="space-y-2">
                <div className="text-[11px] font-extrabold text-[#92400e]">{tier.badge}</div>
                <div className="text-base font-bold text-[#001f3f]">{tier.name}</div>
                <div className="text-2xl font-extrabold text-[#92400e]">{tier.price}</div>
                <p className="text-xs text-slate-700 leading-relaxed">{tier.detail}</p>
              </div>
              <Link
                href="/playbooks/math-1-number-ratios-and-percents"
                className="bg-[#001f3f] hover:bg-[#0a2a4d] text-white font-bold py-2.5 px-4 rounded-xl text-xs text-center min-h-[40px] inline-flex items-center justify-center"
              >
                Try Chapter 1 Free -&gt;
              </Link>
            </div>
          ))}
        </div>
      </section>
      </div>
    </div>
  );
}
