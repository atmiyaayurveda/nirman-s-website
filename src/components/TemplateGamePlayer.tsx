"use client";

import React, { useState } from "react";
import type { BuilderTemplate } from "@/data/builderTemplates";
import { MASCOT_REACTIONS } from "@/data/builderTemplates";
import { useNirmaan, type CustomGameQuestion } from "@/lib/nirmaanStore";
import {
  playClickPop,
  playRetryTone,
  playSuccessChime,
  playVictoryFanfare,
} from "@/lib/sfx";

interface TemplateGamePlayerProps {
  template: BuilderTemplate;
  customTitle?: string;
  customQuestions?: CustomGameQuestion[];
}

export function TemplateGamePlayer({
  template,
  customTitle,
  customQuestions,
}: TemplateGamePlayerProps) {
  const { speakText, recordGameCompletion } = useNirmaan();
  const questions =
    customQuestions && customQuestions.length > 0 ? customQuestions : template.sampleQuestions;

  const [qIdx, setQIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [wrongCount, setWrongCount] = useState(0);
  const [showHint, setShowHint] = useState(false);
  const [sfxEnabled, setSfxEnabled] = useState(true);
  const [reaction, setReaction] = useState<(typeof MASCOT_REACTIONS)[number]>(MASCOT_REACTIONS[0]);
  const [typedWord, setTypedWord] = useState<string[]>([]);
  const [finished, setFinished] = useState(false);
  const [lastUnlockedItem, setLastUnlockedItem] = useState<string | null>(null);
  const [droneX, setDroneX] = useState(260);

  // Solar Snap flip state
  const [flippedPair, setFlippedPair] = useState<string[]>([]);
  const [matchedPairs, setMatchedPairs] = useState<string[]>([]);

  const currentQ = questions[qIdx];
  const isWordFactory = template.id === "word-factory";
  const isSolarSnap = template.id === "solar-snap";

  const handleRightAnswer = (chosenLabel?: string) => {
    const nextScore = score + 1;
    setScore(nextScore);
    setWrongCount(0);
    setShowHint(false);
    setTypedWord([]);
    setReaction(MASCOT_REACTIONS[1]);
    if (chosenLabel) setLastUnlockedItem(chosenLabel);

    if (qIdx + 1 >= questions.length) {
      playVictoryFanfare(sfxEnabled);
      setFinished(true);
      recordGameCompletion(`builder-${template.id}`, 15);
      speakText("Round complete! Amazing work.");
    } else {
      playSuccessChime(sfxEnabled);
      setQIdx((i) => i + 1);
      speakText("Great job! Correct answer.");
    }
  };

  const handleWrongAnswer = () => {
    playRetryTone(sfxEnabled);
    const nextWrong = wrongCount + 1;
    setWrongCount(nextWrong);
    setReaction(nextWrong >= 2 ? MASCOT_REACTIONS[5] : MASCOT_REACTIONS[2]);
    if (nextWrong >= 2) setShowHint(true);
    speakText("Try again, check the clue.");
  };

  const restart = () => {
    playClickPop(sfxEnabled);
    setQIdx(0);
    setScore(0);
    setWrongCount(0);
    setShowHint(false);
    setTypedWord([]);
    setFlippedPair([]);
    setMatchedPairs([]);
    setFinished(false);
    setLastUnlockedItem(null);
    setDroneX(260);
    setReaction(MASCOT_REACTIONS[0]);
  };

  const solarCards = questions.flatMap((q) => [
    { id: `${q.id}-a`, pairId: q.id, text: q.prompt },
    { id: `${q.id}-b`, pairId: q.id, text: q.answer },
  ]);

  const progressPct = Math.round((score / Math.max(1, questions.length)) * 100);

  return (
    <div className="bg-white rounded-2xl border-2 border-[#001f3f] overflow-hidden shadow-sm">
      {/* Header & Progress */}
      <div className="bg-[#001f3f] text-white px-5 py-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="text-xs font-bold text-[#f5b700]">
            {template.title} ({template.mechanic})
          </div>
          <h2 className="font-display text-xl font-bold">{customTitle || `${template.title} Live Play`}</h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="text-xs font-bold bg-white/10 px-3 py-1.5 rounded-lg">
            Stars: {score} / {questions.length}
          </div>
          <button
            type="button"
            onClick={() => setSfxEnabled((s) => !s)}
            className="border border-white/30 text-white font-semibold text-xs px-3 py-2 rounded-lg min-h-[38px]"
          >
            SFX: {sfxEnabled ? "On" : "Off"}
          </button>
          <button
            type="button"
            onClick={() => speakText(currentQ?.prompt || "")}
            className="bg-[#f5b700] text-[#001f3f] font-bold text-xs px-3 py-2 rounded-lg min-h-[38px]"
          >
            Read Clue
          </button>
          <button
            type="button"
            onClick={() => setShowHint((h) => !h)}
            className="border border-white/30 text-white font-semibold text-xs px-3 py-2 rounded-lg min-h-[38px]"
          >
            {showHint ? "Hide Hint" : "Hint"}
          </button>
        </div>
      </div>

      {/* Star Progress Meter */}
      <div className="h-2 bg-[#faf7e8] w-full">
        <div
          className="h-full bg-[#f5b700] transition-all duration-300"
          style={{ width: `${progressPct}%` }}
        />
      </div>

      {/* RoboPup / Mascot Strip */}
      <div className="bg-[#faf7e8] border-b border-[#e5dec9] px-5 py-3 flex flex-wrap items-center justify-between gap-3 text-sm">
        <div className="flex items-center gap-3">
          <span className="w-9 h-9 rounded-full bg-[#001f3f] text-[#f5b700] font-extrabold text-xs flex items-center justify-center shrink-0" aria-hidden="true">
            RP
          </span>
          <div>
            <span className="text-xs font-bold text-[#92400e] mr-2">[{reaction.label}]</span>
            <span className="text-[#001f3f] font-medium">{reaction.line}</span>
          </div>
        </div>
        {lastUnlockedItem && (
          <span className="text-xs font-bold bg-emerald-100 text-emerald-900 px-3 py-1 rounded-lg">
            Unlocked: {lastUnlockedItem}
          </span>
        )}
      </div>

      {/* Interactive Stage Canvas + Controls */}
      <div className="p-6 space-y-6">
        {finished ? (
          <div className="text-center py-6 space-y-5">
            <svg viewBox="0 0 420 140" className="w-full max-w-md mx-auto h-36 bg-[#001f3f] rounded-2xl" role="img" aria-label="Victory trophy scene">
              <circle cx="210" cy="70" r="46" fill="#f5b700" fillOpacity="0.2" />
              <polygon points="210,25 224,54 256,58 232,80 238,112 210,96 182,112 188,80 164,58 196,54" fill="#f5b700" />
              <text x="210" y="132" textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="bold">
                ALL {questions.length} ROUNDS COMPLETE
              </text>
            </svg>
            <h3 className="font-display text-2xl font-bold text-[#001f3f]">
              End-of-Game Report Card
            </h3>
            <p className="text-base text-slate-700">
              You earned <strong>{score}</strong> out of <strong>{questions.length}</strong> stars in {customTitle || template.title}!
            </p>
            <button
              type="button"
              onClick={restart}
              className="bg-[#001f3f] text-white font-bold px-6 py-3 rounded-xl text-sm min-h-[44px]"
            >
              Play Again
            </button>
          </div>
        ) : (
          <>
            {/* Template-Specific Live Animated Visual Stage */}
            <div className="rounded-2xl overflow-hidden border border-[#e5dec9] bg-[#001f3f]">
              <svg viewBox="0 0 560 155" className="w-full h-40" role="img" aria-label={`${template.title} visual scene`}>
                {template.id === "word-factory" && (
                  <>
                    <rect x="20" y="106" width="520" height="22" rx="11" fill="#334155" stroke="#f5b700" strokeWidth="2" />
                    {[60, 140, 220, 300, 380, 460, 500].map((cx) => (
                      <circle key={cx} cx={cx} cy="117" r="6" fill="#f5b700" />
                    ))}
                    {currentQ.answer.split("").map((_, i) => (
                      <g key={i} transform={`translate(${170 + i * 56}, 46)`}>
                        <rect width="46" height="46" rx="8" fill={typedWord[i] ? "#f5b700" : "#fffff0"} stroke="#ffffff" strokeWidth="2" />
                        <text x="23" y="31" textAnchor="middle" fill="#001f3f" fontSize="22" fontWeight="bold">
                          {typedWord[i] || "?"}
                        </text>
                      </g>
                    ))}
                  </>
                )}

                {template.id === "shopping-trip" && (
                  <>
                    <rect x="30" y="25" width="320" height="14" rx="4" fill="#92400e" />
                    <rect x="30" y="75" width="320" height="14" rx="4" fill="#92400e" />
                    <rect x="385" y="65" width="130" height="58" rx="10" fill="none" stroke="#f5b700" strokeWidth="4" />
                    <circle cx="410" cy="134" r="9" fill="#f5b700" />
                    <circle cx="490" cy="134" r="9" fill="#f5b700" />
                    <text x="450" y="98" textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="bold">
                      Cart: {score} items
                    </text>
                  </>
                )}

                {template.id === "sorting-station" && (
                  <>
                    <rect x="140" y="32" width="280" height="18" rx="9" fill="#475569" stroke="#f5b700" strokeWidth="2" />
                    <rect x="245" y="14" width="70" height="36" rx="6" fill="#f5b700" />
                    <rect x="45" y="78" width="150" height="56" rx="10" fill="#065f46" stroke="#34d399" strokeWidth="2.5" />
                    <rect x="365" y="78" width="150" height="56" rx="10" fill="#1e3a8a" stroke="#93c5fd" strokeWidth="2.5" />
                    <text x="120" y="110" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="bold">Left Bin</text>
                    <text x="440" y="110" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="bold">Right Bin</text>
                  </>
                )}

                {template.id === "star-pop" && (
                  <>
                    <circle cx="80" cy="30" r="2" fill="#ffffff" />
                    <circle cx="470" cy="40" r="2" fill="#ffffff" />
                    <circle cx="320" cy="24" r="2" fill="#f5b700" />
                    <circle cx="135" cy="78" r="28" fill="#3b82f6" stroke="#ffffff" strokeWidth="2" />
                    <circle cx="280" cy="68" r="32" fill="#f5b700" stroke="#ffffff" strokeWidth="2" />
                    <circle cx="425" cy="82" r="26" fill="#10b981" stroke="#ffffff" strokeWidth="2" />
                    <text x="280" y="138" textAnchor="middle" fill="#f5b700" fontSize="12" fontWeight="bold">
                      Tap the matching planet below
                    </text>
                  </>
                )}

                {template.id === "picture-puzzle" && (
                  <>
                    {[0, 1, 2].map((slot) => {
                      const filled = slot < score;
                      return (
                        <g key={slot} transform={`translate(${95 + slot * 130}, 32)`}>
                          <rect
                            width="110"
                            height="86"
                            rx="10"
                            fill={filled ? "#f5b700" : "#1e293b"}
                            stroke="#ffffff"
                            strokeWidth="2.5"
                            strokeDasharray={filled ? undefined : "5 4"}
                          />
                          <text x="55" y="48" textAnchor="middle" fill={filled ? "#001f3f" : "#94a3b8"} fontSize="12" fontWeight="bold">
                            {filled ? `Tile ${slot + 1} Placed` : `Slot ${slot + 1}`}
                          </text>
                        </g>
                      );
                    })}
                  </>
                )}

                {template.id === "drone-drop" && (
                  <>
                    <g transform={`translate(${droneX}, 35)`}>
                      <rect x="-26" y="-10" width="52" height="18" rx="6" fill="#f5b700" />
                      <line x1="-34" y1="-14" x2="-10" y2="-14" stroke="#ffffff" strokeWidth="3" />
                      <line x1="10" y1="-14" x2="34" y2="-14" stroke="#ffffff" strokeWidth="3" />
                      <rect x="-10" y="12" width="20" height="16" rx="3" fill="#fffff0" />
                    </g>
                    {[120, 280, 440].map((px, i) => (
                      <g key={px}>
                        <rect x={px - 45} y="114" width="90" height="14" rx="4" fill="#34d399" />
                        <text x={px} y="106" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="bold">
                          Pad {i + 1}
                        </text>
                      </g>
                    ))}
                  </>
                )}

                {template.id === "battery-boost" && (
                  <>
                    <rect x="130" y="46" width="280" height="62" rx="12" fill="#0f172a" stroke="#ffffff" strokeWidth="3" />
                    <rect x="410" y="64" width="14" height="26" rx="3" fill="#ffffff" />
                    <rect
                      x="138"
                      y="54"
                      width={Math.max(12, Math.round((264 * progressPct) / 100))}
                      height="46"
                      rx="8"
                      fill="#f5b700"
                    />
                    <text x="270" y="82" textAnchor="middle" fill="#ffffff" fontSize="14" fontWeight="bold">
                      Mascot Power: {progressPct}%
                    </text>
                  </>
                )}

                {template.id === "satellite-link" && (
                  <>
                    {[140, 280, 420].map((sx, i) => (
                      <g key={sx} transform={`translate(${sx}, 34)`}>
                        <rect x="-16" y="-10" width="32" height="20" rx="4" fill="#93c5fd" />
                        <line x1="-32" y1="0" x2="-16" y2="0" stroke="#f5b700" strokeWidth="4" />
                        <line x1="16" y1="0" x2="32" y2="0" stroke="#f5b700" strokeWidth="4" />
                        <text x="0" y="24" textAnchor="middle" fill="#ffffff" fontSize="10">Sat {i + 1}</text>
                      </g>
                    ))}
                    <line x1="280" y1="125" x2={140 + (score % 3) * 140} y2="46" stroke="#f5b700" strokeWidth="3" strokeDasharray="6 4" />
                    <path d="M250,130 Q280,104 310,130 Z" fill="#f5b700" />
                  </>
                )}

                {template.id === "solar-snap" && (
                  <>
                    <line x1="450" y1="68" x2="450" y2="140" stroke="#e2e8f0" strokeWidth="6" />
                    <g transform={`translate(450, 68) rotate(${matchedPairs.length * 45})`}>
                      <line x1="0" y1="0" x2="0" y2="-42" stroke="#f5b700" strokeWidth="5" strokeLinecap="round" />
                      <line x1="0" y1="0" x2="36" y2="22" stroke="#f5b700" strokeWidth="5" strokeLinecap="round" />
                      <line x1="0" y1="0" x2="-36" y2="22" stroke="#f5b700" strokeWidth="5" strokeLinecap="round" />
                      <circle cx="0" cy="0" r="6" fill="#ffffff" />
                    </g>
                    <text x="40" y="64" fill="#ffffff" fontSize="15" fontWeight="bold">
                      Wind Turbine Speed: {matchedPairs.length} / {questions.length} matched
                    </text>
                    <text x="40" y="92" fill="#f5b700" fontSize="12">
                      Match solar panel pairs below to spin the turbine!
                    </text>
                  </>
                )}

                {template.id === "water-cycle" && (
                  <>
                    <circle cx="70" cy="36" r="20" fill="#f5b700" />
                    <ellipse cx="280" cy="38" rx="54" ry="20" fill="#e2e8f0" />
                    <polygon points="390,126 465,44 535,126" fill="#1e3a8a" stroke="#93c5fd" strokeWidth="2" />
                    <rect x="20" y="122" width="520" height="22" fill="#0284c7" />
                    {[150, 280, 410].map((cx, idx) => (
                      <circle
                        key={cx}
                        cx={cx}
                        cy="128"
                        r="14"
                        fill={idx < score ? "#f5b700" : "#fffff0"}
                        stroke="#001f3f"
                        strokeWidth="2.5"
                      />
                    ))}
                  </>
                )}

                {template.id === "rocket-launch" && (
                  <>
                    <rect x="240" y="124" width="80" height="14" fill="#475569" />
                    <g transform={`translate(280, ${95 - score * 22})`}>
                      <polygon points="0,-42 18,-10 -18,-10" fill="#f5b700" />
                      <rect x="-18" y="-10" width="36" height="44" fill="#fffff0" />
                      <circle cx="0" cy="10" r="8" fill="#001f3f" />
                      {score > 0 && <polygon points="-10,34 10,34 0,52" fill="#fb7185" />}
                    </g>
                    <text x="28" y="42" fill="#f5b700" fontSize="13" fontWeight="bold">
                      Fuel Cells Loaded: {score} / {questions.length}
                    </text>
                  </>
                )}

                {template.id === "greenhouse-grow" && (
                  <>
                    <path d="M180,136 L180,62 Q280,14 380,62 L380,136 Z" fill="#064e3b" fillOpacity="0.4" stroke="#a7f3d0" strokeWidth="3" />
                    <rect x="245" y="106" width="70" height="28" rx="4" fill="#92400e" />
                    <line x1="280" y1="106" x2="280" y2={94 - score * 18} stroke="#34d399" strokeWidth="5" />
                    {score >= 1 && <ellipse cx="265" cy="84" rx="14" ry="7" fill="#34d399" />}
                    {score >= 2 && <ellipse cx="295" cy="72" rx="14" ry="7" fill="#34d399" />}
                    {score >= 3 && <circle cx="280" cy={94 - score * 18} r="16" fill="#f5b700" />}
                  </>
                )}
              </svg>
            </div>

            {isSolarSnap ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {solarCards.map((card) => {
                  const isMatched = matchedPairs.includes(card.pairId);
                  const isOpen = flippedPair.includes(card.id) || isMatched;
                  return (
                    <button
                      key={card.id}
                      type="button"
                      disabled={isMatched}
                      onClick={() => {
                        playClickPop(sfxEnabled);
                        speakText(card.text);
                        if (flippedPair.includes(card.id)) return;
                        const next = [...flippedPair, card.id];
                        if (next.length === 2) {
                          const first = solarCards.find((c) => c.id === next[0]);
                          const second = solarCards.find((c) => c.id === next[1]);
                          if (first && second && first.pairId === second.pairId) {
                            const updated = [...matchedPairs, first.pairId];
                            setMatchedPairs(updated);
                            setFlippedPair([]);
                            setScore(updated.length);
                            setReaction(MASCOT_REACTIONS[3]);
                            if (updated.length === questions.length) {
                              playVictoryFanfare(sfxEnabled);
                              setFinished(true);
                              recordGameCompletion(`builder-${template.id}`, 15);
                            } else {
                              playSuccessChime(sfxEnabled);
                            }
                          } else {
                            playRetryTone(sfxEnabled);
                            setFlippedPair(next);
                            setReaction(MASCOT_REACTIONS[2]);
                            setTimeout(() => setFlippedPair([]), 700);
                          }
                        } else {
                          setFlippedPair(next);
                        }
                      }}
                      className={`p-4 rounded-xl border-2 text-sm font-bold min-h-[82px] transition-colors ${
                        isMatched
                          ? "bg-emerald-50 border-emerald-400 text-emerald-900"
                          : isOpen
                          ? "bg-[#f5b700] border-[#001f3f] text-[#001f3f]"
                          : "bg-[#001f3f] border-[#001f3f] text-white"
                      }`}
                    >
                      {isOpen ? card.text : "Solar Panel (Tap to Flip)"}
                    </button>
                  );
                })}
              </div>
            ) : isWordFactory ? (
              <div className="space-y-4">
                <div className="text-xs font-bold text-[#92400e]">
                  Conveyor Round {qIdx + 1} of {questions.length} | Word Length: {currentQ.answer.length} Letters
                </div>
                <p className="text-lg font-bold text-[#001f3f]">{currentQ.prompt}</p>

                <div className="flex flex-wrap justify-center gap-2.5 pt-1">
                  {currentQ.options.map((letter, idx) => (
                    <button
                      key={`${letter}-${idx}`}
                      type="button"
                      onClick={() => {
                        playClickPop(sfxEnabled);
                        speakText(letter);
                        const next = [...typedWord, letter];
                        setTypedWord(next);
                        if (next.length === currentQ.answer.length) {
                          if (next.join("").toUpperCase() === currentQ.answer.toUpperCase()) {
                            handleRightAnswer(currentQ.answer);
                          } else {
                            setTypedWord([]);
                            handleWrongAnswer();
                          }
                        }
                      }}
                      className="w-14 h-14 rounded-xl bg-[#faf7e8] hover:bg-[#f5b700] border-2 border-[#001f3f] text-[#001f3f] font-extrabold text-xl"
                    >
                      {letter}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => {
                      playClickPop(sfxEnabled);
                      setTypedWord([]);
                    }}
                    className="px-4 h-14 rounded-xl border border-slate-300 text-sm font-bold text-slate-700"
                  >
                    Reset Crates
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="text-xs font-bold text-[#92400e]">
                  Round {qIdx + 1} of {questions.length} | {template.interactionLabel}
                </div>
                <p className="text-lg font-bold text-[#001f3f] bg-[#fffff0] p-4 rounded-xl border border-[#e5dec9]">
                  {currentQ.prompt}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {currentQ.options.map((opt, idx) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => {
                        if (template.id === "drone-drop") {
                          setDroneX(120 + (idx % 3) * 160);
                        }
                        if (opt.trim().toLowerCase() === currentQ.answer.trim().toLowerCase()) {
                          handleRightAnswer(opt);
                        } else {
                          handleWrongAnswer();
                        }
                      }}
                      className="p-4 rounded-xl bg-[#faf7e8] hover:bg-[#f5b700] border-2 border-[#001f3f] text-[#001f3f] font-bold text-sm text-left min-h-[54px] transition-colors"
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </>
        )}

        {showHint && currentQ?.hint && !finished && (
          <div className="bg-amber-50 border border-amber-300 text-[#001f3f] p-3.5 rounded-xl text-sm">
            <strong>Hint:</strong> {currentQ.hint}
          </div>
        )}
      </div>
    </div>
  );
}
