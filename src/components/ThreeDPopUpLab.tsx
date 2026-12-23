"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import type { GameCatalogItem } from "@/data/gamesCatalog";
import { getPopUpPack } from "@/data/popUpLessons";
import { useNirmaan } from "@/lib/nirmaanStore";
import { ThreeDSceneCanvas } from "./ThreeDSceneCanvas";
import { PhysicsOpticsWavesHeatEngine } from "./engines/PhysicsOpticsWavesHeatEngine";
import { CircuitMagnetEngine } from "./engines/CircuitMagnetEngine";
import { StructureRobotEngine } from "./engines/StructureRobotEngine";
import { BioChemEcoEngine } from "./engines/BioChemEcoEngine";
import { AdventureSkillsEngine } from "./engines/AdventureSkillsEngine";
import { playClickPop, playRetryTone, playSuccessChime } from "@/lib/sfx";

export function ThreeDPopUpLab({ game }: { game: GameCatalogItem }) {
  const { speakText, recordGameCompletion } = useNirmaan();
  const pack = getPopUpPack(game.slug, game.title);

  // Labs & Workshops open directly in the Pop-Up 3D Textbook ("Learn") view just like the reference screenshot,
  // with a 1-click toggle to "Lab" mode. Sandboxes & Learning Games start in Play/Lab mode with 1-click toggle to "Learn".
  const defaultMode: "learn" | "lab" = game.category === "Labs & Workshops" ? "learn" : "lab";
  const [mode, setMode] = useState<"learn" | "lab">(defaultMode);
  const [pageIdx, setPageIdx] = useState(0);
  const [controlVal, setControlVal] = useState(pack.pages[0]?.controlOptions?.[0] || "Flat");
  const [coinsCount, setCoinsCount] = useState(0);
  const [replayTrigger, setReplayTrigger] = useState(0);
  const [viewPreset, setViewPreset] = useState<"default" | "above">("default");
  const [openGlossary, setOpenGlossary] = useState<string | null>(null);
  const [showQuickCheck, setShowQuickCheck] = useState(false);
  const [qcSelected, setQcSelected] = useState<number | null>(null);
  const [completedPages, setCompletedPages] = useState<number[]>([]);

  const page = pack.pages[pageIdx] || pack.pages[0];

  useEffect(() => {
    setControlVal(page.controlOptions?.[0] || "Flat");
    setOpenGlossary(null);
    setShowQuickCheck(false);
    setQcSelected(null);
  }, [pageIdx, page]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (mode !== "learn") return;
      if (e.key === "ArrowRight" && pageIdx < pack.pages.length - 1) {
        setPageIdx((i) => i + 1);
      } else if (e.key === "ArrowLeft" && pageIdx > 0) {
        setPageIdx((i) => i - 1);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mode, pageIdx, pack.pages.length]);

  const highlightText = (text: string, keywords: string[]) => {
    if (!keywords || keywords.length === 0) return text;
    const escaped = keywords.map((k) => k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
    const regex = new RegExp(`(${escaped.join("|")})`, "gi");
    const parts = text.split(regex);
    return parts.map((part, idx) =>
      keywords.some((k) => k.toLowerCase() === part.toLowerCase()) ? (
        <mark key={idx} className="bg-amber-200 text-[#001f3f] px-1 rounded font-semibold">
          {part}
        </mark>
      ) : (
        <React.Fragment key={idx}>{part}</React.Fragment>
      )
    );
  };

  return (
    <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 py-6 space-y-5">
      {/* Top Bar matching Structure Lab / Physics Lab UI */}
      <div className="bg-[#001f3f] text-white rounded-2xl px-4 sm:px-5 py-3 flex flex-wrap items-center justify-between gap-3 border border-[#0f345e]">
        <div className="flex items-center gap-3">
          <Link
            href="/games"
            className="bg-white/10 hover:bg-white/20 text-white px-3 py-1.5 rounded-lg text-xs font-bold min-h-[36px] inline-flex items-center"
          >
            &lt; Games
          </Link>
          <span className="bg-[#f5b700] text-[#001f3f] font-extrabold text-xs px-3 py-1.5 rounded-lg">
            {game.title}
          </span>
          <div className="hidden sm:block leading-tight">
            <div className="text-[11px] font-bold text-slate-300">
              {mode === "learn" ? "LEARN · POP-UP TEXTBOOK" : `LAB · ${game.category.toUpperCase()}`}
            </div>
            <div className="text-sm font-bold text-white">{pack.bookTitle}</div>
          </div>
        </div>

        {/* Center Page Dots (Star + 1..N + Lab Toggle) */}
        <div className="flex items-center gap-1.5" role="navigation" aria-label="Pop-up textbook pages">
          <span
            className="w-8 h-8 rounded-full bg-emerald-700 text-white text-xs font-bold flex items-center justify-center"
            title="Earned stars"
          >
            {completedPages.length}
          </span>
          {pack.pages.map((p, idx) => {
            const active = mode === "learn" && pageIdx === idx;
            const done = completedPages.includes(idx);
            return (
              <button
                key={p.pageLabel}
                type="button"
                onClick={() => {
                  setMode("learn");
                  setPageIdx(idx);
                }}
                aria-label={`Open ${p.pageLabel}`}
                className={`w-8 h-8 rounded-full text-xs font-bold transition-colors ${
                  active
                    ? "bg-white text-[#001f3f]"
                    : done
                    ? "bg-emerald-600 text-white"
                    : "bg-white/15 text-slate-200 hover:bg-white/25"
                }`}
              >
                {idx + 1}
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => setMode("lab")}
            aria-label="Open Lab bench"
            className={`px-3 h-8 rounded-full text-xs font-bold ${
              mode === "lab" ? "bg-[#f5b700] text-[#001f3f]" : "bg-white/15 text-white hover:bg-white/25"
            }`}
          >
            Lab
          </button>
        </div>

        {/* Right Controls */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setMode((m) => (m === "learn" ? "lab" : "learn"))}
            className="bg-emerald-700 hover:bg-emerald-600 text-white font-bold px-3.5 py-2 rounded-xl text-xs min-h-[38px]"
          >
            {mode === "learn" ? "Switch to Lab" : "Pop-Up Textbook"}
          </button>
          <button
            type="button"
            onClick={() =>
              speakText(`${page.title}. ${page.paragraphs.join(" ")}`)
            }
            aria-label="Read current page aloud"
            className="bg-white/10 hover:bg-white/20 text-white font-bold px-3 py-2 rounded-xl text-xs min-h-[38px]"
          >
            Audio
          </button>
        </div>
      </div>

      {/* LEARN (3D POP-UP TEXTBOOK) SPLIT LAYOUT */}
      {mode === "learn" ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* Left 3D Scene Stage */}
          <div className="lg:col-span-8 space-y-3">
            <div className="relative">
              <ThreeDSceneCanvas
                slug={game.slug}
                controlValue={controlVal}
                coinsCount={coinsCount}
                replayTrigger={replayTrigger}
                viewPreset={viewPreset}
                bookTitle={pack.bookTitle}
                pageLabel={page.pageLabel}
                pageTitle={page.title}
                paragraphs={page.paragraphs}
                keyRule={page.keyRule}
                figureCaption={`Figure ${pageIdx + 1}: ${page.title} (${controlVal})`}
              />

              {/* Top-right 3D Camera Helpers (matching Robot Sandbox / Lab controls) */}
              <div className="absolute top-3 right-3 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setViewPreset((v) => (v === "default" ? "above" : "default"))}
                  className="bg-white/90 hover:bg-white text-[#001f3f] text-xs font-bold px-3 py-1.5 rounded-lg shadow"
                >
                  {viewPreset === "above" ? "Normal view" : "Look from above"}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setViewPreset("default");
                    setReplayTrigger((r) => r + 1);
                  }}
                  className="bg-white/90 hover:bg-white text-[#001f3f] text-xs font-bold px-3 py-1.5 rounded-lg shadow"
                >
                  Reset view
                </button>
              </div>

              {game.slug === "bridge-tower-lab" && (
                <div className="absolute top-3 left-3 bg-[#fffff0] border border-[#001f3f] text-[#001f3f] px-3 py-1.5 rounded-lg text-xs font-extrabold flex items-center gap-2 shadow">
                  <span>Coins: {coinsCount}</span>
                  <button
                    type="button"
                    onClick={() => {
                      playClickPop(true);
                      setCoinsCount((c) => Math.min(12, c + 2));
                    }}
                    className="bg-[#f5b700] px-2 py-0.5 rounded font-bold"
                  >
                    +2
                  </button>
                  <button
                    type="button"
                    onClick={() => setCoinsCount(0)}
                    className="underline text-[11px]"
                  >
                    Clear
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Right Side Guided Page Card (Matches user's screenshot!) */}
          <aside className="lg:col-span-4 bg-white rounded-2xl border-2 border-[#001f3f] p-5 flex flex-col justify-between gap-4 shadow-sm">
            <div className="space-y-4">
              <div>
                <div className="text-xs font-extrabold text-[#92400e]">{page.pageLabel}</div>
                <h1 className="font-display text-2xl font-bold text-[#001f3f] mt-0.5">
                  {page.title}
                </h1>
              </div>

              <div className="space-y-2.5 text-sm text-slate-800 leading-relaxed">
                {page.paragraphs.map((para, i) => (
                  <p key={i}>{highlightText(para, page.highlightKeywords)}</p>
                ))}
              </div>

              {/* Key Rule Box */}
              <div className="border-2 border-[#001f3f] rounded-xl px-4 py-3 text-center text-sm font-bold text-[#001f3f] bg-[#fffff0]">
                {page.keyRule}
              </div>

              {/* Interactive Glossary Concept Chips */}
              <div className="space-y-2">
                <div className="flex flex-wrap gap-2">
                  {page.glossary.map((g) => {
                    const isOpen = openGlossary === g.term;
                    return (
                      <button
                        key={g.term}
                        type="button"
                        onClick={() => setOpenGlossary(isOpen ? null : g.term)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold border min-h-[34px] ${
                          isOpen
                            ? "bg-[#001f3f] text-white border-[#001f3f]"
                            : "bg-[#faf7e8] text-[#92400e] border-[#f5b700]"
                        }`}
                      >
                        {g.term}
                      </button>
                    );
                  })}
                </div>
                {openGlossary && (
                  <div className="bg-[#faf7e8] border border-[#e5dec9] rounded-xl p-3 text-xs text-[#001f3f]">
                    <strong>{openGlossary}:</strong>{" "}
                    {page.glossary.find((g) => g.term === openGlossary)?.definition}
                  </div>
                )}
              </div>

              {/* Interactive Control Selector (e.g., SHAPE: Flat | U-channel | Tube) */}
              {page.controlOptions && (
                <div className="space-y-1.5 pt-1">
                  <div className="text-xs font-extrabold text-slate-600">{page.controlLabel}</div>
                  <div className="grid grid-cols-3 gap-1.5 bg-[#faf7e8] p-1 rounded-xl border border-[#e5dec9]">
                    {page.controlOptions.map((opt) => {
                      const active = controlVal === opt;
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => {
                            playClickPop(true);
                            setControlVal(opt);
                          }}
                          className={`py-2 px-2 rounded-lg text-xs font-bold min-h-[38px] transition-colors ${
                            active
                              ? "bg-white text-[#001f3f] shadow border border-[#001f3f]"
                              : "text-slate-700 hover:bg-white/60"
                          }`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Inline Quick Check Quiz */}
              {showQuickCheck && (
                <div className="bg-[#faf7e8] border-2 border-[#f5b700] rounded-xl p-4 space-y-2.5">
                  <div className="text-xs font-extrabold text-[#92400e]">Quick Check</div>
                  <p className="text-xs font-bold text-[#001f3f]">{page.quickCheck.question}</p>
                  <div className="space-y-1.5">
                    {page.quickCheck.options.map((opt, idx) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => {
                          setQcSelected(idx);
                          if (idx === page.quickCheck.answerIndex) {
                            playSuccessChime(true);
                            setCompletedPages((prev) =>
                              prev.includes(pageIdx) ? prev : [...prev, pageIdx]
                            );
                            recordGameCompletion(`${game.slug}-p${pageIdx + 1}`, 5);
                          } else {
                            playRetryTone(true);
                          }
                        }}
                        className={`w-full text-left px-3 py-2 rounded-lg text-xs font-semibold border ${
                          qcSelected === idx
                            ? idx === page.quickCheck.answerIndex
                              ? "bg-emerald-700 text-white border-emerald-700"
                              : "bg-red-50 text-red-900 border-red-300"
                            : "bg-white text-[#001f3f] border-[#e5dec9]"
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                  {qcSelected !== null && (
                    <p className="text-xs font-semibold text-[#001f3f]">
                      {qcSelected === page.quickCheck.answerIndex
                        ? `${page.quickCheck.feedback} (+5 stars)`
                        : "Try another choice and test the 3D model on the left."}
                    </p>
                  )}
                </div>
              )}
            </div>

            {/* Bottom Card Footer: Back, Replay, Quick check */}
            <div className="border-t border-[#e5dec9] pt-3 flex items-center gap-2">
              <button
                type="button"
                disabled={pageIdx === 0}
                onClick={() => setPageIdx((i) => Math.max(0, i - 1))}
                aria-label="Previous page"
                className="px-3.5 py-2.5 rounded-xl border border-[#e5dec9] disabled:opacity-40 text-xs font-bold text-[#001f3f] min-h-[42px]"
              >
                &lt;-
              </button>
              <button
                type="button"
                onClick={() => setReplayTrigger((r) => r + 1)}
                className="px-3.5 py-2.5 rounded-xl border border-[#e5dec9] text-xs font-bold text-[#001f3f] min-h-[42px]"
              >
                Replay
              </button>
              {!showQuickCheck ? (
                <button
                  type="button"
                  onClick={() => setShowQuickCheck(true)}
                  className="flex-1 bg-[#001f3f] hover:bg-[#0a2a4d] text-white font-bold py-2.5 px-4 rounded-xl text-xs min-h-[42px]"
                >
                  Quick check
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    if (pageIdx < pack.pages.length - 1) {
                      setPageIdx((i) => i + 1);
                    } else {
                      setMode("lab");
                    }
                  }}
                  className="flex-1 bg-[#f5b700] text-[#001f3f] font-bold py-2.5 px-4 rounded-xl text-xs min-h-[42px]"
                >
                  {pageIdx < pack.pages.length - 1 ? "Next Page" : "Open Lab Bench"}
                </button>
              )}
            </div>
          </aside>
        </div>
      ) : (
        /* LAB / PLAYABLE BENCH MODE */
        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-[#e5dec9] p-4 flex flex-wrap items-center justify-between gap-3">
            <div className="text-sm font-bold text-[#001f3f]">
              Hands-On Interactive Station: {game.title}
            </div>
            <button
              type="button"
              onClick={() => setMode("learn")}
              className="bg-[#faf7e8] border border-[#001f3f] text-[#001f3f] font-bold px-4 py-2 rounded-xl text-xs min-h-[38px]"
            >
              Open Pop-Up 3D Textbook ({pack.pages.length} Pages)
            </button>
          </div>

          {game.engine === "physics-optics-waves-heat" && <PhysicsOpticsWavesHeatEngine game={game} />}
          {game.engine === "circuit-magnet" && <CircuitMagnetEngine game={game} />}
          {game.engine === "structure-robot" && <StructureRobotEngine game={game} />}
          {game.engine === "bio-chem-eco" && <BioChemEcoEngine game={game} />}
          {game.engine === "adventure-skills" && <AdventureSkillsEngine game={game} />}
        </div>
      )}

      <div className="bg-[#faf7e8] border border-[#e5dec9] rounded-xl p-4 text-sm text-[#001f3f]">
        <strong>Nirmaan Value Reflection:</strong> {game.valueLesson}
      </div>
    </div>
  );
}
