"use client";

import React, { useState } from "react";
import type { GameCatalogItem } from "@/data/gamesCatalog";
import { useNirmaan } from "@/lib/nirmaanStore";
import { CircuitSandboxPro } from "./CircuitSandboxPro";

export function CircuitMagnetEngine({ game }: { game: GameCatalogItem }) {
  const { recordGameCompletion } = useNirmaan();
  const [savedNotice, setSavedNotice] = useState(false);

  // Circuit state
  const [voltage, setVoltage] = useState(9);
  const [resistance, setResistance] = useState(18);
  const [circuitType, setCircuitType] = useState<"series" | "parallel">("series");
  const [switchClosed, setSwitchClosed] = useState(true);
  const [bulb2Removed, setBulb2Removed] = useState(false);

  // Magnet state
  const [coilTurns, setCoilTurns] = useState(20);
  const [polarityReversed, setPolarityReversed] = useState(false);
  const [prediction, setPrediction] = useState<string>("");

  // Home Wiring (Little Electrical Engineer)
  const [rooms, setRooms] = useState([
    { name: "Study Desk Lamp", amps: 1.5, wired: true },
    { name: "Hallway Ceiling Light", amps: 1.0, wired: false },
    { name: "Kitchen Mixer", amps: 6.5, wired: false },
    { name: "Bedroom Fan", amps: 2.0, wired: false },
  ]);

  const effectiveOpen = !switchClosed || (circuitType === "series" && bulb2Removed);
  const currentAmps = effectiveOpen ? 0 : Math.round((voltage / Math.max(1, resistance)) * 100) / 100;
  const boltsLifted = Math.round((coilTurns * voltage) / 30);
  const totalHomeAmps = rooms.reduce((sum, r) => (r.wired ? sum + r.amps : sum), 0);

  const isMagnet = game.slug.includes("magnet");
  const isHome = game.slug === "electrical-engineer";
  const isSandboxPro = game.slug === "circuit-sandbox" || game.slug === "circuit-basics";

  if (isSandboxPro) {
    return <CircuitSandboxPro game={game} />;
  }

  const claimStars = () => {
    recordGameCompletion(game.slug, 15);
    setSavedNotice(true);
  };

  return (
    <div className="space-y-6">
      {savedNotice && (
        <div role="status" className="bg-emerald-50 border border-emerald-300 text-emerald-900 p-4 rounded-xl text-sm font-semibold">
          Completed {game.title} and awarded 15 stars to your Planner!
        </div>
      )}

      {isHome ? (
        <div className="bg-white border border-[#e5dec9] rounded-2xl p-6 space-y-5">
          <div className="flex flex-wrap justify-between items-center gap-3">
            <div>
              <h2 className="text-lg font-bold text-[#001f3f]">House Wiring &amp; 15A Breaker Safety Bench</h2>
              <p className="text-xs text-slate-600">Wire every room safely while keeping total circuit load below 15 Amps.</p>
            </div>
            <div className="px-4 py-2 rounded-xl bg-[#faf7e8] border border-[#e5dec9] text-sm font-bold text-[#001f3f]">
              Breaker Load: {totalHomeAmps.toFixed(1)} A / 15.0 A
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {rooms.map((room, idx) => (
              <div
                key={room.name}
                className={`p-4 rounded-xl border flex items-center justify-between gap-3 ${
                  room.wired ? "bg-[#001f3f] text-white border-[#001f3f]" : "bg-[#fffff0] text-[#001f3f] border-[#e5dec9]"
                }`}
              >
                <div>
                  <div className="font-bold text-sm">{room.name}</div>
                  <div className={`text-xs ${room.wired ? "text-[#f5b700]" : "text-slate-600"}`}>
                    Load: {room.amps} A | Status: {room.wired ? "Wired & Tested" : "Needs Wiring"}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setRooms((prev) =>
                      prev.map((r, i) => (i === idx ? { ...r, wired: !r.wired } : r))
                    )
                  }
                  className={`px-3.5 py-2 rounded-lg text-xs font-bold min-h-[40px] ${
                    room.wired ? "bg-[#f5b700] text-[#001f3f]" : "bg-[#001f3f] text-white"
                  }`}
                >
                  {room.wired ? "Disconnect" : "Wire Room"}
                </button>
              </div>
            ))}
          </div>

          <button
            type="button"
            disabled={!rooms.every((r) => r.wired) || totalHomeAmps > 15}
            onClick={claimStars}
            className="bg-[#f5b700] disabled:bg-slate-200 disabled:text-slate-500 text-[#001f3f] font-bold px-6 py-3 rounded-xl text-sm min-h-[44px]"
          >
            {rooms.every((r) => r.wired) ? "Pass 4-Room Safety Inspection (+15 Stars)" : "Wire all 4 rooms to pass inspection"}
          </button>
        </div>
      ) : isMagnet ? (
        <div className="bg-white border border-[#e5dec9] rounded-2xl p-6 space-y-5">
          <div className="flex flex-wrap justify-between items-center gap-3">
            <h2 className="text-lg font-bold text-[#001f3f]">Electromagnet &amp; Compass Field Bench</h2>
            <button
              type="button"
              onClick={() => setPolarityReversed((p) => !p)}
              className="bg-[#001f3f] text-white font-bold px-4 py-2 rounded-lg text-xs min-h-[40px]"
            >
              Flip Battery Polarity ({polarityReversed ? "S - N" : "N - S"})
            </button>
          </div>

          <svg viewBox="0 0 540 190" className="w-full h-48 bg-[#fffff0] rounded-xl border border-[#e5dec9]" role="img" aria-label="Electromagnet coil and compass">
            <rect x="140" y="75" width="220" height="40" rx="8" fill="#cbd5e1" stroke="#001f3f" strokeWidth="3" />
            {Array.from({ length: Math.min(20, Math.floor(coilTurns / 2)) }).map((_, i) => (
              <line key={i} x1={155 + i * 10} y1="68" x2={155 + i * 10} y2="122" stroke="#d97706" strokeWidth="3" />
            ))}
            <text x="148" y="100" fill="#001f3f" fontWeight="bold" fontSize="14">
              {polarityReversed ? "SOUTH" : "NORTH"}
            </text>
            <text x="305" y="100" fill="#001f3f" fontWeight="bold" fontSize="14">
              {polarityReversed ? "NORTH" : "SOUTH"}
            </text>
            {/* Compass */}
            <circle cx="445" cy="95" r="32" fill="#ffffff" stroke="#001f3f" strokeWidth="3" />
            <line
              x1={polarityReversed ? 425 : 465}
              y1="95"
              x2={polarityReversed ? 465 : 425}
              y2="95"
              stroke="#dc2626"
              strokeWidth="5"
              strokeLinecap="round"
            />
            <text x="20" y="172" fill="#001f3f" fontSize="13" fontWeight="bold">
              Coil Turns: {coilTurns} | Voltage: {voltage}V | Steel Bolts Lifted: {boltsLifted}
            </text>
          </svg>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="coil-turns" className="block text-sm font-bold text-[#001f3f] mb-1">
                Copper Coil Turns: {coilTurns}
              </label>
              <input id="coil-turns" type="range" min="5" max="45" step="5" value={coilTurns} onChange={(e) => setCoilTurns(Number(e.target.value))} className="w-full" />
            </div>
            <div>
              <label htmlFor="mag-volt" className="block text-sm font-bold text-[#001f3f] mb-1">
                Battery Voltage: {voltage} V
              </label>
              <input id="mag-volt" type="range" min="3" max="12" step="3" value={voltage} onChange={(e) => setVoltage(Number(e.target.value))} className="w-full" />
            </div>
          </div>

          <div className="bg-[#faf7e8] p-4 rounded-xl border border-[#e5dec9] space-y-2">
            <div className="text-sm font-bold text-[#001f3f]">Predict-Test-Explain Check: What happens when coil turns double?</div>
            <div className="flex flex-wrap gap-2">
              {["Lifting strength increases", "Strength drops to zero", "Magnet turns to wood"].map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setPrediction(opt)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-bold min-h-[38px] ${
                    prediction === opt ? "bg-[#001f3f] text-white" : "bg-white text-[#001f3f] border border-[#e5dec9]"
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
            {prediction && (
              <p className="text-xs font-medium text-[#001f3f]">
                {prediction === "Lifting strength increases"
                  ? "Correct! More coil turns concentrate the magnetic field."
                  : "Test with the slider above and observe the bolt count."}
              </p>
            )}
          </div>

          <button type="button" onClick={claimStars} className="bg-[#f5b700] text-[#001f3f] font-bold px-6 py-3 rounded-xl text-sm min-h-[44px]">
            Complete Magnet Station (+15 Stars)
          </button>
        </div>
      ) : (
        <div className="bg-white border border-[#e5dec9] rounded-2xl p-6 space-y-5">
          <div className="flex flex-wrap justify-between items-center gap-3">
            <h2 className="text-lg font-bold text-[#001f3f]">Interactive Ohm&apos;s Law &amp; Circuit Bench</h2>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setCircuitType((c) => (c === "series" ? "parallel" : "series"))}
                className="bg-[#faf7e8] border border-[#001f3f] text-[#001f3f] px-3.5 py-2 rounded-lg text-xs font-bold min-h-[40px]"
              >
                Wiring: {circuitType === "series" ? "Series Loop" : "Parallel Branches"}
              </button>
              <button
                type="button"
                onClick={() => setSwitchClosed((s) => !s)}
                className="bg-[#001f3f] text-white px-3.5 py-2 rounded-lg text-xs font-bold min-h-[40px]"
              >
                Switch: {switchClosed ? "Closed (ON)" : "Open (OFF)"}
              </button>
              <button
                type="button"
                onClick={() => setBulb2Removed((b) => !b)}
                className="border border-[#001f3f] text-[#001f3f] px-3.5 py-2 rounded-lg text-xs font-bold min-h-[40px]"
              >
                {bulb2Removed ? "Re-insert Bulb 2" : "Unscrew Bulb 2"}
              </button>
            </div>
          </div>

          <svg viewBox="0 0 540 190" className="w-full h-48 bg-[#001f3f] rounded-xl" role="img" aria-label="Series and parallel circuit diagram">
            <rect x="40" y="35" width="460" height="120" rx="14" fill="none" stroke="#94a3b8" strokeWidth="4" />
            {circuitType === "parallel" && <line x1="270" y1="35" x2="270" y2="155" stroke="#94a3b8" strokeWidth="4" />}
            {/* Battery */}
            <rect x="24" y="75" width="32" height="40" rx="6" fill="#f5b700" />
            <text x="29" y="100" fill="#001f3f" fontWeight="bold" fontSize="12">{voltage}V</text>
            {/* Bulb 1 */}
            <circle cx="270" cy="35" r="18" fill={effectiveOpen ? "#475569" : "#fde047"} stroke="#ffffff" strokeWidth="2.5" />
            <text x="255" y="14" fill="#ffffff" fontSize="11">Bulb 1</text>
            {/* Bulb 2 */}
            <circle cx={circuitType === "parallel" ? 270 : 410} cy={circuitType === "parallel" ? 155 : 35} r="18" fill={bulb2Removed || !switchClosed ? "#475569" : "#fde047"} stroke="#ffffff" strokeWidth="2.5" />
            <text x={circuitType === "parallel" ? 250 : 390} y={circuitType === "parallel" ? 184 : 14} fill="#ffffff" fontSize="11">
              {bulb2Removed ? "Bulb 2 Removed" : "Bulb 2"}
            </text>
            <text x="80" y="100" fill="#f5b700" fontSize="14" fontWeight="bold">
              Ammeter I = {currentAmps} A | Resistance R = {resistance} ohm
            </text>
          </svg>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="circ-v" className="block text-sm font-bold text-[#001f3f] mb-1">
                Battery Voltage (V): {voltage} V
              </label>
              <input id="circ-v" type="range" min="3" max="24" step="3" value={voltage} onChange={(e) => setVoltage(Number(e.target.value))} className="w-full" />
            </div>
            <div>
              <label htmlFor="circ-r" className="block text-sm font-bold text-[#001f3f] mb-1">
                Load Resistance (R): {resistance} ohm
              </label>
              <input id="circ-r" type="range" min="6" max="60" step="6" value={resistance} onChange={(e) => setResistance(Number(e.target.value))} className="w-full" />
            </div>
          </div>

          <button type="button" onClick={claimStars} className="bg-[#f5b700] text-[#001f3f] font-bold px-6 py-3 rounded-xl text-sm min-h-[44px]">
            Save Circuit Experiment (+15 Stars)
          </button>
        </div>
      )}
    </div>
  );
}
