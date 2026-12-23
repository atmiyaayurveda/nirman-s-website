"use client";

import React, { useEffect, useState } from "react";
import type { GameCatalogItem } from "@/data/gamesCatalog";
import { useNirmaan } from "@/lib/nirmaanStore";

type GravityMode = "Earth" | "Mars" | "Moon";

export function StructureRobotEngine({ game }: { game: GameCatalogItem }) {
  const { recordGameCompletion } = useNirmaan();
  const [notice, setNotice] = useState("");

  // Structure Lab state
  const [spanType, setSpanType] = useState<"Flat Paper" | "Corrugated Fold" | "Triangle Truss">("Flat Paper");
  const [loadKg, setLoadKg] = useState(40);
  const [bridgePredict, setBridgePredict] = useState("");

  // Robot Workshop state
  const [workshopLevel, setWorkshopLevel] = useState(1);
  const [installedParts, setInstalledParts] = useState<string[]>(["Chassis"]);

  // Robot Sandbox state
  const [gravity, setGravity] = useState<GravityMode>("Earth");
  const [sensor, setSensor] = useState<"Distance" | "Bumper" | "Line" | "Color">("Distance");
  const [chassisSize, setChassisSize] = useState<"Small" | "Medium" | "Large">("Medium");
  const [batteryWiring, setBatteryWiring] = useState<"series" | "parallel">("parallel");
  const [robotParts, setRobotParts] = useState<string[]>(["4 cell battery 6V", "Brain board", "Motor drive", "Distance sensor"]);
  const [robotViewMode, setRobotViewMode] = useState<"bench" | "arena">("arena");
  const [rules, setRules] = useState([
    { when: "Distance < 25cm", action: "Turn Right 90 deg" },
    { when: "Always", action: "Drive Forward" },
  ]);
  const [showArduino, setShowArduino] = useState(false);
  const [arenaMode, setArenaMode] = useState<"Mission 1" | "My Track">("Mission 1");
  const [robotPos, setRobotPos] = useState({ x: 40, y: 110, dir: 0 });
  const [obstacles, setObstacles] = useState<{ x: number; y: number }[]>([{ x: 260, y: 95 }]);
  const [running, setRunning] = useState(false);

  const maxBridgeCapacity =
    spanType === "Flat Paper" ? 30 : spanType === "Corrugated Fold" ? 85 : 180;
  const bridgeHolds = loadKg <= maxBridgeCapacity;

  const workshopLevels = [
    { level: 1, name: "Two-Wheel Robot Car", parts: ["Chassis", "2 Motors", "Battery", "Brain"] },
    { level: 2, name: "Planetary Rover", parts: ["Chassis", "6-Wheel Bogie", "Solar Pack", "Distance Sensor"] },
    { level: 3, name: "Robot Arm", parts: ["Base", "Servo Elbow", "Gripper", "Controller"] },
    { level: 4, name: "Quad Drone", parts: ["Frame", "4 Brushless Props", "LiPo Pack", "Gyro Brain"] },
    { level: 5, name: "Line Patrol Bot", parts: ["Chassis", "Line Sensor", "Wheels", "Brain"] },
    { level: 6, name: "Robot Dog", parts: ["Torso", "4 Leg Servos", "IMU Sensor", "Battery"] },
  ];
  const currentBuild = workshopLevels[workshopLevel - 1];

  useEffect(() => {
    if (!running) return;
    const speedStep = gravity === "Moon" ? 16 : gravity === "Mars" ? 14 : 12;
    const timer = setInterval(() => {
      setRobotPos((prev) => {
        let nx = prev.x + Math.cos((prev.dir * Math.PI) / 180) * speedStep;
        let ny = prev.y + Math.sin((prev.dir * Math.PI) / 180) * speedStep;
        let ndir = prev.dir;

        const hitsObstacle = obstacles.some(
          (obs) => Math.hypot(nx - obs.x, ny - obs.y) < 35
        );
        if (hitsObstacle || nx > 500 || nx < 20 || ny > 195 || ny < 25) {
          ndir = (prev.dir + 90) % 360;
          nx = prev.x;
          ny = prev.y;
        }
        return { x: nx, y: ny, dir: ndir };
      });
    }, 220);
    return () => clearInterval(timer);
  }, [running, gravity, obstacles]);

  const goalReached = Math.hypot(robotPos.x - 470, robotPos.y - 110) < 42;

  const arduinoCode = `// Nirmaan Robot Sandbox (${gravity} Gravity, ${sensor} Sensor)\nvoid loop() {\n  int reading = read${sensor}Sensor();\n${rules
    .map((r) => `  if (${r.when.replace(/\s+/g, "_")}) { ${r.action.replace(/\s+/g, "_")}(); }`)
    .join("\n")}\n}`;

  const handleTrackClick = (e: React.MouseEvent<SVGSVGElement>) => {
    if (arenaMode !== "My Track") return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.round(((e.clientX - rect.left) / rect.width) * 540);
    const y = Math.round(((e.clientY - rect.top) / rect.height) * 220);
    setObstacles((prev) => [...prev.slice(-6), { x, y }]);
  };

  const awardCompletion = () => {
    recordGameCompletion(game.slug, 15);
    setNotice(`Saved progress for ${game.title} and awarded 15 stars!`);
  };

  return (
    <div className="space-y-6">
      {notice && (
        <div role="status" className="bg-emerald-50 border border-emerald-300 text-emerald-900 p-4 rounded-xl text-sm font-semibold">
          {notice}
        </div>
      )}

      {game.slug === "bridge-tower-lab" && (
        <div className="bg-white border border-[#e5dec9] rounded-2xl p-6 space-y-5">
          <div className="flex flex-wrap justify-between items-center gap-3">
            <h2 className="text-lg font-bold text-[#001f3f]">Bridge &amp; Structure Stress Lab</h2>
            <span className={`px-3 py-1.5 rounded-lg text-xs font-bold ${bridgeHolds ? "bg-emerald-100 text-emerald-900" : "bg-red-100 text-red-900"}`}>
              {bridgeHolds ? `Holds Safely (Max ${maxBridgeCapacity} kg)` : `Span Overloaded! (Max ${maxBridgeCapacity} kg)`}
            </span>
          </div>

          <div className="flex flex-wrap gap-2">
            {(["Flat Paper", "Corrugated Fold", "Triangle Truss"] as const).map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => setSpanType(type)}
                className={`px-4 py-2 rounded-lg text-xs font-bold min-h-[40px] ${
                  spanType === type ? "bg-[#001f3f] text-white" : "bg-[#faf7e8] text-[#001f3f] border border-[#e5dec9]"
                }`}
              >
                {type}
              </button>
            ))}
          </div>

          <svg viewBox="0 0 540 190" className="w-full h-48 bg-[#fffff0] rounded-xl border border-[#e5dec9]" role="img" aria-label="Bridge stress diagram">
            <rect x="20" y="130" width="90" height="50" fill="#001f3f" />
            <rect x="430" y="130" width="90" height="50" fill="#001f3f" />
            {/* Span */}
            <path
              d={`M 110 130 Q 270 ${bridgeHolds ? 132 : 165} 430 130`}
              fill="none"
              stroke={bridgeHolds ? "#001f3f" : "#dc2626"}
              strokeWidth="8"
            />
            {spanType === "Triangle Truss" && (
              <polyline
                points="110,130 175,85 240,130 305,85 370,130 430,130"
                fill="none"
                stroke="#d97706"
                strokeWidth="4"
              />
            )}
            {spanType === "Corrugated Fold" && (
              <polyline
                points="110,130 150,115 190,130 230,115 270,130 310,115 350,130 390,115 430,130"
                fill="none"
                stroke="#d97706"
                strokeWidth="3"
              />
            )}
            {/* Vehicle Load */}
            <rect x="235" y={bridgeHolds ? 102 : 122} width="70" height="26" rx="5" fill="#f5b700" stroke="#001f3f" strokeWidth="2.5" />
            <text x="245" y={bridgeHolds ? 120 : 140} fill="#001f3f" fontWeight="bold" fontSize="12">
              {loadKg} kg
            </text>
          </svg>

          <div>
            <label htmlFor="bridge-load" className="block text-sm font-bold text-[#001f3f] mb-1">
              Test Vehicle Load: {loadKg} kg
            </label>
            <input id="bridge-load" type="range" min="10" max="200" step="10" value={loadKg} onChange={(e) => setLoadKg(Number(e.target.value))} className="w-full" />
          </div>

          <div className="bg-[#faf7e8] p-4 rounded-xl border border-[#e5dec9] space-y-2">
            <div className="text-sm font-bold text-[#001f3f]">Prediction Check: Which shape resists bending best?</div>
            <div className="flex flex-wrap gap-2">
              {["Flat sheet", "Triangle truss", "Loose circle"].map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setBridgePredict(opt)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-bold min-h-[38px] ${
                    bridgePredict === opt ? "bg-[#001f3f] text-white" : "bg-white text-[#001f3f] border border-[#e5dec9]"
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
            {bridgePredict && (
              <p className="text-xs font-medium text-[#001f3f]">
                {bridgePredict === "Triangle truss"
                  ? "Correct! Triangles lock joints into tension and compression."
                  : "Try loading 120 kg onto each span type above to compare."}
              </p>
            )}
          </div>

          <button type="button" onClick={awardCompletion} className="bg-[#f5b700] text-[#001f3f] font-bold px-6 py-3 rounded-xl text-sm min-h-[44px]">
            Complete Structure Lab (+15 Stars)
          </button>
        </div>
      )}

      {game.slug === "robot-workshop" && (
        <div className="bg-white border border-[#e5dec9] rounded-2xl p-6 space-y-5">
          <div className="flex flex-wrap justify-between items-center gap-3">
            <div>
              <h2 className="text-lg font-bold text-[#001f3f]">
                Level {currentBuild.level} of 6: {currentBuild.name}
              </h2>
              <p className="text-xs text-slate-600">Install each hardware component to pass diagnostic check.</p>
            </div>
            <div className="flex gap-1.5">
              {workshopLevels.map((lvl) => (
                <button
                  key={lvl.level}
                  type="button"
                  onClick={() => {
                    setWorkshopLevel(lvl.level);
                    setInstalledParts([lvl.parts[0]]);
                  }}
                  className={`w-10 h-10 rounded-lg text-xs font-bold ${
                    workshopLevel === lvl.level ? "bg-[#001f3f] text-white" : "bg-[#faf7e8] text-[#001f3f] border border-[#e5dec9]"
                  }`}
                >
                  L{lvl.level}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {currentBuild.parts.map((part) => {
              const ready = installedParts.includes(part);
              return (
                <button
                  key={part}
                  type="button"
                  onClick={() =>
                    setInstalledParts((prev) =>
                      prev.includes(part) ? prev : [...prev, part]
                    )
                  }
                  className={`p-4 rounded-xl border text-left flex justify-between items-center min-h-[56px] ${
                    ready ? "bg-[#001f3f] text-white border-[#001f3f]" : "bg-[#fffff0] text-[#001f3f] border-[#e5dec9]"
                  }`}
                >
                  <span className="font-bold text-sm">{part}</span>
                  <span className={`text-xs font-bold ${ready ? "text-[#f5b700]" : "text-[#92400e]"}`}>
                    {ready ? "Wired" : "Tap to Install"}
                  </span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            disabled={installedParts.length < currentBuild.parts.length}
            onClick={awardCompletion}
            className="bg-[#f5b700] disabled:bg-slate-200 disabled:text-slate-500 text-[#001f3f] font-bold px-6 py-3 rounded-xl text-sm min-h-[44px]"
          >
            {installedParts.length >= currentBuild.parts.length
              ? `Run ${currentBuild.name} Diagnostic (+15 Stars)`
              : `Install all ${currentBuild.parts.length} parts to test`}
          </button>
        </div>
      )}

      {game.slug === "robot-sandbox" && (
        <div className="bg-[#f7f5ec] border-2 border-[#001f3f] rounded-2xl overflow-hidden text-[#001f3f]">
          {/* Top Bar matching Robot Sandbox screenshot */}
          <div className="bg-white border-b-2 border-[#001f3f] px-4 py-2.5 flex flex-wrap justify-between items-center gap-2">
            <div className="flex items-center gap-2">
              <span className="bg-[#f5b700] text-[#001f3f] font-extrabold text-xs px-2.5 py-1 rounded-md">
                Robot Sandbox
              </span>
              <span className="text-xs font-bold text-slate-600">My robot</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {(["Earth", "Mars", "Moon"] as const).map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => setGravity(g)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold border border-[#001f3f] ${
                    gravity === g ? "bg-[#001f3f] text-white" : "bg-white text-[#001f3f]"
                  }`}
                >
                  {g}
                </button>
              ))}
              <button
                type="button"
                onClick={() => setRobotViewMode((m) => (m === "bench" ? "arena" : "bench"))}
                className="px-3 py-1 rounded-lg text-xs font-bold bg-[#f5b700] text-[#001f3f] border border-[#001f3f]"
              >
                {robotViewMode === "bench" ? "Test drive (Arena)" : "Build Bench"}
              </button>
              <button
                type="button"
                onClick={() => setArenaMode((m) => (m === "Mission 1" ? "My Track" : "Mission 1"))}
                className="px-3 py-1 rounded-lg text-xs font-bold bg-white border border-[#001f3f]"
              >
                {arenaMode}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-7 p-4 space-y-3 border-b lg:border-b-0 lg:border-r-2 border-[#001f3f] bg-white">
              <svg
                viewBox="0 0 540 220"
                onClick={handleTrackClick}
                className="w-full h-56 bg-[#001f3f] rounded-xl cursor-crosshair"
                role="img"
                aria-label="Robot simulation arena"
              >
                <circle cx="470" cy="110" r="24" fill="#10b981" fillOpacity="0.25" stroke="#34d399" strokeWidth="3" />
                <text x="454" y="114" fill="#ffffff" fontSize="11" fontWeight="bold">GOAL</text>

                {obstacles.map((obs, idx) => (
                  <rect key={idx} x={obs.x - 14} y={obs.y - 18} width="28" height="36" rx="4" fill="#f5b700" />
                ))}

                <g transform={`translate(${robotPos.x}, ${robotPos.y}) rotate(${robotPos.dir})`}>
                  <rect x="-14" y="-12" width="28" height="24" rx="5" fill="#ffffff" stroke="#f5b700" strokeWidth="2.5" />
                  <circle cx="10" cy="0" r="4" fill="#001f3f" />
                </g>

                <text x="16" y="206" fill="#cbd5e1" fontSize="11">
                  {arenaMode === "My Track" ? "Click anywhere inside arena to add obstacle wall." : `Chassis: ${chassisSize} | Wiring: ${batteryWiring} | Gravity: ${gravity}`}
                </text>
              </svg>

              <div className="flex flex-wrap gap-2 items-center justify-between">
                <div className="flex flex-wrap gap-1.5">
                  <button
                    type="button"
                    onClick={() => setRunning((r) => !r)}
                    className="bg-[#001f3f] text-white font-bold px-4 py-2 rounded-lg text-xs min-h-[38px]"
                  >
                    {running ? "Pause Robot" : "Run Robot"}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setRunning(false);
                      setRobotPos({ x: 40, y: 110, dir: 0 });
                    }}
                    className="border border-[#001f3f] bg-white text-[#001f3f] font-bold px-3 py-2 rounded-lg text-xs min-h-[38px]"
                  >
                    Reset
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowArduino((v) => !v)}
                    className="bg-[#faf7e8] border border-[#001f3f] text-[#001f3f] font-bold px-3 py-2 rounded-lg text-xs min-h-[38px]"
                  >
                    {showArduino ? "Hide Code" : "See the Code"}
                  </button>
                </div>
                <div className="flex gap-1 items-center text-xs font-bold">
                  <span>CHASSIS:</span>
                  {(["Small", "Medium", "Large"] as const).map((sz) => (
                    <button
                      key={sz}
                      type="button"
                      onClick={() => setChassisSize(sz)}
                      className={`px-2 py-1 rounded border border-[#001f3f] ${
                        chassisSize === sz ? "bg-[#001f3f] text-white" : "bg-white"
                      }`}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              </div>

              {goalReached && (
                <button
                  type="button"
                  onClick={awardCompletion}
                  className="bg-[#f5b700] text-[#001f3f] font-bold px-4 py-2.5 rounded-xl text-sm min-h-[42px]"
                >
                  Goal Reached! Claim +15 Stars
                </button>
              )}
            </div>

            {/* Right Diagnostic & Rule Panel matching Robot Sandbox screenshot */}
            <div className="lg:col-span-5 p-4 space-y-3 bg-[#fffff0]">
              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="bg-white border border-[#e5dec9] p-2 rounded-lg">
                  <div className="text-[10px] font-bold text-slate-500">WEIGHT</div>
                  <div className="text-sm font-extrabold">{chassisSize === "Small" ? 480 : chassisSize === "Medium" ? 693 : 920} g</div>
                </div>
                <div className="bg-white border border-[#e5dec9] p-2 rounded-lg">
                  <div className="text-[10px] font-bold text-slate-500">VOLTAGE</div>
                  <div className="text-sm font-extrabold">{batteryWiring === "series" ? "12 V" : "6 V"}</div>
                </div>
                <div className="bg-white border border-[#e5dec9] p-2 rounded-lg">
                  <div className="text-[10px] font-bold text-slate-500">TOP SPEED</div>
                  <div className="text-sm font-extrabold">{batteryWiring === "series" ? "1.8 m/s" : "1.1 m/s"}</div>
                </div>
              </div>

              <div className="flex items-center justify-between gap-2 text-xs bg-white p-2.5 rounded-lg border border-[#e5dec9]">
                <span className="font-bold">BATTERIES ARE WIRED:</span>
                <div className="flex gap-1">
                  <button
                    type="button"
                    onClick={() => setBatteryWiring("series")}
                    className={`px-2.5 py-1 rounded font-bold border ${
                      batteryWiring === "series" ? "bg-[#001f3f] text-white border-[#001f3f]" : "bg-[#faf7e8] border-[#e5dec9]"
                    }`}
                  >
                    In series
                  </button>
                  <button
                    type="button"
                    onClick={() => setBatteryWiring("parallel")}
                    className={`px-2.5 py-1 rounded font-bold border ${
                      batteryWiring === "parallel" ? "bg-[#001f3f] text-white border-[#001f3f]" : "bg-[#faf7e8] border-[#e5dec9]"
                    }`}
                  >
                    In parallel
                  </button>
                </div>
              </div>

              {/* Things to fix diagnostics */}
              <div className="bg-amber-50 border border-amber-300 rounded-xl p-3 space-y-1 text-xs">
                <div className="font-extrabold text-[#92400e]">
                  Diagnostics ({batteryWiring === "series" ? "1 thing to check" : "All systems ready"})
                </div>
                {batteryWiring === "series" ? (
                  <p>12V in series stresses 6V motors: switch to parallel for cool continuous runs.</p>
                ) : (
                  <p>6V parallel wiring balanced across {robotParts.length} installed parts.</p>
                )}
              </div>

              <div>
                <label htmlFor="robot-sensor" className="block text-xs font-bold text-[#001f3f] mb-1">
                  Active Sensor Module
                </label>
                <select
                  id="robot-sensor"
                  value={sensor}
                  onChange={(e) => setSensor(e.target.value as typeof sensor)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs bg-white"
                >
                  <option value="Distance">Ultrasonic Distance Sensor</option>
                  <option value="Bumper">Front Bumper Switch</option>
                  <option value="Line">Line Follower Array</option>
                  <option value="Color">Color Tag Sensor</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <div className="text-xs font-bold text-[#001f3f]">Rule Blocks (when ... do ...)</div>
                {rules.map((r, i) => (
                  <div key={i} className="bg-white border border-[#e5dec9] p-2.5 rounded-lg text-xs">
                    <strong>WHEN:</strong> {r.when} &rarr; <strong>DO:</strong> {r.action}
                  </div>
                ))}
                <button
                  type="button"
                  onClick={() =>
                    setRules((prev) =>
                      prev.length >= 4
                        ? prev
                        : [...prev, { when: `${sensor} Active`, action: "Flash Status Beacon" }]
                    )
                  }
                  className="w-full border border-dashed border-[#001f3f] text-[#001f3f] font-bold py-1.5 rounded-lg text-xs"
                >
                  + Add Rule Block ({rules.length}/12)
                </button>
              </div>

              {showArduino && (
                <pre className="bg-[#001f3f] text-slate-100 p-3 rounded-xl text-xs overflow-x-auto">
                  {arduinoCode}
                </pre>
              )}
            </div>
          </div>

          {/* Bottom Robot Parts Dock */}
          <div className="bg-white border-t-2 border-[#001f3f] px-3 py-2.5 overflow-x-auto">
            <div className="flex gap-2 min-w-max">
              {[
                "4 cell battery 6V",
                "9V battery",
                "Brain board",
                "Motor drive",
                "Distance sensor",
                "Bumper switch",
                "Line sensor",
                "Steel weight 100g",
              ].map((part) => {
                const attached = robotParts.includes(part);
                return (
                  <button
                    key={part}
                    type="button"
                    onClick={() =>
                      setRobotParts((prev) =>
                        prev.includes(part) ? prev.filter((x) => x !== part) : [...prev, part]
                      )
                    }
                    className={`px-3 py-2 rounded-xl border text-xs font-bold min-h-[42px] ${
                      attached ? "bg-[#001f3f] text-[#f5b700] border-[#001f3f]" : "bg-[#fffff0] text-[#001f3f] border-[#001f3f]"
                    }`}
                  >
                    {part}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
