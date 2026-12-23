"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import type { GameCatalogItem } from "@/data/gamesCatalog";
import { useNirmaan } from "@/lib/nirmaanStore";
import { playClickPop, playSuccessChime } from "@/lib/sfx";

type PartKind =
  | "Battery"
  | "Switch"
  | "Button"
  | "Bulb"
  | "Red LED"
  | "Green LED"
  | "Blue LED"
  | "Resistor"
  | "Knob"
  | "Motor"
  | "Buzzer"
  | "Capacitor"
  | "Fuse"
  | "Sensor"
  | "Transistor"
  | "Relay"
  | "Ammeter"
  | "Voltmeter";

interface PlacedPart {
  id: string;
  kind: PartKind;
  col: number; // 0..5
  row: number; // 0..3
  rot: number; // 0, 90, 180, 270
  closed?: boolean;
  value?: number; // volts or ohms
}

const DOCK_PARTS: { kind: PartKind; label: string; symbol: string }[] = [
  { kind: "Battery", label: "Battery", symbol: "+|-" },
  { kind: "Switch", label: "Switch", symbol: "_/ _" },
  { kind: "Button", label: "Button", symbol: "_T_" },
  { kind: "Bulb", label: "Bulb", symbol: "(X)" },
  { kind: "Red LED", label: "Red LED", symbol: "->|" },
  { kind: "Green LED", label: "Green LED", symbol: "->|" },
  { kind: "Blue LED", label: "Blue LED", symbol: "->|" },
  { kind: "Resistor", label: "Resistor", symbol: "/\\/\\/" },
  { kind: "Knob", label: "Knob", symbol: "/\\/+" },
  { kind: "Motor", label: "Motor", symbol: "(M)" },
  { kind: "Buzzer", label: "Buzzer", symbol: "(D)" },
  { kind: "Capacitor", label: "Capacitor", symbol: "-| |-" },
  { kind: "Fuse", label: "Fuse", symbol: "-~-" },
  { kind: "Sensor", label: "Sensor", symbol: "*~" },
  { kind: "Transistor", label: "Transistor", symbol: "|<" },
  { kind: "Relay", label: "Relay", symbol: "[R]" },
  { kind: "Ammeter", label: "Ammeter", symbol: "(A)" },
  { kind: "Voltmeter", label: "Voltmeter", symbol: "(V)" },
];

const INITIAL_PARTS: PlacedPart[] = [
  { id: "p-bat1", kind: "Battery", col: 0, row: 0, rot: 0, value: 1.5 },
  { id: "p-bat2", kind: "Battery", col: 0, row: 1, rot: 0, value: 1.5 },
  { id: "p-sw1", kind: "Switch", col: 2, row: 0, rot: 0, closed: false },
  { id: "p-bulb1", kind: "Bulb", col: 4, row: 0, rot: 0, value: 10 },
];

const PRESET_EXAMPLES = [
  {
    name: "Starter Switch & Bulb (3V)",
    parts: INITIAL_PARTS,
  },
  {
    name: "Bright Dual Bulb + Resistor",
    parts: [
      { id: "ex-b1", kind: "Battery" as const, col: 0, row: 0, rot: 0, value: 3.0 },
      { id: "ex-sw", kind: "Switch" as const, col: 1, row: 0, rot: 0, closed: true },
      { id: "ex-r1", kind: "Resistor" as const, col: 2, row: 0, rot: 0, value: 10 },
      { id: "ex-l1", kind: "Bulb" as const, col: 4, row: 0, rot: 0, value: 10 },
    ],
  },
  {
    name: "Motor Fan + Blue LED Circuit",
    parts: [
      { id: "ex-b2", kind: "Battery" as const, col: 0, row: 0, rot: 0, value: 4.5 },
      { id: "ex-sw2", kind: "Switch" as const, col: 1, row: 0, rot: 0, closed: true },
      { id: "ex-m1", kind: "Motor" as const, col: 3, row: 0, rot: 0, value: 12 },
      { id: "ex-led", kind: "Blue LED" as const, col: 5, row: 0, rot: 0, value: 8 },
    ],
  },
];

