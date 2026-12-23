"use client";

import React, { useState } from "react";
import { BIOLOGY_BENCHES, type GameCatalogItem } from "@/data/gamesCatalog";
import { useNirmaan } from "@/lib/nirmaanStore";
import { playClickPop, playRetryTone, playSuccessChime, playVictoryFanfare } from "@/lib/sfx";

export function BioChemEcoEngine({ game }: { game: GameCatalogItem }) {
  const { recordGameCompletion, speakText } = useNirmaan();
  const [notice, setNotice] = useState("");

  // Biology Workshop (9 Benches, 33 Hands-On 3D Labs!)
  const [activeBenchId, setActiveBenchId] = useState(BIOLOGY_BENCHES[0].id);
  const [activeLabId, setActiveLabId] = useState(BIOLOGY_BENCHES[0].labs[0].id);
  const [magnification, setMagnification] = useState<40 | 100 | 400>(100);
  const [dnaPairs, setDnaPairs] = useState(["A-T", "G-C", "T-A"]);
  const [stepProgress, setStepProgress] = useState(1);
  const [mistakeBanner, setMistakeBanner] = useState<string | null>(null);
  const [completedBioLabs, setCompletedBioLabs] = useState<string[]>([]);
  const [checkAnswerIdx, setCheckAnswerIdx] = useState<number | null>(null);

  // Human Body Sandbox
  const [exerciseLevel, setExerciseLevel] = useState(25);
  const [digestZone, setDigestZone] = useState<"Mouth" | "Stomach" | "Small Intestine">("Stomach");

  // Genetics & Evolution Sandbox
  const [parentA, setParentA] = useState<"BB" | "Bb" | "bb">("Bb");
  const [parentB, setParentB] = useState<"BB" | "Bb" | "bb">("Bb");
  const [barkDarkness, setBarkDarkness] = useState(30);
  const [evolutionGen, setEvolutionGen] = useState(1);

  // Cell Sandbox
  const [cellType, setCellType] = useState<"Plant" | "Animal">("Plant");
  const [glucose, setGlucose] = useState(65);
  const [saltLevel, setSaltLevel] = useState(30);
  const [selectedOrganelle, setSelectedOrganelle] = useState("Mitochondria");

  // Ecosystem Sandbox
  const [grass, setGrass] = useState(70);
  const [rabbits, setRabbits] = useState(36);
  const [foxes, setFoxes] = useState(12);
  const [ecoHistory, setEcoHistory] = useState([{ g: 70, r: 36, f: 12 }]);

  // Chemistry Lab / Sandbox
  const [reagentA, setReagentA] = useState<"Vinegar" | "Lemon" | "Pure Water">("Vinegar");
  const [reagentB, setReagentB] = useState<"Baking Soda" | "Soap" | "Pure Water">("Baking Soda");
  const [chemLang, setChemLang] = useState<"EN" | "ES" | "HI" | "FR">("EN");

  const activeBench =
    BIOLOGY_BENCHES.find((b) => b.id === activeBenchId) || BIOLOGY_BENCHES[0];
  const activeLab =
    activeBench.labs.find((l) => l.id === activeLabId) || activeBench.labs[0];

  const selectBench = (benchId: string) => {
    const nextBench = BIOLOGY_BENCHES.find((b) => b.id === benchId) || BIOLOGY_BENCHES[0];
    setActiveBenchId(nextBench.id);
    setActiveLabId(nextBench.labs[0].id);
    setStepProgress(1);
    setMistakeBanner(null);
    setCheckAnswerIdx(null);
    playClickPop(true);
  };

  const selectLab = (labId: string) => {
    setActiveLabId(labId);
    setStepProgress(1);
    setMistakeBanner(null);
    setCheckAnswerIdx(null);
    playClickPop(true);
  };

  const mixPh =
    reagentA === "Pure Water" && reagentB === "Pure Water"
      ? 7.0
      : reagentA === "Vinegar" && reagentB === "Baking Soda"
      ? 7.0
      : reagentA === "Vinegar" || reagentA === "Lemon"
      ? reagentB === "Soap"
        ? 6.5
        : 3.2
      : 9.2;

  const atpOutput = Math.max(10, Math.min(100, Math.round(glucose * 0.9 - Math.abs(saltLevel - 35) * 0.5)));

  const stepEcosystem = () => {
    const nextGrass = Math.max(10, Math.min(100, Math.round(grass + 12 - rabbits * 0.28)));
    const nextRabbits = Math.max(2, Math.min(85, Math.round(rabbits + grass * 0.14 - foxes * 0.65)));
    const nextFoxes = Math.max(1, Math.min(40, Math.round(foxes + rabbits * 0.12 - 3.5)));
    setGrass(nextGrass);
    setRabbits(nextRabbits);
    setFoxes(nextFoxes);
    setEcoHistory((prev) => [...prev.slice(-11), { g: nextGrass, r: nextRabbits, f: nextFoxes }]);
  };

  const awardCompletion = () => {
    playVictoryFanfare(true);
    recordGameCompletion(game.slug, 15);
    setNotice(`Recorded completion for ${game.title} and awarded 15 stars!`);
  };

  // Punnett Square Offspring Grid
  const gametesA = parentA.split("");
  const gametesB = parentB.split("");
  const offspring = [
    [gametesA[0], gametesB[0]],
    [gametesA[1], gametesB[0]],
    [gametesA[0], gametesB[1]],
    [gametesA[1], gametesB[1]],
  ].map(([a, b]) => [a, b].sort().join(""));
  const dominantCount = offspring.filter((o) => o.includes("B")).length;

  const heartBpm = Math.round(68 + exerciseLevel * 0.95);
  const breathsPerMin = Math.round(14 + exerciseLevel * 0.26);

  return (
    <div className="space-y-6">
      {notice && (
        <div role="status" className="bg-emerald-50 border border-emerald-300 text-emerald-900 p-4 rounded-xl text-sm font-semibold">
          {notice}
        </div>
      )}

      {/* BIOLOGY WORKSHOP: 9 Interactive Benches & 33 Labs */}
      {game.slug === "biology-workshop" && (
        <div className="bg-white border-2 border-[#001f3f] rounded-2xl p-5 sm:p-6 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#e5dec9] pb-4">
            <div>
              <div className="text-xs font-extrabold text-[#92400e]">
                BIOLOGY WORKSHOP · 9 BENCHES · 33 HANDS-ON LABS
              </div>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-[#001f3f]">
                {activeBench.benchName}: {activeLab.title}
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="bg-[#faf7e8] border border-[#f5b700] text-[#92400e] text-xs font-extrabold px-3 py-1.5 rounded-lg">
                Labs Completed: {completedBioLabs.length} / 33
              </span>
              <button
                type="button"
                onClick={() => speakText(`${activeLab.title}. ${activeLab.taskPrompt}`)}
                className="bg-[#001f3f] text-white text-xs font-bold px-3.5 py-2 rounded-lg"
              >
                Voice Guide
              </button>
            </div>
          </div>

          {/* Interactive 9-Bench Laboratory Room Map */}
          <div className="bg-[#faf7e8] border border-[#e5dec9] rounded-2xl p-4 space-y-3">
            <div className="text-xs font-extrabold text-[#001f3f]">
              Click any bench pin to move around the Biology Workshop floorplan:
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-2">
              {BIOLOGY_BENCHES.map((b) => {
                const selected = b.id === activeBench.id;
                return (
                  <button
                    key={b.id}
                    type="button"
                    onClick={() => selectBench(b.id)}
                    className={`p-3 rounded-xl border text-left transition-colors ${
                      selected
                        ? "bg-[#001f3f] text-white border-[#001f3f] shadow"
                        : "bg-white text-[#001f3f] border-[#e5dec9] hover:border-[#001f3f]"
                    }`}
                  >
                    <div className="text-xs font-extrabold">{b.benchName}</div>
                    <div className={`text-[11px] mt-0.5 ${selected ? "text-amber-300" : "text-[#92400e]"}`}>
                      {b.stationPin}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Selected Bench Lab Picker (all labs on this bench) */}
          <div className="flex flex-wrap gap-2">
            {activeBench.labs.map((lab) => {
              const selected = lab.id === activeLab.id;
              const done = completedBioLabs.includes(lab.id);
              return (
                <button
                  key={lab.id}
                  type="button"
                  onClick={() => selectLab(lab.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold border min-h-[38px] inline-flex items-center gap-1.5 ${
                    selected
                      ? "bg-[#f5b700] text-[#001f3f] border-[#001f3f]"
                      : done
                      ? "bg-emerald-50 text-emerald-900 border-emerald-300"
                      : "bg-white text-[#001f3f] border-[#e5dec9] hover:bg-[#faf7e8]"
                  }`}
                >
                  <span>{lab.title}</span>
                  {done && <span>(Done)</span>}
                </button>
              );
            })}
          </div>

          {/* Interactive Hands-On Bench Workspace */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left Interactive Specimen & Tool Station */}
            <div className="lg:col-span-7 bg-[#001f3f] text-white rounded-2xl p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-bold text-[#f5b700]">TOOLS: {activeBench.focusTool}</span>
                <span className="bg-white/15 px-2.5 py-1 rounded-md font-bold">
                  Procedure Step {stepProgress} / 8
                </span>
              </div>

              {activeBench.id === "microscope" ? (
                <div className="flex flex-col items-center gap-4 py-2">
                  <div
                    className="rounded-full bg-[#fffff0] border-4 border-[#f5b700] flex flex-col items-center justify-center text-[#001f3f] font-bold transition-all text-center px-3"
                    style={{ width: 175, height: 175, fontSize: magnification === 400 ? 15 : magnification === 100 ? 13 : 11 }}
                  >
                    <span>{activeLab.title}</span>
                    <span className="text-[#92400e] mt-1">{magnification}x Field</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {([40, 100, 400] as const).map((mag) => (
                      <button
                        key={mag}
                        type="button"
                        onClick={() => {
                          setMagnification(mag);
                          setMistakeBanner(null);
                          playClickPop(true);
                        }}
                        className={`px-3.5 py-1.5 rounded-lg text-xs font-bold ${
                          magnification === mag ? "bg-[#f5b700] text-[#001f3f]" : "bg-white/15 text-white"
                        }`}
                      >
                        {mag}x Objective
                      </button>
                    ))}
                  </div>
                </div>
              ) : activeBench.id === "dna" ? (
                <div className="bg-white/10 rounded-xl p-4 space-y-3">
                  <div className="text-xs font-bold text-[#f5b700]">DNA Base-Pair / Electrophoresis Bench</div>
                  <div className="grid grid-cols-3 gap-2">
                    {dnaPairs.map((pair, idx) => (
                      <div key={idx} className="bg-white text-[#001f3f] px-3 py-2 rounded-lg text-center text-xs font-extrabold">
                        Pair #{idx + 1}: {pair}
                      </div>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      playClickPop(true);
                      setDnaPairs((prev) =>
                        prev.length >= 6 ? prev : [...prev, prev.length % 2 === 0 ? "C-G" : "A-T"]
                      );
                    }}
                    className="bg-[#f5b700] text-[#001f3f] font-bold px-4 py-2 rounded-lg text-xs"
                  >
                    Assemble Base Pair ({dnaPairs.length}/6)
                  </button>
                </div>
              ) : (
                <div className="bg-white/10 rounded-xl p-5 space-y-3">
                  <div className="text-sm font-bold text-[#f5b700]">Active Specimen Bench</div>
                  <p className="text-sm text-slate-100 leading-relaxed">{activeLab.taskPrompt}</p>
                  <div className="w-full h-3 bg-white/15 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#f5b700] transition-all"
                      style={{ width: `${(stepProgress / 8) * 100}%` }}
                    />
                  </div>
                </div>
              )}

              {/* Procedure Action Controls + Test Common Mistake Button */}
              <div className="flex flex-wrap gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    playSuccessChime(true);
                    setMistakeBanner(null);
                    setStepProgress((s) => Math.min(8, s + 2));
                  }}
                  className="bg-[#f5b700] hover:bg-amber-300 text-[#001f3f] font-bold px-4 py-2.5 rounded-xl text-xs min-h-[40px]"
                >
                  {stepProgress >= 8 ? "All 8 Bench Steps Complete!" : "Run Next Lab Action"}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    playRetryTone(true);
                    setMistakeBanner(activeLab.wrongMoveWarning);
                  }}
                  className="bg-white/10 hover:bg-white/20 text-white font-semibold px-4 py-2.5 rounded-xl text-xs min-h-[40px]"
                >
                  Simulate Wrong Move
                </button>
              </div>

              {mistakeBanner && (
                <div role="alert" className="bg-amber-900/70 border border-[#f5b700] text-amber-100 p-3 rounded-xl text-xs">
                  <strong>Common Mistake Result:</strong> {mistakeBanner}
                </div>
              )}
            </div>

            {/* Right Lab Result + Checkpoint Question */}
            <div className="lg:col-span-5 bg-[#fffff0] border border-[#e5dec9] rounded-2xl p-5 space-y-4">
              <div className="space-y-1">
                <div className="text-xs font-extrabold text-[#92400e]">EXPECTED BENCH RESULT</div>
                <p className="text-sm text-[#001f3f] leading-relaxed">{activeLab.observationResult}</p>
              </div>

              <div className="border-t border-[#e5dec9] pt-4 space-y-3">
                <div className="text-xs font-extrabold text-[#92400e]">CHECKPOINT QUESTION</div>
                <p className="text-sm font-bold text-[#001f3f]">{activeLab.checkQuestion}</p>
                <div className="space-y-2">
                  {activeLab.checkOptions.map((opt, idx) => {
                    const chosen = checkAnswerIdx === idx;
                    const correct = idx === activeLab.checkAnswerIndex;
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => {
                          setCheckAnswerIdx(idx);
                          if (correct) {
                            playSuccessChime(true);
                            setCompletedBioLabs((prev) =>
                              prev.includes(activeLab.id) ? prev : [...prev, activeLab.id]
                            );
                          } else {
                            playRetryTone(true);
                          }
                        }}
                        className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-bold border ${
                          chosen
                            ? correct
                              ? "bg-emerald-700 text-white border-emerald-700"
                              : "bg-red-100 text-red-900 border-red-400"
                            : "bg-white text-[#001f3f] border-[#e5dec9] hover:bg-amber-50"
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              </div>

              <button
                type="button"
                onClick={awardCompletion}
                className="w-full bg-[#001f3f] text-white font-bold py-3 rounded-xl text-xs min-h-[42px]"
              >
                Save Biology Workshop Progress (+15 Stars)
              </button>
            </div>
          </div>
        </div>
      )}

      {/* HUMAN BODY SANDBOX */}
      {game.slug === "human-body-sandbox" && (
        <div className="bg-white border-2 border-[#001f3f] rounded-2xl p-6 space-y-5">
          <h2 className="font-display text-xl font-bold text-[#001f3f]">
            Human Body Systems: Circulation, Breathing &amp; Digestion
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-[#faf7e8] border border-[#e5dec9] rounded-2xl p-5 space-y-4">
              <label htmlFor="body-ex" className="block text-sm font-bold text-[#001f3f]">
                Exercise Demand: {exerciseLevel}% (Heart Rate: {heartBpm} BPM | Breathing: {breathsPerMin}/min)
              </label>
              <input
                id="body-ex"
                type="range"
                min="0"
                max="100"
                value={exerciseLevel}
                onChange={(e) => setExerciseLevel(Number(e.target.value))}
                className="w-full"
              />
              <div className="grid grid-cols-2 gap-3 text-center">
                <div className="bg-white p-3 rounded-xl border border-[#e5dec9]">
                  <div className="text-xs font-bold text-[#92400e]">HEART RATE</div>
                  <div className="text-2xl font-extrabold text-[#001f3f]">{heartBpm} BPM</div>
                </div>
                <div className="bg-white p-3 rounded-xl border border-[#e5dec9]">
                  <div className="text-xs font-bold text-[#92400e]">BREATHS / MIN</div>
                  <div className="text-2xl font-extrabold text-[#001f3f]">{breathsPerMin}</div>
                </div>
              </div>
            </div>

            <div className="bg-[#fffff0] border border-[#e5dec9] rounded-2xl p-5 space-y-3">
              <div className="text-xs font-extrabold text-[#92400e]">DIGESTIVE ENZYME ZONE</div>
              <div className="flex flex-wrap gap-2">
                {(["Mouth", "Stomach", "Small Intestine"] as const).map((z) => (
                  <button
                    key={z}
                    type="button"
                    onClick={() => setDigestZone(z)}
                    className={`px-3 py-2 rounded-lg text-xs font-bold ${
                      digestZone === z ? "bg-[#001f3f] text-white" : "bg-white border border-[#e5dec9] text-[#001f3f]"
                    }`}
                  >
                    {z}
                  </button>
                ))}
              </div>
              <p className="text-sm text-slate-800">
                {digestZone === "Mouth"
                  ? "Salivary amylase begins breaking starch into maltose near neutral pH 7.0."
                  : digestZone === "Stomach"
                  ? "Pepsin breaks down proteins cleanly in strong hydrochloric acid around pH 2.0."
                  : "Pancreatic enzymes and bile finish lipid & sugar absorption in alkaline pH 8.0."}
              </p>
            </div>
          </div>
          <button type="button" onClick={awardCompletion} className="bg-[#f5b700] text-[#001f3f] font-bold px-6 py-3 rounded-xl text-sm min-h-[44px]">
            Save Human Body Observation (+15 Stars)
          </button>
        </div>
      )}

      {/* GENETICS & EVOLUTION SANDBOX */}
      {game.slug === "genetics-evolution-sandbox" && (
        <div className="bg-white border-2 border-[#001f3f] rounded-2xl p-6 space-y-5">
          <h2 className="font-display text-xl font-bold text-[#001f3f]">
            Punnett Square &amp; Peppered Moth Natural Selection
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-[#faf7e8] border border-[#e5dec9] rounded-2xl p-5 space-y-3">
              <div className="flex flex-wrap gap-4">
                <div>
                  <span className="block text-xs font-bold text-[#92400e] mb-1">Parent 1 Genotype</span>
                  <div className="flex gap-1.5">
                    {(["BB", "Bb", "bb"] as const).map((g) => (
                      <button
                        key={g}
                        type="button"
                        onClick={() => setParentA(g)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold ${
                          parentA === g ? "bg-[#001f3f] text-white" : "bg-white border border-[#e5dec9]"
                        }`}
                      >
                        {g}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <span className="block text-xs font-bold text-[#92400e] mb-1">Parent 2 Genotype</span>
                  <div className="flex gap-1.5">
                    {(["BB", "Bb", "bb"] as const).map((g) => (
                      <button
                        key={g}
                        type="button"
                        onClick={() => setParentB(g)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold ${
                          parentB === g ? "bg-[#001f3f] text-white" : "bg-white border border-[#e5dec9]"
                        }`}
                      >
                        {g}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 pt-2">
                {offspring.map((o, idx) => (
                  <div key={idx} className="bg-white border-2 border-[#001f3f] rounded-xl p-3 text-center font-extrabold text-sm text-[#001f3f]">
                    {o} ({o.includes("B") ? "Dominant" : "Recessive"})
                  </div>
                ))}
              </div>
              <div className="text-xs font-bold text-[#001f3f]">
                Dominant Trait Odds: {(dominantCount / 4) * 100}% ({dominantCount}/4 squares)
              </div>
            </div>

            <div className="bg-[#fffff0] border border-[#e5dec9] rounded-2xl p-5 space-y-4">
              <label htmlFor="bark-slider" className="block text-sm font-bold text-[#001f3f]">
                Tree Bark Darkness (Environment): {barkDarkness}% (Generation {evolutionGen})
              </label>
              <input
                id="bark-slider"
                type="range"
                min="0"
                max="100"
                value={barkDarkness}
                onChange={(e) => setBarkDarkness(Number(e.target.value))}
                className="w-full"
              />
              <div className="text-sm text-slate-800">
                Dark moth survival: <strong>{Math.round(20 + barkDarkness * 0.72)}%</strong> | Pale moth survival:{" "}
                <strong>{Math.round(92 - barkDarkness * 0.72)}%</strong>
              </div>
              <button
                type="button"
                onClick={() => setEvolutionGen((g) => g + 1)}
                className="bg-[#001f3f] text-white font-bold px-4 py-2 rounded-xl text-xs"
              >
                Advance Generation
              </button>
            </div>
          </div>
          <button type="button" onClick={awardCompletion} className="bg-[#f5b700] text-[#001f3f] font-bold px-6 py-3 rounded-xl text-sm min-h-[44px]">
            Save Genetics Run (+15 Stars)
          </button>
        </div>
      )}

      {/* CELL SANDBOX */}
      {game.slug === "cell-sandbox" && (
        <div className="bg-white border border-[#e5dec9] rounded-2xl p-6 space-y-5">
          <div className="flex flex-wrap justify-between items-center gap-3">
            <h2 className="text-lg font-bold text-[#001f3f]">Living Cell &amp; Osmosis Sandbox</h2>
            <div className="flex gap-2">
              {(["Plant", "Animal"] as const).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setCellType(t)}
                  className={`px-4 py-2 rounded-lg text-xs font-bold min-h-[38px] ${
                    cellType === t ? "bg-[#001f3f] text-white" : "bg-[#faf7e8] text-[#001f3f] border border-[#e5dec9]"
                  }`}
                >
                  {t} Cell
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-[#fffff0] border border-[#e5dec9] rounded-2xl p-5 space-y-3">
              <div className="text-xs font-bold text-[#92400e]">Tap an organelle to inspect</div>
              <div className="flex flex-wrap gap-2">
                {[
                  "Nucleus",
                  "Mitochondria",
                  "Cell Membrane",
                  ...(cellType === "Plant" ? ["Chloroplast", "Cell Wall"] : []),
                ].map((org) => (
                  <button
                    key={org}
                    type="button"
                    onClick={() => setSelectedOrganelle(org)}
                    className={`px-3.5 py-2 rounded-lg text-xs font-bold min-h-[40px] ${
                      selectedOrganelle === org ? "bg-[#001f3f] text-white" : "bg-white border border-[#e5dec9] text-[#001f3f]"
                    }`}
                  >
                    {org}
                  </button>
                ))}
              </div>
              <div className="bg-white p-3.5 rounded-xl border border-[#e5dec9] text-sm text-slate-700">
                <strong>{selectedOrganelle}:</strong>{" "}
                {selectedOrganelle === "Mitochondria"
                  ? `Converting glucose (${glucose}%) into ${atpOutput}% ATP cellular energy.`
                  : selectedOrganelle === "Nucleus"
                  ? "Stores DNA instructions guiding protein synthesis."
                  : selectedOrganelle === "Chloroplast"
                  ? "Captures sunlight to build glucose sugar in plant cells."
                  : selectedOrganelle === "Cell Wall"
                  ? "Rigid cellulose frame preventing bursting in fresh water."
                  : `Controls osmosis balance at external salt concentration ${saltLevel}%.`}
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label htmlFor="cell-glucose" className="block text-sm font-bold text-[#001f3f] mb-1">
                  Glucose Nutrient Supply: {glucose}% (ATP Output: {atpOutput}%)
                </label>
                <input id="cell-glucose" type="range" min="10" max="100" value={glucose} onChange={(e) => setGlucose(Number(e.target.value))} className="w-full" />
              </div>
              <div>
                <label htmlFor="cell-salt" className="block text-sm font-bold text-[#001f3f] mb-1">
                  External Salt Concentration: {saltLevel}%
                </label>
                <input id="cell-salt" type="range" min="0" max="100" value={saltLevel} onChange={(e) => setSaltLevel(Number(e.target.value))} className="w-full" />
              </div>
              <button type="button" onClick={awardCompletion} className="bg-[#f5b700] text-[#001f3f] font-bold px-6 py-3 rounded-xl text-sm min-h-[44px]">
                Save Cell Observation (+15 Stars)
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ECOSYSTEM SANDBOX */}
      {game.slug === "ecosystem-sandbox" && (
        <div className="bg-white border border-[#e5dec9] rounded-2xl p-6 space-y-5">
          <div className="flex flex-wrap justify-between items-center gap-3">
            <div>
              <h2 className="text-lg font-bold text-[#001f3f]">Island Under Glass: Predator-Prey Dynamics</h2>
              <p className="text-xs text-slate-600">Grass: {grass}% | Rabbits: {rabbits} | Foxes: {foxes}</p>
            </div>
            <button type="button" onClick={stepEcosystem} className="bg-[#001f3f] text-white font-bold px-4 py-2.5 rounded-xl text-sm min-h-[44px]">
              Advance 1 Season
            </button>
          </div>

          <svg viewBox="0 0 540 160" className="w-full h-44 bg-[#fffff0] rounded-xl border border-[#e5dec9]" role="img" aria-label="Ecosystem population trend">
            <polyline fill="none" stroke="#15803d" strokeWidth="3" points={ecoHistory.map((d, i) => `${i * 45 + 15},${145 - d.g * 1.2}`).join(" ")} />
            <polyline fill="none" stroke="#d97706" strokeWidth="3" points={ecoHistory.map((d, i) => `${i * 45 + 15},${145 - d.r * 1.2}`).join(" ")} />
            <polyline fill="none" stroke="#001f3f" strokeWidth="3" points={ecoHistory.map((d, i) => `${i * 45 + 15},${145 - d.f * 2.5}`).join(" ")} />
          </svg>
          <div className="flex flex-wrap gap-4 text-xs font-bold">
            <span className="text-emerald-800">Green Line: Grass</span>
            <span className="text-[#92400e]">Amber Line: Rabbits</span>
            <span className="text-[#001f3f]">Navy Line: Foxes</span>
          </div>

          <button type="button" onClick={awardCompletion} className="bg-[#f5b700] text-[#001f3f] font-bold px-6 py-3 rounded-xl text-sm min-h-[44px]">
            Record Balance Report (+15 Stars)
          </button>
        </div>
      )}

      {/* CHEMISTRY LAB / SANDBOX */}
      {(game.slug === "chemlab" || game.slug === "chemistry-sandbox") && (
        <div className="bg-white border border-[#e5dec9] rounded-2xl p-6 space-y-5">
          <div className="flex flex-wrap justify-between items-center gap-3">
            <h2 className="text-lg font-bold text-[#001f3f]">
              {chemLang === "ES"
                ? "Laboratorio de Quimica y pH"
                : chemLang === "HI"
                ? "Chemistry Lab & pH (Hindi Terms)"
                : chemLang === "FR"
                ? "Laboratoire de Chimie et pH"
                : "Acid-Base Reaction & pH Bench"}
            </h2>
            <div className="flex gap-1.5">
              {(["EN", "ES", "HI", "FR"] as const).map((l) => (
                <button
                  key={l}
                  type="button"
                  onClick={() => setChemLang(l)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold ${
                    chemLang === l ? "bg-[#001f3f] text-white" : "bg-[#faf7e8] text-[#001f3f] border border-[#e5dec9]"
                  }`}
                >
                  {l}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="reagent-a" className="block text-xs font-bold text-[#001f3f] mb-1">Reagent A (Acid / Neutral)</label>
              <select
                id="reagent-a"
                value={reagentA}
                onChange={(e) => setReagentA(e.target.value as typeof reagentA)}
                className="w-full px-3 py-2.5 rounded-lg border border-slate-300 bg-white text-sm"
              >
                <option value="Vinegar">Vinegar (Acetic Acid)</option>
                <option value="Lemon">Lemon Juice (Citric Acid)</option>
                <option value="Pure Water">Pure Water</option>
              </select>
            </div>
            <div>
              <label htmlFor="reagent-b" className="block text-xs font-bold text-[#001f3f] mb-1">Reagent B (Base / Neutral)</label>
              <select
                id="reagent-b"
                value={reagentB}
                onChange={(e) => setReagentB(e.target.value as typeof reagentB)}
                className="w-full px-3 py-2.5 rounded-lg border border-slate-300 bg-white text-sm"
              >
                <option value="Baking Soda">Baking Soda (Sodium Bicarbonate)</option>
                <option value="Soap">Soap Solution (Alkaline)</option>
                <option value="Pure Water">Pure Water</option>
              </select>
            </div>
          </div>

          <div className="bg-[#faf7e8] p-5 rounded-xl border border-[#e5dec9] space-y-2">
            <div className="text-base font-bold text-[#001f3f]">
              Measured Mixture pH: <span className="text-[#92400e]">{mixPh.toFixed(1)}</span> (
              {mixPh < 6.5 ? "Acidic" : mixPh > 7.5 ? "Alkaline / Basic" : "Neutral"})
            </div>
            <p className="text-sm text-slate-700">
              {reagentA === "Vinegar" && reagentB === "Baking Soda"
                ? "Observation: Fizzing CO2 bubbles! Acid + carbonate neutralizes toward salt + water + CO2 gas."
                : "Observation: Universal indicator shifts color smoothly along the 0 to 14 pH scale."}
            </p>
          </div>

          <button type="button" onClick={awardCompletion} className="bg-[#f5b700] text-[#001f3f] font-bold px-6 py-3 rounded-xl text-sm min-h-[44px]">
            Log Chemistry Run (+15 Stars)
          </button>
        </div>
      )}
    </div>
  );
}
