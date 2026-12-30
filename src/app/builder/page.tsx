"use client";

import React, { useState } from "react";
import Link from "next/link";
import { FEATURES } from "@/data/features";
import {
  BUILDER_TEMPLATES,
  BUILDER_TIERS,
  MASCOT_REACTIONS,
} from "@/data/builderTemplates";
import { useNirmaan, type CustomGameQuestion } from "@/lib/nirmaanStore";

export default function BuilderPage() {
  const { customGames, saveCustomGame, speakText } = useNirmaan();
  const [selectedTemplateId, setSelectedTemplateId] = useState("star-pop");
  const [gameTitle, setGameTitle] = useState("My Class Revision Quiz");
  const [subject, setSubject] = useState("Science");
  const [promptInput, setPromptInput] = useState("Which gas do plants release in sunlight?");
  const [answerInput, setAnswerInput] = useState("Oxygen");
  const [distractor1, setDistractor1] = useState("Nitrogen");
  const [distractor2, setDistractor2] = useState("Helium");
  const [hintInput, setHintInput] = useState("Humans and animals breathe it in.");
  const [billingMode, setBillingMode] = useState<"yearly" | "monthly">("yearly");
  const [premiumTab, setPremiumTab] = useState("word-factory");

  const [questions, setQuestions] = useState<CustomGameQuestion[]>([
    {
      id: "q-init-1",
      prompt: "Which force keeps planets orbiting the Sun?",
      answer: "Gravity",
      options: ["Gravity", "Magnetism", "Friction"],
      hint: "Newton described it with an apple.",
    },
  ]);

  const [activeReaction, setActiveReaction] = useState<(typeof MASCOT_REACTIONS)[number]>(
    MASCOT_REACTIONS[0]
  );
  const [shareUrl, setShareUrl] = useState("");

  const addQuestion = (e: React.FormEvent) => {
    e.preventDefault();
    if (!promptInput.trim() || !answerInput.trim()) return;
    const opts = Array.from(
      new Set([answerInput.trim(), distractor1.trim() || "Option B", distractor2.trim() || "Option C"])
    );
    setQuestions((prev) => [
      ...prev,
      {
        id: `cq-${Date.now()}`,
        prompt: promptInput.trim(),
        answer: answerInput.trim(),
        options: opts,
        hint: hintInput.trim() || "Read the question carefully.",
      },
    ]);
    setPromptInput("");
    setAnswerInput("");
    setDistractor1("");
    setDistractor2("");
    setHintInput("");
  };

  const buildAndShare = () => {
    if (!gameTitle.trim() || questions.length === 0) return;
    const saved = saveCustomGame({
      title: gameTitle.trim(),
      templateId: selectedTemplateId,
      subject: subject.trim() || "General",
      questions,
    });
    const payload = encodeURIComponent(
      JSON.stringify({
        title: saved.title,
        templateId: saved.templateId,
        questions: saved.questions,
      })
    );
    const origin = typeof window !== "undefined" ? window.location.origin : "";
    setShareUrl(`${origin}/builder/play?data=${payload}`);
  };

  const premiumSelected = BUILDER_TEMPLATES.find((t) => t.id === premiumTab) || BUILDER_TEMPLATES[0];

  return (
    <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 py-10 space-y-12">
      {/* Hero with 3D RoboPup Illustration */}
      <div className="bg-[#001f3f] text-white rounded-2xl p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-6 space-y-4">
          <h1 className="font-display text-3xl sm:text-4xl font-bold">
            Turn any lesson into a game in 2 minutes.
          </h1>
          <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
            Pick a template, type your lesson questions, and generate a single playable link for students or children with zero student login required.
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href="#create-game"
              className="bg-[#f5b700] hover:bg-amber-300 text-[#001f3f] font-bold px-5 py-3 rounded-xl text-sm min-h-[44px] inline-flex items-center"
            >
              Build a Game Free
            </a>
            <Link
              href="/demo/word-factory"
              className="bg-white/10 hover:bg-white/20 text-white font-semibold px-5 py-3 rounded-xl text-sm min-h-[44px] inline-flex items-center"
            >
              Play Word Factory Demo
            </Link>
          </div>
        </div>

        {/* RoboPup 3D Art + Interactive 6-Reaction Tester */}
        <div className="lg:col-span-6 bg-[#fffff0] text-[#001f3f] rounded-2xl overflow-hidden border-2 border-[#f5b700]">
          <img
            src="/images/dest-builder-robopup.jpg"
            alt="3D puppy robot standing next to a wooden cube conveyor belt and miniature toy rocket"
            width={1280}
            height={720}
            className="w-full h-44 object-cover border-b border-[#e5dec9]"
          />
          <div className="p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-extrabold">RoboPup guides every child (Which one is a cat?)</span>
              <button
                type="button"
                onClick={() => speakText(activeReaction.line)}
                className="text-xs font-bold bg-[#001f3f] text-white px-3 py-1.5 rounded-lg"
              >
                Hear Voice
              </button>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {MASCOT_REACTIONS.map((rx) => (
                <button
                  key={rx.id}
                  type="button"
                  onClick={() => {
                    setActiveReaction(rx);
                    speakText(rx.line);
                  }}
                  className={`px-2.5 py-1.5 rounded-lg text-xs font-bold min-h-[36px] ${
                    activeReaction.id === rx.id
                      ? "bg-[#001f3f] text-white"
                      : "bg-[#faf7e8] text-[#001f3f] border border-[#e5dec9]"
                  }`}
                >
                  {rx.label}
                </button>
              ))}
            </div>
            <div className="bg-white p-3 rounded-xl border border-[#e5dec9] text-sm">
              &quot;{activeReaction.line}&quot;
            </div>
          </div>
        </div>
      </div>

      {/* As easy as A, B, C (4-step workflow matching Lesson2Play) */}
      <section className="space-y-4">
        <h2 className="font-display text-2xl font-bold text-[#001f3f]">
          As easy as A, B, C: If you can type a question, you can make a game
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { num: 1, title: "Pick a game", desc: "Choose from 12 animated templates." },
            { num: 2, title: "Type your Q&A", desc: "Add prompts, answers, options & hints." },
            { num: 3, title: "Build in one click", desc: "Instant interactive board with RoboPup." },
            { num: 4, title: "Share one link", desc: "Students play immediately with no account." },
          ].map((st) => (
            <div key={st.num} className="bg-white rounded-2xl border border-[#e5dec9] p-5 space-y-1.5">
              <div className="w-8 h-8 rounded-full bg-[#001f3f] text-[#f5b700] font-extrabold text-sm flex items-center justify-center">
                {st.num}
              </div>
              <h3 className="font-bold text-base text-[#001f3f]">{st.title}</h3>
              <p className="text-xs text-slate-700">{st.desc}</p>
            </div>
          ))}
        </div>
        <p className="text-xs font-bold text-[#92400e]">
          No coding · No accounts to set up · No student logins
        </p>
      </section>

      {/* Premium Games Showcase Switcher */}
      <section className="bg-[#faf7e8] border border-[#e5dec9] rounded-2xl p-6 space-y-4">
        <div className="flex flex-wrap justify-between items-center gap-3">
          <div>
            <h2 className="font-display text-2xl font-bold text-[#001f3f]">Premium games: Watch words come to life</h2>
            <p className="text-sm text-slate-700">Switch between the 3 flagship custom-3D templates.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {["word-factory", "sorting-station", "shopping-trip"].map((pid) => {
              const item = BUILDER_TEMPLATES.find((t) => t.id === pid);
              if (!item) return null;
              return (
                <button
                  key={pid}
                  type="button"
                  onClick={() => setPremiumTab(pid)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-bold min-h-[38px] ${
                    premiumTab === pid ? "bg-[#001f3f] text-white" : "bg-white text-[#001f3f] border border-[#e5dec9]"
                  }`}
                >
                  {item.title}
                </button>
              );
            })}
          </div>
        </div>
        <div className="bg-white rounded-xl border border-[#e5dec9] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="text-xs font-bold text-[#92400e]">{premiumSelected.mechanic} · {premiumSelected.ages}</div>
            <div className="text-lg font-bold text-[#001f3f]">{premiumSelected.title}</div>
            <p className="text-sm text-slate-700">{premiumSelected.description}</p>
          </div>
          <Link
            href={`/demo/${premiumSelected.id}`}
            className="bg-[#f5b700] text-[#001f3f] font-bold px-5 py-3 rounded-xl text-sm min-h-[44px] inline-flex items-center shrink-0"
          >
            Play {premiumSelected.title} Demo
          </Link>
        </div>
      </section>

      {/* All 12 Game Templates */}
      <section className="space-y-5">
        <div className="border-b border-[#e5dec9] pb-3 flex flex-wrap justify-between items-baseline gap-2">
          <h2 className="font-display text-2xl font-bold text-[#001f3f]">
            All 12 Game Templates (3 Premium + 9 Standard)
          </h2>
          <span className="text-xs font-bold text-[#92400e]">Every template is playable live</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {BUILDER_TEMPLATES.map((tpl) => (
            <div
              key={tpl.id}
              className="bg-white rounded-2xl border border-[#e5dec9] p-5 flex flex-col justify-between gap-4"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-bold">
                  <span
                    className={`px-2.5 py-1 rounded-md ${
                      tpl.tier === "Premium"
                        ? "bg-[#f5b700] text-[#001f3f]"
                        : "bg-[#faf7e8] text-[#92400e] border border-[#e5dec9]"
                    }`}
                  >
                    {tpl.tier}
                  </span>
                  <span className="text-slate-600">{tpl.ages}</span>
                </div>
                <h3 className="text-lg font-bold text-[#001f3f]">{tpl.title}</h3>
                <div className="text-xs font-semibold text-[#92400e]">{tpl.mechanic}</div>
                <p className="text-sm text-slate-700">{tpl.description}</p>
              </div>
              <div className="flex gap-2">
                <Link
                  href={`/demo/${tpl.id}`}
                  className="flex-1 text-center bg-[#001f3f] text-white font-bold py-2.5 rounded-xl text-xs min-h-[40px] inline-flex items-center justify-center"
                >
                  Play Live Demo
                </Link>
                <a
                  href="#create-game"
                  onClick={() => setSelectedTemplateId(tpl.id)}
                  className="border border-[#001f3f] text-[#001f3f] font-bold px-3.5 py-2.5 rounded-xl text-xs min-h-[40px] inline-flex items-center"
                >
                  Use Template
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Live Custom Game Creator */}
      <section id="create-game" className="bg-white rounded-2xl border-2 border-[#001f3f] p-6 sm:p-8 space-y-6">
        <div>
          <h2 className="font-display text-2xl font-bold text-[#001f3f]">
            Create &amp; Share Your Own Lesson Game
          </h2>
          <p className="text-sm text-slate-700 mt-1">
            Add questions below and click Build to get an instant student-ready link.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label htmlFor="builder-title" className="block text-xs font-bold text-[#001f3f] mb-1">
              Game Title
            </label>
            <input
              id="builder-title"
              type="text"
              value={gameTitle}
              onChange={(e) => setGameTitle(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
            />
          </div>
          <div>
            <label htmlFor="builder-template" className="block text-xs font-bold text-[#001f3f] mb-1">
              Game Template
            </label>
            <select
              id="builder-template"
              value={selectedTemplateId}
              onChange={(e) => setSelectedTemplateId(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white"
            >
              {BUILDER_TEMPLATES.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.title} ({t.mechanic})
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="builder-subject" className="block text-xs font-bold text-[#001f3f] mb-1">
              Subject
            </label>
            <input
              id="builder-subject"
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
            />
          </div>
        </div>

        <form onSubmit={addQuestion} className="bg-[#faf7e8] p-5 rounded-xl border border-[#e5dec9] space-y-4">
          <h3 className="text-sm font-bold text-[#001f3f]">Add Question ({questions.length} added)</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <label htmlFor="q-prompt" className="block text-xs font-bold text-[#001f3f] mb-1">Question Prompt</label>
              <input
                id="q-prompt"
                type="text"
                required
                value={promptInput}
                onChange={(e) => setPromptInput(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm"
              />
            </div>
            <div>
              <label htmlFor="q-answer" className="block text-xs font-bold text-[#001f3f] mb-1">Correct Answer</label>
              <input
                id="q-answer"
                type="text"
                required
                value={answerInput}
                onChange={(e) => setAnswerInput(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm"
              />
            </div>
            <div>
              <label htmlFor="q-d1" className="block text-xs font-bold text-[#001f3f] mb-1">Wrong Option 1</label>
              <input
                id="q-d1"
                type="text"
                value={distractor1}
                onChange={(e) => setDistractor1(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm"
              />
            </div>
            <div>
              <label htmlFor="q-d2" className="block text-xs font-bold text-[#001f3f] mb-1">Wrong Option 2</label>
              <input
                id="q-d2"
                type="text"
                value={distractor2}
                onChange={(e) => setDistractor2(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm"
              />
            </div>
          </div>
          <div>
            <label htmlFor="q-hint" className="block text-xs font-bold text-[#001f3f] mb-1">Helpful Hint (after 2 wrong tries)</label>
            <input
              id="q-hint"
              type="text"
              value={hintInput}
              onChange={(e) => setHintInput(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm"
            />
          </div>
          <button
            type="submit"
            className="bg-[#001f3f] text-white font-bold px-5 py-2.5 rounded-xl text-sm min-h-[44px]"
          >
            + Add Question to Game
          </button>
        </form>

        <div className="space-y-2">
          {questions.map((q, i) => (
            <div key={q.id} className="flex flex-wrap justify-between items-center gap-2 bg-[#fffff0] px-4 py-2.5 rounded-xl border border-[#e5dec9] text-sm">
              <span>
                <strong>Q{i + 1}:</strong> {q.prompt} (Answer: <strong>{q.answer}</strong>)
              </span>
              <button
                type="button"
                onClick={() => setQuestions((prev) => prev.filter((item) => item.id !== q.id))}
                className="text-xs font-bold text-red-700 underline"
              >
                Remove
              </button>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap gap-3 items-center">
          <button
            type="button"
            onClick={buildAndShare}
            className="bg-[#f5b700] hover:bg-amber-300 text-[#001f3f] font-bold px-6 py-3.5 rounded-xl text-sm min-h-[44px]"
          >
            Build &amp; Generate Shareable Link
          </button>
          {shareUrl && (
            <Link
              href={shareUrl.replace(/^https?:\/\/[^/]+/, "")}
              className="bg-emerald-700 text-white font-bold px-5 py-3.5 rounded-xl text-sm min-h-[44px] inline-flex items-center"
            >
              Open Built Game Link
            </Link>
          )}
        </div>

        {shareUrl && (
          <div className="bg-emerald-50 border border-emerald-200 p-4 rounded-xl text-xs break-all text-emerald-950">
            <strong>Shareable Student URL (no login needed):</strong> {shareUrl}
          </div>
        )}

        {customGames.length > 0 && (
          <div className="border-t border-[#e5dec9] pt-4 space-y-2">
            <h3 className="text-sm font-bold text-[#001f3f]">Your Saved Custom Games ({customGames.length})</h3>
            <div className="flex flex-wrap gap-2">
              {customGames.map((cg) => (
                <Link
                  key={cg.id}
                  href={`/builder/play?data=${encodeURIComponent(
                    JSON.stringify({ title: cg.title, templateId: cg.templateId, questions: cg.questions })
                  )}`}
                  className="bg-[#faf7e8] border border-[#001f3f] px-3.5 py-2 rounded-lg text-xs font-bold text-[#001f3f]"
                >
                  Play: {cg.title} ({cg.questions.length} Qs)
                </Link>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Made for the people who teach little ones + Builder Plans with Yearly/Monthly Toggle */}
      {FEATURES.builderPlans && <section className="space-y-4">
        <div className="flex flex-wrap justify-between items-center gap-3">
          <h2 className="font-display text-2xl font-bold text-[#001f3f]">
            Builder Plans (Reference Schedule)
          </h2>
          <div className="flex bg-[#faf7e8] p-1 rounded-xl border border-[#e5dec9]">
            <button
              type="button"
              onClick={() => setBillingMode("yearly")}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold ${
                billingMode === "yearly" ? "bg-[#001f3f] text-white" : "text-[#001f3f]"
              }`}
            >
              Yearly (save up to 38%)
            </button>
            <button
              type="button"
              onClick={() => setBillingMode("monthly")}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold ${
                billingMode === "monthly" ? "bg-[#001f3f] text-white" : "text-[#001f3f]"
              }`}
            >
              Monthly
            </button>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {BUILDER_TIERS.map((tier) => {
            const displayPrice =
              billingMode === "monthly"
                ? tier.name === "Free"
                  ? "$0"
                  : tier.name === "Starter"
                  ? "$8/mo"
                  : tier.name === "Plus"
                  ? "$16/mo"
                  : "$39/mo"
                : tier.price;
            return (
              <div key={tier.name} className="bg-white rounded-2xl border border-[#e5dec9] p-5 space-y-2">
                <div className="text-xs font-bold text-[#92400e]">{tier.note}</div>
                <div className="text-lg font-bold text-[#001f3f]">{tier.name}</div>
                <div className="text-2xl font-extrabold text-[#001f3f]">{displayPrice}</div>
                <p className="text-xs text-slate-700">{tier.limits}</p>
              </div>
            );
          })}
        </div>
      </section>}
    </div>
  );
}
