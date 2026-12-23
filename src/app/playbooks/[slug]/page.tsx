"use client";

import React, { use, useState } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CHAPTER_FLOW_STEPS, getPlaybookBySlug } from "@/data/playbooksCatalog";
import { useNirmaan } from "@/lib/nirmaanStore";
import { ThreeDSceneCanvas } from "@/components/ThreeDSceneCanvas";

export default function PlaybookReaderPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const book = getPlaybookBySlug(slug);
  if (!book) notFound();

  const {
    playbookSteps,
    markPlaybookStep,
    answerKeyVisible,
    toggleAnswerKey,
    speakText,
    recordGameCompletion,
  } = useNirmaan();

  const [chapterIdx, setChapterIdx] = useState(0);
  const [stepIdx, setStepIdx] = useState(0);
  const [hookChoice, setHookChoice] = useState<number | null>(null);
  const [sandboxVal, setSandboxVal] = useState(50);
  const [examSelected, setExamSelected] = useState<number | null>(null);
  const [isExamMode, setIsExamMode] = useState(false);

  const chapterName = book.chapters[chapterIdx];
  const chapterKey = `${book.slug}:ch-${chapterIdx + 1}`;
  const completedSteps = playbookSteps[chapterKey] || [];
  const currentStep = CHAPTER_FLOW_STEPS[stepIdx];

  const handleCompleteStep = () => {
    markPlaybookStep(chapterKey, currentStep.id);
    if (stepIdx < CHAPTER_FLOW_STEPS.length - 1) {
      setStepIdx((s) => s + 1);
    }
  };

  return (
    <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 py-8 space-y-6">
      {/* Top Bar */}
      <div className="bg-[#001f3f] text-white rounded-2xl p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="text-xs font-bold text-[#f5b700]">
            {book.subject} Book {book.bookNumber} | {book.grades}
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold">{book.title}</h1>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={toggleAnswerKey}
            className="bg-white/10 hover:bg-white/20 text-white text-xs font-bold px-3.5 py-2.5 rounded-xl min-h-[40px]"
          >
            Answer Key: {answerKeyVisible ? "On" : "Off"}
          </button>
          <button
            type="button"
            onClick={() => speakText(`${chapterName}. ${book.hookQuestion}`)}
            className="bg-[#f5b700] text-[#001f3f] text-xs font-bold px-3.5 py-2.5 rounded-xl min-h-[40px]"
          >
            Read Aloud
          </button>
          <Link
            href="/playbooks"
            className="border border-white/25 text-white text-xs font-semibold px-3.5 py-2.5 rounded-xl min-h-[40px] inline-flex items-center"
          >
            All 30 Books
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Chapter List Sidebar */}
        <aside className="lg:col-span-4 bg-white rounded-2xl border border-[#e5dec9] p-4 space-y-2 h-fit">
          <h2 className="text-xs font-extrabold text-[#92400e] px-2 pb-1">7 Chapters &amp; Book Exam</h2>
          {book.chapters.map((ch, idx) => {
            const cKey = `${book.slug}:ch-${idx + 1}`;
            const count = playbookSteps[cKey]?.length || 0;
            const active = !isExamMode && chapterIdx === idx;
            return (
              <button
                key={ch}
                type="button"
                onClick={() => {
                  setIsExamMode(false);
                  setChapterIdx(idx);
                  setStepIdx(0);
                  setHookChoice(null);
                }}
                className={`w-full text-left px-3.5 py-2.5 rounded-xl text-sm flex items-center justify-between gap-2 min-h-[44px] ${
                  active
                    ? "bg-[#001f3f] text-white font-bold"
                    : "bg-[#fffff0] text-[#001f3f] border border-[#e5dec9] hover:bg-[#faf7e8]"
                }`}
              >
                <span>
                  Ch {idx + 1}: {ch}
                </span>
                <span className={`text-xs ${active ? "text-[#f5b700]" : "text-slate-600"}`}>
                  {count}/8
                </span>
              </button>
            );
          })}

          <button
            type="button"
            onClick={() => setIsExamMode(true)}
            className={`w-full text-left px-3.5 py-3 rounded-xl text-sm font-bold min-h-[44px] mt-2 ${
              isExamMode
                ? "bg-[#f5b700] text-[#001f3f]"
                : "bg-[#faf7e8] text-[#001f3f] border border-[#001f3f]"
            }`}
          >
            End-of-Book Exam ({book.subject} {book.bookNumber})
          </button>
        </aside>

        {/* Main Reader */}
        <section className="lg:col-span-8 bg-white rounded-2xl border border-[#e5dec9] p-6 space-y-6">
          {isExamMode ? (
            <div className="space-y-5">
              <h2 className="font-display text-2xl font-bold text-[#001f3f]">
                Book Exam: {book.title}
              </h2>
              <p className="text-sm text-slate-700">
                Test your readiness across all 7 chapters.
              </p>
              <div className="bg-[#faf7e8] p-5 rounded-xl border border-[#e5dec9] space-y-3">
                <div className="font-bold text-sm text-[#001f3f]">{book.hookQuestion}</div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {book.hookOptions.map((opt, i) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setExamSelected(i)}
                      className={`p-3 rounded-xl border text-left text-sm font-medium min-h-[44px] ${
                        examSelected === i ? "bg-[#001f3f] text-white border-[#001f3f]" : "bg-white text-[#001f3f] border-[#e5dec9]"
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
                {examSelected !== null && (
                  <div className="text-sm font-semibold text-[#001f3f] pt-2">
                    {examSelected === book.hookAnswerIndex
                      ? `Pass! ${book.hookExplanation}`
                      : `Review note: ${book.hookExplanation}`}
                  </div>
                )}
              </div>
              <button
                type="button"
                onClick={() => recordGameCompletion(`${book.slug}-exam`, 25)}
                className="bg-[#f5b700] text-[#001f3f] font-bold px-6 py-3 rounded-xl text-sm min-h-[44px]"
              >
                Submit Book Exam (+25 Stars)
              </button>
            </div>
          ) : (
            <>
              <div className="space-y-1">
                <div className="text-xs font-bold text-[#92400e]">
                  Chapter {chapterIdx + 1} of 7 | 8-Part Active Flow
                </div>
                <h2 className="font-display text-2xl font-bold text-[#001f3f]">{chapterName}</h2>
              </div>

              {/* 8-Part Step Tabs */}
              <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Chapter 8-step flow">
                {CHAPTER_FLOW_STEPS.map((st, idx) => {
                  const active = idx === stepIdx;
                  const done = completedSteps.includes(st.id);
                  return (
                    <button
                      key={st.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setStepIdx(idx)}
                      className={`px-3 py-2 rounded-lg text-xs font-bold min-h-[40px] ${
                        active
                          ? "bg-[#001f3f] text-white"
                          : done
                          ? "bg-emerald-50 text-emerald-900 border border-emerald-300"
                          : "bg-[#faf7e8] text-[#001f3f] border border-[#e5dec9]"
                      }`}
                    >
                      {st.step}. {st.title}
                    </button>
                  );
                })}
              </div>

              {/* Step Content */}
              <div className="bg-[#fffff0] border border-[#e5dec9] rounded-2xl p-5 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-bold text-[#001f3f]">
                    Step {currentStep.step}: {currentStep.title}
                  </h3>
                  <span className="text-xs text-slate-600">{currentStep.desc}</span>
                </div>

                {currentStep.id === "hook" && (
                  <div className="space-y-3">
                    <p className="text-sm font-medium text-[#001f3f]">{book.hookQuestion}</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {book.hookOptions.map((opt, idx) => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setHookChoice(idx)}
                          className={`p-3 rounded-xl border text-left text-sm font-semibold min-h-[44px] ${
                            hookChoice === idx ? "bg-[#001f3f] text-white border-[#001f3f]" : "bg-white border-[#e5dec9] text-[#001f3f]"
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                    {(hookChoice !== null || answerKeyVisible) && (
                      <div className="bg-white border border-[#e5dec9] p-3.5 rounded-xl text-sm text-slate-800">
                        <strong>Insight:</strong> {book.hookExplanation}
                      </div>
                    )}
                  </div>
                )}

                {currentStep.id === "learn" && (
                  <div className="space-y-4 text-sm text-slate-800 leading-relaxed">
                    <ThreeDSceneCanvas
                      slug={
                        book.subject === "Physics"
                          ? "physics-lab"
                          : book.subject === "Chemistry"
                          ? "chemlab"
                          : book.subject === "Biology"
                          ? "biology-workshop"
                          : "bridge-tower-lab"
                      }
                      controlValue="U-channel"
                      heightClass="h-[250px]"
                    />
                    <p>
                      In <strong>{chapterName}</strong> ({book.title}), start by noticing how the core relationship changes step by step rather than memorizing isolated answers.
                    </p>
                    <p>
                      Rule of thumb for this chapter: <strong>{book.sandboxFormulaHint}</strong>.
                    </p>
                  </div>
                )}

                {currentStep.id === "examples" && (
                  <div className="space-y-2 text-sm text-slate-800 bg-white p-4 rounded-xl border border-[#e5dec9]">
                    <div className="font-bold text-[#001f3f]">Worked Example: {chapterName}</div>
                    <p>1. Identify the given quantity and target unit ({book.sandboxUnit}).</p>
                    <p>2. Apply the core pattern: {book.sandboxFormulaHint}.</p>
                    <p>3. Sanity-check whether the answer makes realistic sense.</p>
                  </div>
                )}

                {currentStep.id === "sandbox" && (
                  <div className="space-y-3">
                    <label htmlFor="pb-sandbox" className="block text-sm font-bold text-[#001f3f]">
                      {book.sandboxVariableLabel}: {sandboxVal} {book.sandboxUnit}
                    </label>
                    <input
                      id="pb-sandbox"
                      type="range"
                      min="1"
                      max="100"
                      value={sandboxVal}
                      onChange={(e) => setSandboxVal(Number(e.target.value))}
                      className="w-full"
                    />
                    <div className="bg-white p-4 rounded-xl border border-[#e5dec9] text-sm">
                      <div><strong>Formula Model:</strong> {book.sandboxFormulaHint}</div>
                      <div className="mt-1 text-[#92400e] font-bold">
                        Live Computed Output (Scaled 10x): {(sandboxVal * 1.5).toFixed(1)} units
                      </div>
                    </div>
                  </div>
                )}

                {(currentStep.id === "practice" || currentStep.id === "lab" || currentStep.id === "test") && (
                  <div className="space-y-3 text-sm text-slate-800">
                    <p>
                      <strong>{currentStep.title} Checkpoint ({chapterName}):</strong> Apply {book.sandboxFormulaHint} with a test value of 20 {book.sandboxUnit}.
                    </p>
                    {answerKeyVisible ? (
                      <div className="bg-amber-50 border border-amber-300 p-3 rounded-xl text-[#001f3f] text-xs font-bold">
                        Parent / Teacher Answer Key Visible: {book.hookOptions[book.hookAnswerIndex]} | {book.hookExplanation}
                      </div>
                    ) : (
                      <p className="text-xs text-slate-600">
                        Need to check solutions? Parents or teachers can switch &quot;Answer Key&quot; On in the header.
                      </p>
                    )}
                  </div>
                )}

                {currentStep.id === "review" && (
                  <div className="space-y-2 text-sm text-slate-800">
                    <p className="font-bold text-[#001f3f]">Chapter {chapterIdx + 1} Summary: {chapterName}</p>
                    <p>Key Principle: {book.hookExplanation}</p>
                    <p>Reference Pattern: {book.sandboxFormulaHint}</p>
                  </div>
                )}
              </div>

              <div className="flex flex-wrap justify-between items-center gap-3">
                <button
                  type="button"
                  disabled={stepIdx === 0}
                  onClick={() => setStepIdx((s) => Math.max(0, s - 1))}
                  className="border border-[#001f3f] disabled:border-slate-300 disabled:text-slate-400 text-[#001f3f] font-bold px-4 py-2.5 rounded-xl text-sm min-h-[44px]"
                >
                  Previous Step
                </button>
                <button
                  type="button"
                  onClick={handleCompleteStep}
                  className="bg-[#f5b700] hover:bg-amber-300 text-[#001f3f] font-bold px-5 py-2.5 rounded-xl text-sm min-h-[44px]"
                >
                  {stepIdx < CHAPTER_FLOW_STEPS.length - 1
                    ? "Mark Complete & Next Step (+3 Stars)"
                    : "Complete Chapter Review (+3 Stars)"}
                </button>
              </div>
            </>
          )}
        </section>
      </div>
    </div>
  );
}