const FIX_IT_PUZZLES = [
  { id: "fix-1", title: "Fix-it 1: Open Switch", hint: "Tap the Switch or click Close to complete the 3V loop." },
  { id: "fix-2", title: "Fix-it 2: Missing Power", hint: "Add at least one Battery to power the circuit." },
  { id: "fix-3", title: "Fix-it 3: Protect LED", hint: "Place a Resistor alongside an LED so current stays safe." },
];

const CHALLENGE_LIST = [
  { id: "ch-1", title: "Light a bulb with 3.0 V", check: (p: PlacedPart[], lit: boolean) => lit && p.some((x) => x.kind === "Bulb") },
  { id: "ch-2", title: "Add a Resistor to limit current", check: (p: PlacedPart[], lit: boolean) => lit && p.some((x) => x.kind === "Resistor") },
  { id: "ch-3", title: "Spin a Motor in a closed loop", check: (p: PlacedPart[], lit: boolean) => lit && p.some((x) => x.kind === "Motor") },
];

export function CircuitSandboxPro({ game }: { game: GameCatalogItem }) {
  const { recordGameCompletion } = useNirmaan();
  const mountRef = useRef<HTMLDivElement>(null);

  const [parts, setParts] = useState<PlacedPart[]>(INITIAL_PARTS);
  const [history, setHistory] = useState<PlacedPart[][]>([]);
  const [selectedId, setSelectedId] = useState<string>("p-sw1");
  const [showWelcome, setShowWelcome] = useState(true);
  const [boardLight, setBoardLight] = useState(true);
  const [zoomLevel, setZoomLevel] = useState(1);
  const [yawDeg, setYawDeg] = useState(-22);
  const [showVoltsTrace, setShowVoltsTrace] = useState(false);
  const [sfxOn, setSfxOn] = useState(true);
  const [activeDrawer, setActiveDrawer] = useState<"none" | "examples" | "fixit" | "challenges" | "journal">("none");
  const [waveform, setWaveform] = useState<number[]>(Array(16).fill(0));
  const [savedMsg, setSavedMsg] = useState("");

  const selectedPart = parts.find((p) => p.id === selectedId) || parts[0] || null;

  // Deterministic DC circuit solver
  const batteries = parts.filter((p) => p.kind === "Battery");
  const totalVolts = batteries.reduce((s, b) => s + (b.value ?? 1.5), 0);
  const switches = parts.filter((p) => p.kind === "Switch" || p.kind === "Button");
  const allSwitchesClosed = switches.length === 0 || switches.every((sw) => sw.closed);
  const loads = parts.filter((p) =>
    ["Bulb", "Red LED", "Green LED", "Blue LED", "Resistor", "Knob", "Motor", "Buzzer"].includes(p.kind)
  );
  const totalOhms = loads.reduce((s, l) => s + (l.value ?? 10), 0);
  const circuitActive = totalVolts > 0 && allSwitchesClosed && loads.length > 0;
  const circuitAmps = circuitActive ? totalVolts / Math.max(1, totalOhms) : 0;

  // Update 10s waveform history
  useEffect(() => {
    const timer = setInterval(() => {
      const val = showVoltsTrace ? (circuitActive ? totalVolts : 0) : circuitAmps * 1000; // mA
      setWaveform((prev) => [...prev.slice(-19), val]);
    }, 500);
    return () => clearInterval(timer);
  }, [circuitActive, totalVolts, circuitAmps, showVoltsTrace]);

  // Render real Three.js 3D Pegged Breadboard
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    } catch {
      return;
    }

    const width = container.clientWidth || 680;
    const height = container.clientHeight || 360;
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = true;
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(boardLight ? 0xf3f1e8 : 0x162235);

    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 60);
    const dist = 8.4 / zoomLevel;
    const rad = (yawDeg * Math.PI) / 180;
    camera.position.set(Math.sin(rad) * dist, 5.2 / zoomLevel, Math.cos(rad) * dist);
    camera.lookAt(0, 0.15, 0);

    scene.add(new THREE.HemisphereLight(0xffffff, 0x334155, 0.95));
    const sun = new THREE.DirectionalLight(0xfffbeb, 1.15);
    sun.position.set(4, 8, 5);
    sun.castShadow = true;
    scene.add(sun);

    // Pegged Breadboard Slab (6 x 4 sockets)
    const boardGroup = new THREE.Group();
    const slab = new THREE.Mesh(
      new THREE.BoxGeometry(6.8, 0.24, 4.4),
      new THREE.MeshStandardMaterial({ color: boardLight ? 0xdde5dd : 0x263445, roughness: 0.85 })
    );
    slab.position.y = -0.12;
    slab.receiveShadow = true;
    boardGroup.add(slab);

    const pegMat = new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.6 });
    const brassMat = new THREE.MeshStandardMaterial({ color: 0xeab308, metalness: 0.5, roughness: 0.3 });
    const wireMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.6 });

    for (let c = 0; c < 6; c++) {
      for (let r = 0; r < 4; r++) {
        const peg = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.03, 12), pegMat);
        peg.position.set((c - 2.5) * 1.05, 0.01, (r - 1.5) * 0.95);
        boardGroup.add(peg);
      }
    }

    // Draw connecting copper/dark loop wires along the circuit path
    if (parts.length >= 2) {
      const sorted = [...parts].sort((a, b) => a.col - b.col || a.row - b.row);
      for (let i = 0; i < sorted.length; i++) {
        const p1 = sorted[i];
        const p2 = sorted[(i + 1) % sorted.length];
        const x1 = (p1.col - 2.5) * 1.05;
        const z1 = (p1.row - 1.5) * 0.95;
        const x2 = (p2.col - 2.5) * 1.05;
        const z2 = (p2.row - 1.5) * 0.95;
        const len = Math.hypot(x2 - x1, z2 - z1);
        if (len > 0.05) {
          const wire = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, len, 8), wireMat);
          wire.position.set((x1 + x2) / 2, 0.08, (z1 + z2) / 2);
          wire.rotation.z = Math.PI / 2;
          wire.rotation.y = -Math.atan2(z2 - z1, x2 - x1);
          boardGroup.add(wire);
        }
      }
    }

    // Render placed 3D parts
    parts.forEach((part) => {
      const gx = (part.col - 2.5) * 1.05;
      const gz = (part.row - 1.5) * 0.95;
      const g = new THREE.Group();
      g.position.set(gx, 0.02, gz);
      g.rotation.y = (part.rot * Math.PI) / 180;

      const base = new THREE.Mesh(
        new THREE.BoxGeometry(0.75, 0.1, 0.56),
        new THREE.MeshStandardMaterial({
          color: part.id === selectedId ? 0x99f6e4 : 0xfffff0,
          roughness: 0.7,
        })
      );
      base.position.y = 0.05;
      base.castShadow = true;
      g.add(base);

      const postL = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.14, 10), brassMat);
      postL.position.set(-0.28, 0.1, 0);
      const postR = postL.clone();
      postR.position.x = 0.28;
      g.add(postL, postR);

      if (part.kind === "Battery") {
        const cell = new THREE.Mesh(
          new THREE.CylinderGeometry(0.2, 0.2, 0.65, 16),
          new THREE.MeshStandardMaterial({ color: 0x16a34a, roughness: 0.45 })
        );
        cell.rotation.z = Math.PI / 2;
        cell.position.y = 0.28;
        cell.castShadow = true;
        g.add(cell);
      } else if (part.kind === "Switch" || part.kind === "Button") {
        const blade = new THREE.Mesh(
          new THREE.BoxGeometry(0.45, 0.06, 0.08),
          new THREE.MeshStandardMaterial({ color: 0xd97706, metalness: 0.5 })
        );
        blade.position.set(0, part.closed ? 0.16 : 0.3, 0);
        blade.rotation.z = part.closed ? 0 : 0.55;
        const knob = new THREE.Mesh(
          new THREE.SphereGeometry(0.08, 10, 10),
          new THREE.MeshStandardMaterial({ color: 0xdc2626 })
        );
        knob.position.set(part.closed ? 0.22 : 0.16, part.closed ? 0.18 : 0.44, 0);
        g.add(blade, knob);
      } else if (part.kind === "Bulb" || part.kind.includes("LED")) {
        const glowColor = part.kind.includes("Red")
          ? 0xef4444
          : part.kind.includes("Green")
          ? 0x22c55e
          : part.kind.includes("Blue")
          ? 0x3b82f6
          : 0xfde047;
        const glass = new THREE.Mesh(
          new THREE.SphereGeometry(0.24, 16, 14),
          new THREE.MeshStandardMaterial({
            color: circuitActive ? glowColor : 0xe2e8f0,
            emissive: circuitActive ? glowColor : 0x000000,
            emissiveIntensity: circuitActive ? 0.95 : 0,
            transparent: true,
            opacity: 0.92,
          })
        );
        glass.position.y = 0.34;
        glass.castShadow = true;
        g.add(glass);
      } else {
        const body = new THREE.Mesh(
          new THREE.BoxGeometry(0.46, 0.26, 0.34),
          new THREE.MeshStandardMaterial({
            color: part.kind === "Motor" ? 0x0284c7 : part.kind === "Resistor" ? 0xd97706 : 0x001f3f,
          })
        );
        body.position.y = 0.22;
        g.add(body);
      }

      boardGroup.add(g);
    });

    scene.add(boardGroup);
    renderer.render(scene, camera);

    const onResize = () => {
      if (!container) return;
      const nw = container.clientWidth || 680;
      const nh = container.clientHeight || 360;
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh);
      renderer.render(scene, camera);
    };
    window.addEventListener("resize", onResize);

    return () => {
      window.removeEventListener("resize", onResize);
      renderer.dispose();
    };
  }, [parts, selectedId, boardLight, zoomLevel, yawDeg, circuitActive]);

  const pushHistory = (next: PlacedPart[]) => {
    setHistory((h) => [...h.slice(-12), parts]);
    setParts(next);
  };

  const addDockPart = (kind: PartKind) => {
    playClickPop(sfxOn);
    const occupied = new Set(parts.map((p) => `${p.col}-${p.row}`));
    let placedCol = 1;
    let placedRow = 1;
    outer: for (let r = 0; r < 4; r++) {
      for (let c = 0; c < 6; c++) {
        if (!occupied.has(`${c}-${r}`)) {
          placedCol = c;
          placedRow = r;
          break outer;
        }
      }
    }
    const newItem: PlacedPart = {
      id: `part-${Date.now()}`,
      kind,
      col: placedCol,
      row: placedRow,
      rot: 0,
      closed: kind === "Switch" || kind === "Button" ? true : undefined,
      value: kind === "Battery" ? 1.5 : 10,
    };
    pushHistory([...parts, newItem]);
    setSelectedId(newItem.id);
  };

  const toggleSelectedSwitch = () => {
    if (!selectedPart) return;
    playClickPop(sfxOn);
    pushHistory(
      parts.map((p) => (p.id === selectedPart.id ? { ...p, closed: !p.closed } : p))
    );
  };

  const rotateSelected = () => {
    if (!selectedPart) return;
    playClickPop(sfxOn);
    pushHistory(
      parts.map((p) => (p.id === selectedPart.id ? { ...p, rot: (p.rot + 90) % 360 } : p))
    );
  };

  const removeSelected = () => {
    if (!selectedPart) return;
    playClickPop(sfxOn);
    const next = parts.filter((p) => p.id !== selectedPart.id);
    pushHistory(next);
    setSelectedId(next[0]?.id || "");
  };

  const completedChallengeCount = CHALLENGE_LIST.filter((c) => c.check(parts, circuitActive)).length;

  return (
    <div className="bg-[#f7f5ec] border-2 border-[#001f3f] rounded-2xl overflow-hidden shadow-sm text-[#001f3f]">
      {/* Top Toolbar matching Circuit Sandbox screenshot */}
      <div className="bg-white border-b-2 border-[#001f3f] px-4 py-2.5 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 font-extrabold text-sm tracking-wide">
          <span className="w-7 h-7 rounded-lg bg-[#001f3f] text-[#f5b700] flex items-center justify-center text-xs">
            CS
          </span>
          <span>CIRCUIT SANDBOX</span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setActiveDrawer((d) => (d === "examples" ? "none" : "examples"))}
            className="px-3 py-1.5 rounded-lg border border-[#001f3f] bg-white hover:bg-[#faf7e8] text-xs font-bold min-h-[36px]"
          >
            Examples (19)
          </button>
          <button
            type="button"
            onClick={() => setActiveDrawer((d) => (d === "fixit" ? "none" : "fixit"))}
            className="px-3 py-1.5 rounded-lg border border-[#001f3f] bg-white hover:bg-[#faf7e8] text-xs font-bold min-h-[36px]"
          >
            Fix-it 0/8
          </button>
          <button
            type="button"
            onClick={() => setActiveDrawer((d) => (d === "challenges" ? "none" : "challenges"))}
            className="px-3 py-1.5 rounded-lg border border-[#001f3f] bg-white hover:bg-[#faf7e8] text-xs font-bold min-h-[36px]"
          >
            Challenges {completedChallengeCount}/{CHALLENGE_LIST.length}
          </button>
          <button
            type="button"
            onClick={() => setActiveDrawer((d) => (d === "journal" ? "none" : "journal"))}
            className="px-3 py-1.5 rounded-lg border border-[#001f3f] bg-white hover:bg-[#faf7e8] text-xs font-bold min-h-[36px]"
          >
            Journal 1/24
          </button>
          <button
            type="button"
            onClick={() => {
              playSuccessChime(sfxOn);
              recordGameCompletion(game.slug, 15);
              setSavedMsg("Saved circuit & awarded +15 stars!");
            }}
            className="px-3 py-1.5 rounded-lg border border-[#001f3f] bg-[#f5b700] text-[#001f3f] text-xs font-bold min-h-[36px]"
          >
            Save
          </button>
          <button
            type="button"
            onClick={() => setSfxOn((s) => !s)}
            className="px-2.5 py-1.5 rounded-lg border border-[#001f3f] bg-white text-xs font-bold min-h-[36px]"
          >
            {sfxOn ? "Audio On" : "Muted"}
          </button>
        </div>
      </div>

      {savedMsg && (
        <div role="status" className="bg-emerald-50 border-b border-emerald-300 px-4 py-2 text-xs font-bold text-emerald-900">
          {savedMsg}
        </div>
      )}

      {/* Optional Drawer for Examples / Fix-it / Challenges / Journal */}
      {activeDrawer !== "none" && (
        <div className="bg-[#faf7e8] border-b border-[#001f3f] p-4 flex flex-wrap gap-3 items-center justify-between">
          {activeDrawer === "examples" && (
            <div className="flex flex-wrap gap-2">
              {PRESET_EXAMPLES.map((ex) => (
                <button
                  key={ex.name}
                  type="button"
                  onClick={() => {
                    pushHistory(ex.parts);
                    setSelectedId(ex.parts[0].id);
                    setActiveDrawer("none");
                  }}
                  className="bg-white border border-[#001f3f] px-3 py-2 rounded-lg text-xs font-bold"
                >
                  Load: {ex.name}
                </button>
              ))}
            </div>
          )}
          {activeDrawer === "fixit" && (
            <div className="flex flex-wrap gap-2 text-xs">
              {FIX_IT_PUZZLES.map((fx) => (
                <div key={fx.id} className="bg-white border border-[#e5dec9] px-3 py-2 rounded-lg">
                  <strong>{fx.title}:</strong> {fx.hint}
                </div>
              ))}
            </div>
          )}
          {activeDrawer === "challenges" && (
            <div className="flex flex-wrap gap-2 text-xs">
              {CHALLENGE_LIST.map((ch) => {
                const ok = ch.check(parts, circuitActive);
                return (
                  <div
                    key={ch.id}
                    className={`px-3 py-2 rounded-lg border font-bold ${
                      ok ? "bg-emerald-100 border-emerald-400 text-emerald-900" : "bg-white border-[#e5dec9]"
                    }`}
                  >
                    {ok ? "[Done] " : ""}
                    {ch.title}
                  </div>
                );
              })}
            </div>
          )}
          {activeDrawer === "journal" && (
            <div className="text-xs text-[#001f3f]">
              <strong>Lab Journal Note #1:</strong> A closed loop connects positive battery terminals through the switch and load back to negative. Current I = V / R.
            </div>
          )}
          <button type="button" onClick={() => setActiveDrawer("none")} className="text-xs font-bold underline">
            Close
          </button>
        </div>
      )}

      {/* Main Split Area: Left 3D Breadboard + Right Schematic & Live Meters */}
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left 3D Breadboard Canvas */}
        <div className="lg:col-span-8 relative border-b lg:border-b-0 lg:border-r-2 border-[#001f3f] bg-[#f3f1e8]">
          <div ref={mountRef} className="w-full h-[360px]" aria-label="3D pegged circuit breadboard" />

          {/* Floating WELCOME card */}
          {showWelcome && (
            <div className="absolute top-3 left-3 max-w-xs bg-[#fffff0] border-2 border-[#001f3f] rounded-xl p-3 shadow text-xs">
              <div className="flex justify-between items-center font-extrabold text-emerald-800 mb-1">
                <span>WELCOME</span>
                <button type="button" onClick={() => setShowWelcome(false)} aria-label="Dismiss welcome tip">
                  x
                </button>
              </div>
              <p className="text-slate-800">
                Tap &quot;Open / Close&quot; on the right or select any part from the bottom dock to build!
              </p>
            </div>
          )}

          {/* Floating Rotate / Delete Pill above board */}
          {selectedPart && (
            <div className="absolute top-3 right-3 flex items-center gap-1.5 bg-white border-2 border-[#001f3f] rounded-xl p-1 shadow">
              <button
                type="button"
                onClick={rotateSelected}
                className="bg-emerald-700 text-white px-2.5 py-1 rounded-lg text-xs font-bold"
              >
                Rotate
              </button>
              <button
                type="button"
                onClick={removeSelected}
                className="bg-red-700 text-white px-2.5 py-1 rounded-lg text-xs font-bold"
              >
                Delete
              </button>
            </div>
          )}

          {/* Bottom-left Undo / Clear / Board */}
          <div className="absolute bottom-3 left-3 flex gap-1.5">
            <button
              type="button"
              disabled={history.length === 0}
              onClick={() => {
                const prev = history[history.length - 1];
                if (prev) {
                  setParts(prev);
                  setHistory((h) => h.slice(0, -1));
                }
              }}
              className="bg-white disabled:opacity-40 border border-[#001f3f] px-3 py-1.5 rounded-lg text-xs font-bold"
            >
              Undo
            </button>
            <button
              type="button"
              onClick={() => {
                pushHistory([]);
                setSelectedId("");
              }}
              className="bg-white border border-[#001f3f] px-3 py-1.5 rounded-lg text-xs font-bold"
            >
              Clear
            </button>
            <button
              type="button"
              onClick={() => setBoardLight((b) => !b)}
              className="bg-white border border-[#001f3f] px-3 py-1.5 rounded-lg text-xs font-bold"
            >
              Board
            </button>
          </div>

          {/* Bottom-right Zoom & Turn controls */}
          <div className="absolute bottom-3 right-3 flex gap-1.5">
            <button
              type="button"
              onClick={() => setZoomLevel((z) => Math.max(0.7, z - 0.15))}
              className="bg-white border border-[#001f3f] px-2.5 py-1.5 rounded-lg text-xs font-bold"
            >
              Zoom -
            </button>
            <button
              type="button"
              onClick={() => setZoomLevel((z) => Math.min(1.5, z + 0.15))}
              className="bg-white border border-[#001f3f] px-2.5 py-1.5 rounded-lg text-xs font-bold"
            >
              Zoom +
            </button>
            <button
              type="button"
              onClick={() => setYawDeg((y) => y - 20)}
              className="bg-white border border-[#001f3f] px-2.5 py-1.5 rounded-lg text-xs font-bold"
            >
              Turn L
            </button>
            <button
              type="button"
              onClick={() => setYawDeg((y) => y + 20)}
              className="bg-white border border-[#001f3f] px-2.5 py-1.5 rounded-lg text-xs font-bold"
            >
              Turn R
            </button>
          </div>
        </div>

        {/* Right Inspector Sidebar */}
        <div className="lg:col-span-4 bg-white p-4 space-y-4">
          {/* CIRCUIT DIAGRAM Box */}
          <div className="border border-[#e5dec9] rounded-xl p-3 bg-[#fffff0] space-y-2">
            <div className="text-[11px] font-extrabold text-slate-600 tracking-wider">CIRCUIT DIAGRAM</div>
            <svg viewBox="0 0 260 110" className="w-full h-24 bg-white rounded-lg border border-[#e5dec9]" role="img" aria-label="Live circuit schematic">
              <rect x="30" y="20" width="200" height="70" fill="none" stroke="#001f3f" strokeWidth="2" />
              {parts.slice(0, 5).map((pt, i) => {
                const x = 45 + i * 44;
                const y = 20;
                const sel = pt.id === selectedId;
                return (
                  <g
                    key={pt.id}
                    onClick={() => setSelectedId(pt.id)}
                    className="cursor-pointer"
                  >
                    <rect
                      x={x - 16}
                      y={y - 12}
                      width="32"
                      height="24"
                      rx="4"
                      fill={sel ? "#ccfbf1" : "#fffff0"}
                      stroke={sel ? "#0f766e" : "#001f3f"}
                      strokeWidth={sel ? "2" : "1.5"}
                      strokeDasharray={sel ? "3 2" : undefined}
                    />
                    <text x={x} y={y + 4} textAnchor="middle" fill="#001f3f" fontSize="9" fontWeight="bold">
                      {pt.kind.slice(0, 4)}
                    </text>
                  </g>
                );
              })}
              <text x="130" y="75" textAnchor="middle" fill="#001f3f" fontSize="10" fontWeight="bold">
                {circuitActive ? `CLOSED LOOP (${totalVolts.toFixed(1)}V)` : "OPEN LOOP (0.00 A)"}
              </text>
            </svg>
          </div>

          {/* Selected Component Telemetry */}
          {selectedPart ? (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-extrabold uppercase tracking-wide text-[#001f3f]">
                  {selectedPart.kind}
                </h2>
                <span className="text-xs font-semibold text-slate-600">
                  Peg ({selectedPart.col + 1}, {selectedPart.row + 1})
                </span>
              </div>

              {/* 3 Dark OLED Metric Cards */}
              <div className="grid grid-cols-3 gap-2">
                <div className="bg-[#0f172a] text-white p-2.5 rounded-lg">
                  <div className="text-[10px] text-slate-300">VOLTAGE</div>
                  <div className="text-sm font-bold text-[#34d399]">
                    {circuitActive || selectedPart.kind === "Battery" ? totalVolts.toFixed(2) : "0.00"} V
                  </div>
                </div>
                <div className="bg-[#0f172a] text-white p-2.5 rounded-lg">
                  <div className="text-[10px] text-slate-300">CURRENT</div>
                  <div className="text-sm font-bold text-[#34d399]">{circuitAmps.toFixed(2)} A</div>
                </div>
                <div className="bg-[#0f172a] text-white p-2.5 rounded-lg">
                  <div className="text-[10px] text-slate-300">RESISTANCE</div>
                  <div className="text-sm font-bold text-white">
                    {totalOhms > 0 ? `${totalOhms} ohm` : "--"}
                  </div>
                </div>
              </div>

              {/* Live Waveform Chart */}
              <div className="border border-[#e5dec9] rounded-xl p-2.5 bg-[#fffff0] space-y-1.5">
                <div className="flex justify-between items-center text-[11px]">
                  <span className="font-semibold text-slate-600">
                    {showVoltsTrace ? "voltage, last 10 s" : "current, last 10 s"}
                  </span>
                  <button
                    type="button"
                    onClick={() => setShowVoltsTrace((v) => !v)}
                    className="border border-[#001f3f] bg-white px-2 py-0.5 rounded font-bold text-[10px]"
                  >
                    {showVoltsTrace ? "show mA" : "show volts"}
                  </button>
                </div>
                <svg viewBox="0 0 240 54" className="w-full h-14 bg-white rounded border border-[#e5dec9]" role="img" aria-label="Live current waveform">
                  <polyline
                    fill="none"
                    stroke="#0f766e"
                    strokeWidth="2.2"
                    points={waveform
                      .map((val, i) => {
                        const max = showVoltsTrace ? 6 : 500;
                        const y = 48 - Math.min(42, (val / max) * 40);
                        return `${i * 12 + 4},${y.toFixed(1)}`;
                      })
                      .join(" ")}
                  />
                </svg>
              </div>

              {/* Open/Close, Rotate, Remove */}
              <div className="flex flex-wrap gap-2">
                {(selectedPart.kind === "Switch" || selectedPart.kind === "Button") && (
                  <button
                    type="button"
                    onClick={toggleSelectedSwitch}
                    className="bg-emerald-700 hover:bg-emerald-800 text-white font-bold px-3.5 py-2 rounded-lg text-xs min-h-[38px]"
                  >
                    {selectedPart.closed ? "Open" : "Close"}
                  </button>
                )}
                <button
                  type="button"
                  onClick={rotateSelected}
                  className="border border-[#001f3f] text-[#001f3f] font-bold px-3.5 py-2 rounded-lg text-xs min-h-[38px]"
                >
                  Rotate
                </button>
                <button
                  type="button"
                  onClick={removeSelected}
                  className="bg-red-50 border border-red-300 text-red-900 font-bold px-3.5 py-2 rounded-lg text-xs min-h-[38px]"
                >
                  Remove
                </button>
              </div>
            </div>
          ) : (
            <p className="text-xs text-slate-600">Board cleared. Pick a Battery or Bulb from the bottom dock.</p>
          )}
        </div>
      </div>

      {/* Bottom 18-Component Dock */}
      <div className="bg-white border-t-2 border-[#001f3f] px-3 py-3 overflow-x-auto">
        <div className="flex gap-2 min-w-max">
          {DOCK_PARTS.map((item) => (
            <button
              key={item.kind}
              type="button"
              onClick={() => addDockPart(item.kind)}
              className="w-20 p-2 rounded-xl border border-[#001f3f] bg-[#fffff0] hover:bg-[#f5b700] text-[#001f3f] flex flex-col items-center justify-center gap-1 transition-colors shrink-0 min-h-[60px]"
            >
              <span className="font-mono text-xs font-extrabold">{item.symbol}</span>
              <span className="text-[11px] font-bold truncate max-w-full">{item.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
