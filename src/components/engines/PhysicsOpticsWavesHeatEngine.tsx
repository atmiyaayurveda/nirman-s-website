"use client";

import React, { useEffect, useState } from "react";
import type { GameCatalogItem } from "@/data/gamesCatalog";
import { useNirmaan } from "@/lib/nirmaanStore";

export function PhysicsOpticsWavesHeatEngine({ game }: { game: GameCatalogItem }) {
  const { recordGameCompletion, speakText } = useNirmaan();
  const [completedBanner, setCompletedBanner] = useState(false);

  // Physics Lab state
  const [activeLabIndex, setActiveLabIndex] = useState(0);
  const [spanishMode, setSpanishMode] = useState(false);
  const [showRefBook, setShowRefBook] = useState(false);
  const [pendulumLen, setPendulumLen] = useState(1.0);
  const [rampAngle, setRampAngle] = useState(25);
  const [dataRows, setDataRows] = useState<{ label: string; input: string; output: string }[]>([]);

  // Waves state
  const [freq, setFreq] = useState(220);
  const [amp, setAmp] = useState(40);
  const [waveTarget, setWaveTarget] = useState(440);

  // Heat state
  const [material, setMaterial] = useState<"Ice" | "Water" | "Wax" | "Foam">("Ice");
  const [heatPower, setHeatPower] = useState(50);
  const [tempC, setTempC] = useState(-10);
  const [tempHistory, setTempHistory] = useState<number[]>([-10]);

  // Light state
  const [mirrorAngle, setMirrorAngle] = useState(45);
  const [prismOn, setPrismOn] = useState(false);
  const [lighthouseLevel, setLighthouseLevel] = useState(1);

  // Mechanics / Pirate Cannons state
  const [launchSpeed, setLaunchSpeed] = useState(24);
  const [launchAngle, setLaunchAngle] = useState(45);
  const [gravityName, setGravityName] = useState<"Earth" | "Moon" | "Mars">("Earth");
  const [targetDistance, setTargetDistance] = useState(55);
  const [cannonResult, setCannonResult] = useState<string>("");

  // Geometry Sandbox state
  const [geoBase, setGeoBase] = useState(4);
  const [geoHeight, setGeoHeight] = useState(3);
  const [polySides, setPolySides] = useState(5);

  const gravityVal = gravityName === "Earth" ? 9.8 : gravityName === "Moon" ? 1.62 : 3.72;
  const rad = (launchAngle * Math.PI) / 180;
  const projectileRange = Math.round(((launchSpeed * launchSpeed * Math.sin(2 * rad)) / gravityVal) * 10) / 10;
  const maxHeight = Math.round(((launchSpeed * launchSpeed * Math.sin(rad) * Math.sin(rad)) / (2 * gravityVal)) * 10) / 10;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setShowRefBook(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const finishActivity = () => {
    recordGameCompletion(game.slug, 15);
    setCompletedBanner(true);
  };

  // Waves tone helper (triggered only on user click)
  const playTone = () => {
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.frequency.value = freq;
      osc.type = "sine";
      gain.gain.value = Math.min(0.25, amp / 250);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.35);
    } catch {
      // Ignore Web Audio errors in headless environments
    }
  };

  // Heat simulation step
  const stepHeat = () => {
    setTempC((prev) => {
      let next = prev;
      const delta = (heatPower - 30) * 0.35;
      const insulationFactor = material === "Foam" ? 0.25 : material === "Wax" ? 0.7 : 1;
      // Phase plateau near 0 C for Ice
      if (material === "Ice" && prev >= -1 && prev <= 2 && delta > 0) {
        next = prev + 0.6;
      } else {
        next = Math.max(-25, Math.min(120, Math.round((prev + delta * insulationFactor) * 10) / 10));
      }
      setTempHistory((h) => [...h.slice(-14), next]);
      return next;
    });
  };

  // Fire Pirate Cannon
  const fireCannon = () => {
    const diff = Math.abs(projectileRange - targetDistance);
    if (diff <= 4.5) {
      setCannonResult(`Direct hit! Landing at ${projectileRange}m struck the ${targetDistance}m target.`);
      recordGameCompletion(game.slug, 10);
    } else if (projectileRange < targetDistance) {
      setCannonResult(`Short shot (${projectileRange}m vs ${targetDistance}m target). Raise speed or move closer to 45 deg.`);
    } else {
      setCannonResult(`Overshot (${projectileRange}m vs ${targetDistance}m target). Lower launch speed or change angle.`);
    }
  };

  // Optics hit check (Lighthouse Keeper)
  const targetMirrorAngle = lighthouseLevel === 1 ? 45 : lighthouseLevel === 2 ? 35 : 55;
  const beamHitsShip = Math.abs(mirrorAngle - targetMirrorAngle) <= 4;

  // Physics Lab period
  const pendulumPeriod = Math.round(2 * Math.PI * Math.sqrt(pendulumLen / 9.81) * 100) / 100;
  const rampAccel = Math.round(9.81 * Math.sin((rampAngle * Math.PI) / 180) * 100) / 100;

  return (
    <div className="space-y-6">
      {completedBanner && (
        <div role="status" className="bg-emerald-50 border border-emerald-300 text-emerald-900 p-4 rounded-xl text-sm font-semibold flex flex-wrap justify-between items-center gap-2">
          <span>Recorded completion for {game.title} and added 15 stars to your active child profile.</span>
          <button type="button" onClick={() => setCompletedBanner(false)} className="underline text-xs font-bold">
            Dismiss
          </button>
        </div>
      )}

      {/* PHYSICS LAB */}
      {game.slug === "physics-lab" && (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 bg-[#faf7e8] p-4 rounded-xl border border-[#e5dec9]">
            <div className="flex flex-wrap gap-2">
              {["Pendulum Period", "Inclined Ramp", "Spring Hooke's Law"].map((labName, i) => (
                <button
                  key={labName}
                  type="button"
                  onClick={() => setActiveLabIndex(i)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-bold min-h-[40px] ${
                    activeLabIndex === i ? "bg-[#001f3f] text-white" : "bg-white text-[#001f3f] border border-[#e5dec9]"
                  }`}
                >
                  Lab {i + 1}: {labName}
                </button>
              ))}
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setSpanishMode((v) => !v)}
                className="px-3 py-2 rounded-lg text-xs font-bold bg-white border border-[#001f3f] text-[#001f3f] min-h-[40px]"
              >
                {spanishMode ? "Modo: Espanol" : "Language: English"}
              </button>
              <button
                type="button"
                onClick={() => setShowRefBook(true)}
                className="px-3 py-2 rounded-lg text-xs font-bold bg-[#f5b700] text-[#001f3f] min-h-[40px]"
              >
                Pop-up Textbook
              </button>
              <button
                type="button"
                onClick={() =>
                  speakText(
                    activeLabIndex === 0
                      ? `Pendulum string length is ${pendulumLen} meters. Swing period is ${pendulumPeriod} seconds.`
                      : `Ramp angle is ${rampAngle} degrees. Downhill acceleration is ${rampAccel} meters per second squared.`
                  )
                }
                className="px-3 py-2 rounded-lg text-xs font-bold bg-[#001f3f] text-white min-h-[40px]"
              >
                Read Aloud
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 bg-white border border-[#e5dec9] rounded-2xl p-5 space-y-4">
              <h2 className="text-lg font-bold text-[#001f3f]">
                {activeLabIndex === 0
                  ? spanishMode
                    ? "Laboratorio 1: Periodo del Pendulo"
                    : "Lab 1: Simple Pendulum Bench"
                  : activeLabIndex === 1
                  ? spanishMode
                    ? "Laboratorio 2: Rampa Inclinada"
                    : "Lab 2: Inclined Ramp Acceleration"
                  : spanishMode
                  ? "Laboratorio 3: Ley de Hooke"
                  : "Lab 3: Hooke's Law Spring Stretch"}
              </h2>

              <svg viewBox="0 0 420 200" className="w-full h-52 bg-[#fffff0] rounded-xl border border-[#e5dec9]" role="img" aria-label="Physics lab visual diagram">
                {activeLabIndex === 0 ? (
                  <>
                    <line x1="60" y1="20" x2="360" y2="20" stroke="#001f3f" strokeWidth="6" strokeLinecap="round" />
                    <line x1="210" y1="20" x2={210 + 45} y2={25 + pendulumLen * 62} stroke="#475569" strokeWidth="3" />
                    <circle cx={210 + 45} cy={25 + pendulumLen * 62} r="16" fill="#f5b700" stroke="#001f3f" strokeWidth="3" />
                    <text x="20" y="180" fill="#001f3f" fontSize="13" fontWeight="bold">
                      Length L = {pendulumLen.toFixed(2)} m | Period T = {pendulumPeriod} s
                    </text>
                  </>
                ) : (
                  <>
                    <polygon
                      points={`50,165 360,165 360,${165 - Math.min(130, rampAngle * 2.4)}`}
                      fill="#faf7e8"
                      stroke="#001f3f"
                      strokeWidth="3"
                    />
                    <rect x="260" y={135 - Math.min(95, rampAngle * 1.7)} width="32" height="20" rx="4" fill="#f5b700" stroke="#001f3f" strokeWidth="2.5" />
                    <text x="20" y="188" fill="#001f3f" fontSize="13" fontWeight="bold">
                      Angle = {rampAngle} deg | Acceleration = {rampAccel} m/s^2
                    </text>
                  </>
                )}
              </svg>

              <div className="space-y-2">
                {activeLabIndex === 0 ? (
                  <div>
                    <label htmlFor="pendulum-len" className="block text-sm font-bold text-[#001f3f] mb-1">
                      {spanishMode ? "Longitud de la cuerda" : "String Length (meters)"}: {pendulumLen.toFixed(2)} m
                    </label>
                    <input
                      id="pendulum-len"
                      type="range"
                      min="0.4"
                      max="2.2"
                      step="0.1"
                      value={pendulumLen}
                      onChange={(e) => setPendulumLen(Number(e.target.value))}
                      className="w-full"
                    />
                  </div>
                ) : (
                  <div>
                    <label htmlFor="ramp-angle" className="block text-sm font-bold text-[#001f3f] mb-1">
                      {spanishMode ? "Angulo de la rampa" : "Ramp Angle (degrees)"}: {rampAngle} deg
                    </label>
                    <input
                      id="ramp-angle"
                      type="range"
                      min="5"
                      max="55"
                      step="5"
                      value={rampAngle}
                      onChange={(e) => setRampAngle(Number(e.target.value))}
                      className="w-full"
                    />
                  </div>
                )}

                <div className="flex flex-wrap gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() =>
                      setDataRows((rows) => [
                        ...rows,
                        activeLabIndex === 0
                          ? { label: "Pendulum", input: `${pendulumLen.toFixed(2)} m`, output: `${pendulumPeriod} s` }
                          : { label: "Ramp", input: `${rampAngle} deg`, output: `${rampAccel} m/s^2` },
                      ])
                    }
                    className="bg-[#001f3f] text-white font-bold px-4 py-2.5 rounded-xl text-sm min-h-[44px]"
                  >
                    Record Trial to Table
                  </button>
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="border border-[#001f3f] text-[#001f3f] font-bold px-4 py-2.5 rounded-xl text-sm min-h-[44px]"
                  >
                    Print Lab Report
                  </button>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 bg-white border border-[#e5dec9] rounded-2xl p-5 space-y-4">
              <h3 className="text-base font-bold text-[#001f3f]">Live Observation Data Table</h3>
              {dataRows.length === 0 ? (
                <p className="text-sm text-slate-600 bg-[#fffff0] p-4 rounded-xl border border-[#e5dec9]">
                  No trials recorded yet. Adjust the slider and click &quot;Record Trial to Table&quot; to log measurements.
                </p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm text-left border-collapse">
                    <thead>
                      <tr className="border-b border-[#e5dec9] text-xs text-[#92400e]">
                        <th className="py-2 pr-2">#</th>
                        <th className="py-2 pr-2">Lab</th>
                        <th className="py-2 pr-2">Input</th>
                        <th className="py-2">Measured</th>
                      </tr>
                    </thead>
                    <tbody>
                      {dataRows.map((row, idx) => (
                        <tr key={idx} className="border-b border-slate-100">
                          <td className="py-2 pr-2 font-bold">{idx + 1}</td>
                          <td className="py-2 pr-2">{row.label}</td>
                          <td className="py-2 pr-2">{row.input}</td>
                          <td className="py-2 font-bold text-[#001f3f]">{row.output}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
              <button
                type="button"
                onClick={finishActivity}
                className="w-full bg-[#f5b700] hover:bg-amber-300 text-[#001f3f] font-bold py-3 rounded-xl text-sm min-h-[44px]"
              >
                Complete Lab (+15 Stars)
              </button>
            </div>
          </div>

          {showRefBook && (
            <div role="dialog" aria-modal="true" aria-label="Physics Lab Reference Guide" className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
              <div className="bg-white max-w-lg w-full rounded-2xl border-2 border-[#001f3f] p-6 space-y-4 shadow-2xl">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-xl font-bold text-[#001f3f]">Pop-Up Physics Reference</h3>
                  <button type="button" onClick={() => setShowRefBook(false)} className="px-3 py-1.5 rounded-lg bg-slate-100 font-bold text-sm">
                    Close
                  </button>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed">
                  <strong>Pendulum Period:</strong> T = 2 * pi * sqrt(L / g). Notice mass does not change swing time, only string length L and gravity g.
                </p>
                <p className="text-sm text-slate-700 leading-relaxed">
                  <strong>Inclined Ramp:</strong> Downhill acceleration a = g * sin(theta). Steeper angles raise acceleration cleanly toward free fall.
                </p>
              </div>
            </div>
          )}
        </div>
      )}

      {/* WAVES & SOUND SANDBOX */}
      {game.slug === "waves-sandbox" && (
        <div className="bg-white border border-[#e5dec9] rounded-2xl p-6 space-y-5">
          <div className="flex flex-wrap justify-between items-center gap-3">
            <h2 className="text-lg font-bold text-[#001f3f]">Acoustic Wave &amp; Resonance Bench</h2>
            <div className="text-xs font-bold bg-[#faf7e8] text-[#92400e] px-3 py-1.5 rounded-lg border border-[#e5dec9]">
              Challenge: Tune Frequency to {waveTarget} Hz
            </div>
          </div>

          <svg viewBox="0 0 600 180" className="w-full h-48 bg-[#001f3f] rounded-xl" role="img" aria-label="Live sine wave graph">
            <line x1="0" y1="90" x2="600" y2="90" stroke="#334155" strokeDasharray="4 4" />
            <polyline
              fill="none"
              stroke="#f5b700"
              strokeWidth="3.5"
              points={Array.from({ length: 121 }, (_, i) => {
                const x = i * 5;
                const cycles = (freq / 110) * 2;
                const y = 90 + Math.sin((i / 120) * Math.PI * 2 * cycles) * (amp * 0.9);
                return `${x},${y.toFixed(1)}`;
              }).join(" ")}
            />
          </svg>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="wave-freq" className="block text-sm font-bold text-[#001f3f] mb-1">
                Frequency (Pitch): {freq} Hz (Wavelength: {(340 / freq).toFixed(2)} m)
              </label>
              <input id="wave-freq" type="range" min="110" max="660" step="10" value={freq} onChange={(e) => setFreq(Number(e.target.value))} className="w-full" />
            </div>
            <div>
              <label htmlFor="wave-amp" className="block text-sm font-bold text-[#001f3f] mb-1">
                Amplitude (Loudness): {amp}%
              </label>
              <input id="wave-amp" type="range" min="10" max="75" step="5" value={amp} onChange={(e) => setAmp(Number(e.target.value))} className="w-full" />
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <button type="button" onClick={playTone} className="bg-[#001f3f] text-white font-bold px-5 py-2.5 rounded-xl text-sm min-h-[44px]">
              Play Tone ({freq} Hz)
            </button>
            <button
              type="button"
              onClick={() => {
                if (Math.abs(freq - waveTarget) <= 10) {
                  setWaveTarget((t) => (t === 440 ? 330 : 520));
                  finishActivity();
                }
              }}
              className="bg-[#f5b700] text-[#001f3f] font-bold px-5 py-2.5 rounded-xl text-sm min-h-[44px]"
            >
              {Math.abs(freq - waveTarget) <= 10 ? "Resonance Match! Claim +15 Stars" : `Tune closer to ${waveTarget} Hz`}
            </button>
          </div>
        </div>
      )}

      {/* HEAT SANDBOX */}
      {game.slug === "heat-sandbox" && (
        <div className="bg-white border border-[#e5dec9] rounded-2xl p-6 space-y-5">
          <div className="flex flex-wrap justify-between items-center gap-3">
            <h2 className="text-lg font-bold text-[#001f3f]">Thermal Energy &amp; Insulation Chamber</h2>
            <div className="text-sm font-bold text-[#001f3f]">
              Current Temp: <span className="text-[#92400e]">{tempC} deg C</span> (
              {tempC <= 0 ? "Solid" : tempC < 100 ? "Liquid / Warm" : "Boiling Vapor"})
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {(["Ice", "Water", "Wax", "Foam"] as const).map((mat) => (
              <button
                key={mat}
                type="button"
                onClick={() => {
                  setMaterial(mat);
                  setTempC(mat === "Ice" ? -10 : 22);
                  setTempHistory([mat === "Ice" ? -10 : 22]);
                }}
                className={`px-4 py-2 rounded-lg text-xs font-bold min-h-[40px] ${
                  material === mat ? "bg-[#001f3f] text-white" : "bg-[#faf7e8] text-[#001f3f] border border-[#e5dec9]"
                }`}
              >
                Material: {mat}
              </button>
            ))}
          </div>

          <svg viewBox="0 0 500 150" className="w-full h-40 bg-[#fffff0] rounded-xl border border-[#e5dec9]" role="img" aria-label="Temperature curve graph">
            <line x1="0" y1="115" x2="500" y2="115" stroke="#94a3b8" strokeDasharray="4 4" />
            <polyline
              fill="none"
              stroke="#001f3f"
              strokeWidth="3"
              points={tempHistory
                .map((val, i) => `${i * 34 + 15},${Math.max(12, 130 - (val + 25) * 0.85)}`)
                .join(" ")}
            />
          </svg>

          <div>
            <label htmlFor="heat-power" className="block text-sm font-bold text-[#001f3f] mb-1">
              Burner / Cooling Power: {heatPower}% (30% is room equilibrium)
            </label>
            <input id="heat-power" type="range" min="0" max="100" step="5" value={heatPower} onChange={(e) => setHeatPower(Number(e.target.value))} className="w-full" />
          </div>

          <div className="flex flex-wrap gap-3">
            <button type="button" onClick={stepHeat} className="bg-[#001f3f] text-white font-bold px-5 py-2.5 rounded-xl text-sm min-h-[44px]">
              Advance 10 Seconds
            </button>
            <button type="button" onClick={finishActivity} className="bg-[#f5b700] text-[#001f3f] font-bold px-5 py-2.5 rounded-xl text-sm min-h-[44px]">
              Finish Thermal Test (+15 Stars)
            </button>
          </div>
        </div>
      )}

      {/* LIGHT SANDBOX + LIGHTHOUSE KEEPER */}
      {game.slug === "light-sandbox" && (
        <div className="bg-white border border-[#e5dec9] rounded-2xl p-6 space-y-5">
          <div className="flex flex-wrap justify-between items-center gap-3">
            <div>
              <h2 className="text-lg font-bold text-[#001f3f]">Optics Bench &amp; Lighthouse Keeper (Level {lighthouseLevel})</h2>
              <p className="text-xs text-slate-600">Align the mirror angle so the reflected ray strikes the harbor ship beacon.</p>
            </div>
            <button
              type="button"
              onClick={() => setPrismOn((v) => !v)}
              className="px-4 py-2 rounded-lg text-xs font-bold bg-[#faf7e8] border border-[#001f3f] text-[#001f3f] min-h-[40px]"
            >
              Prism Dispersion: {prismOn ? "On" : "Off"}
            </button>
          </div>

          <svg viewBox="0 0 560 220" className="w-full h-56 bg-[#001f3f] rounded-xl" role="img" aria-label="Laser mirror optics simulation">
            {/* Laser Source */}
            <rect x="25" y="95" width="45" height="30" rx="6" fill="#f5b700" />
            <line x1="70" y1="110" x2="260" y2="110" stroke="#fde047" strokeWidth="4" />
            {/* Mirror */}
            <line
              x1={260 - Math.cos(((90 - mirrorAngle) * Math.PI) / 180) * 38}
              y1={110 - Math.sin(((90 - mirrorAngle) * Math.PI) / 180) * 38}
              x2={260 + Math.cos(((90 - mirrorAngle) * Math.PI) / 180) * 38}
              y2={110 + Math.sin(((90 - mirrorAngle) * Math.PI) / 180) * 38}
              stroke="#93c5fd"
              strokeWidth="6"
              strokeLinecap="round"
            />
            {/* Reflected Ray */}
            <line
              x1="260"
              y1="110"
              x2={260 + Math.cos((((90 - mirrorAngle * 2) * Math.PI) / 180)) * 240}
              y2={110 - Math.sin((((90 - mirrorAngle * 2) * Math.PI) / 180)) * 240}
              stroke={prismOn ? "#fb7185" : "#fde047"}
              strokeWidth="3.5"
            />
            {/* Target Ship Beacon */}
            <circle
              cx={260 + Math.cos((((90 - targetMirrorAngle * 2) * Math.PI) / 180)) * 180}
              cy={110 - Math.sin((((90 - targetMirrorAngle * 2) * Math.PI) / 180)) * 180}
              r="16"
              fill={beamHitsShip ? "#34d399" : "#ffffff"}
              stroke="#f5b700"
              strokeWidth="3"
            />
            <text x="20" y="202" fill="#e2e8f0" fontSize="13">
              Mirror Angle: {mirrorAngle} deg | {beamHitsShip ? "Beacon Lit! Harbor Safe." : "Adjust mirror to hit white circle."}
            </text>
          </svg>

          <div>
            <label htmlFor="mirror-angle" className="block text-sm font-bold text-[#001f3f] mb-1">
              Mirror Angle: {mirrorAngle} degrees
            </label>
            <input id="mirror-angle" type="range" min="15" max="75" step="1" value={mirrorAngle} onChange={(e) => setMirrorAngle(Number(e.target.value))} className="w-full" />
          </div>

          <div className="flex flex-wrap gap-3">
            {beamHitsShip && (
              <button
                type="button"
                onClick={() => {
                  setLighthouseLevel((l) => (l >= 3 ? 1 : l + 1));
                  finishActivity();
                }}
                className="bg-[#f5b700] text-[#001f3f] font-bold px-5 py-2.5 rounded-xl text-sm min-h-[44px]"
              >
                Save Lighthouse Mission (+15 Stars)
              </button>
            )}
          </div>
        </div>
      )}

      {/* MECHANICS SANDBOX + PIRATE CANNONS */}
      {game.slug === "mechanics-sandbox" && (
        <div className="bg-white border border-[#e5dec9] rounded-2xl p-6 space-y-5">
          <div className="flex flex-wrap justify-between items-center gap-3">
            <div>
              <h2 className="text-lg font-bold text-[#001f3f]">Mechanics &amp; Pirate Cannons Trajectory</h2>
              <p className="text-xs text-slate-600">Target floating crate at {targetDistance} m. Gravity: {gravityName} ({gravityVal} m/s^2).</p>
            </div>
            <div className="flex gap-2">
              {(["Earth", "Moon", "Mars"] as const).map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => setGravityName(g)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold min-h-[38px] ${
                    gravityName === g ? "bg-[#001f3f] text-white" : "bg-[#faf7e8] text-[#001f3f] border border-[#e5dec9]"
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>

          <svg viewBox="0 0 600 220" className="w-full h-52 bg-[#fffff0] rounded-xl border border-[#e5dec9]" role="img" aria-label="Projectile parabola trajectory">
            <line x1="20" y1="190" x2="580" y2="190" stroke="#001f3f" strokeWidth="3" />
            <polyline
              fill="none"
              stroke="#001f3f"
              strokeWidth="3"
              strokeDasharray="6 4"
              points={Array.from({ length: 25 }, (_, i) => {
                const frac = i / 24;
                const xDist = frac * Math.min(115, projectileRange);
                const px = 40 + xDist * 4.5;
                const py = 190 - 4 * maxHeight * 2.2 * frac * (1 - frac);
                return `${px.toFixed(1)},${Math.max(15, py).toFixed(1)}`;
              }).join(" ")}
            />
            <rect x={40 + targetDistance * 4.5 - 12} y="168" width="24" height="22" rx="4" fill="#f5b700" stroke="#001f3f" strokeWidth="2.5" />
            <circle cx="40" cy="182" r="10" fill="#001f3f" />
          </svg>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="mech-speed" className="block text-sm font-bold text-[#001f3f] mb-1">
                Launch Speed: {launchSpeed} m/s
              </label>
              <input id="mech-speed" type="range" min="8" max="40" step="1" value={launchSpeed} onChange={(e) => setLaunchSpeed(Number(e.target.value))} className="w-full" />
            </div>
            <div>
              <label htmlFor="mech-angle" className="block text-sm font-bold text-[#001f3f] mb-1">
                Launch Angle: {launchAngle} deg (Est. Range: {projectileRange} m, Peak: {maxHeight} m)
              </label>
              <input id="mech-angle" type="range" min="15" max="75" step="1" value={launchAngle} onChange={(e) => setLaunchAngle(Number(e.target.value))} className="w-full" />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button type="button" onClick={fireCannon} className="bg-[#001f3f] text-white font-bold px-5 py-2.5 rounded-xl text-sm min-h-[44px]">
              Fire Test Shot
            </button>
            <button
              type="button"
              onClick={() => {
                setTargetDistance((d) => (d === 55 ? 72 : d === 72 ? 38 : 55));
                setCannonResult("");
              }}
              className="border border-[#001f3f] text-[#001f3f] font-bold px-4 py-2.5 rounded-xl text-sm min-h-[44px]"
            >
              Next Target Distance
            </button>
          </div>
          {cannonResult && <p className="text-sm font-semibold text-[#001f3f] bg-[#faf7e8] p-3 rounded-xl border border-[#e5dec9]">{cannonResult}</p>}
        </div>
      )}

      {game.slug === "geometry-sandbox" && (
        <div className="bg-white border-2 border-[#001f3f] rounded-2xl p-6 space-y-5">
          <div className="flex flex-wrap justify-between items-center gap-3">
            <h2 className="font-display text-xl font-bold text-[#001f3f]">
              Geometry Sandbox: Right Triangles &amp; Polygons
            </h2>
            <span className="text-xs font-extrabold bg-[#faf7e8] border border-[#e5dec9] text-[#92400e] px-3 py-1.5 rounded-lg">
              Pythagorean c = {Math.hypot(geoBase, geoHeight).toFixed(2)} units | Area = {(0.5 * geoBase * geoHeight).toFixed(1)} sq units
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
            <svg viewBox="0 0 340 240" className="w-full h-56 bg-[#fffff0] rounded-xl border border-[#e5dec9]" role="img" aria-label="Right triangle and Pythagorean geometry diagram">
              <line x1="60" y1="190" x2={60 + geoBase * 22} y2="190" stroke="#001f3f" strokeWidth="4" />
              <line x1="60" y1="190" x2="60" y2={190 - geoHeight * 22} stroke="#92400e" strokeWidth="4" />
              <line x1="60" y1={190 - geoHeight * 22} x2={60 + geoBase * 22} y2="190" stroke="#15803d" strokeWidth="4" />
              <polygon
                points={`60,190 ${60 + geoBase * 22},190 60,${190 - geoHeight * 22}`}
                fill="rgba(245, 183, 0, 0.25)"
              />
              <rect x="60" y="176" width="14" height="14" fill="none" stroke="#001f3f" strokeWidth="2" />
              <text x="170" y="218" textAnchor="middle" fontSize="13" fontWeight="bold" fill="#001f3f">
                a^2 ({geoBase * geoBase}) + b^2 ({geoHeight * geoHeight}) = c^2 ({geoBase * geoBase + geoHeight * geoHeight})
              </text>
            </svg>

            <div className="space-y-4">
              <div>
                <label htmlFor="geo-base" className="block text-sm font-bold text-[#001f3f] mb-1">
                  Triangle Base (a): {geoBase} units
                </label>
                <input id="geo-base" type="range" min="2" max="10" value={geoBase} onChange={(e) => setGeoBase(Number(e.target.value))} className="w-full" />
              </div>
              <div>
                <label htmlFor="geo-height" className="block text-sm font-bold text-[#001f3f] mb-1">
                  Triangle Height (b): {geoHeight} units
                </label>
                <input id="geo-height" type="range" min="2" max="7" value={geoHeight} onChange={(e) => setGeoHeight(Number(e.target.value))} className="w-full" />
              </div>
              <div>
                <label htmlFor="geo-poly" className="block text-sm font-bold text-[#001f3f] mb-1">
                  Regular Polygon Sides: {polySides} (Interior sum: {(polySides - 2) * 180} deg)
                </label>
                <input id="geo-poly" type="range" min="3" max="10" value={polySides} onChange={(e) => setPolySides(Number(e.target.value))} className="w-full" />
              </div>
              <button
                type="button"
                onClick={() => {
                  recordGameCompletion(game.slug, 15);
                  setCompletedBanner(true);
                }}
                className="bg-[#f5b700] text-[#001f3f] font-bold px-6 py-3 rounded-xl text-sm min-h-[44px]"
              >
                Save Geometry Exploration (+15 Stars)
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
