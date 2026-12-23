"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import * as THREE from "three";
import {
  downloadColoringSheet,
  POPUP_BOOK_META,
  POPUP_BOOK_SPREADS,
  type BookSpread,
  type PopUpCutoutSpec,
} from "@/data/popupBookSpreads";

/* -------------------- Procedural Canvas Textures -------------------- */

function wrapTextLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const words = text.split(" ");
  const lines: string[] = [];
  let current = "";
  for (const w of words) {
    const test = current ? `${current} ${w}` : w;
    if (ctx.measureText(test).width > maxWidth && current) {
      lines.push(current);
      current = w;
    } else {
      current = test;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function makeMeadowGroundTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 1024;
  const ctx = canvas.getContext("2d")!;

  const grad = ctx.createRadialGradient(512, 480, 60, 512, 512, 540);
  grad.addColorStop(0, "#84cc16");
  grad.addColorStop(0.55, "#65a30d");
  grad.addColorStop(1, "#3f6212");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1024, 1024);

  // Sunlit grass brushstrokes
  for (let i = 0; i < 650; i++) {
    const x = ((i * 197) % 1000) + 12;
    const y = ((i * 331) % 1000) + 12;
    ctx.strokeStyle = i % 3 === 0 ? "rgba(190,242,100,0.42)" : "rgba(54,83,20,0.28)";
    ctx.lineWidth = 2 + (i % 3);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + ((i % 2 === 0 ? 1 : -1) * 8), y - 16);
    ctx.stroke();
  }

  // Daisies, buttercups, and pink clovers scattered around the meadow
  const flowerColors = ["#ffffff", "#facc15", "#f472b6", "#fde047"];
  for (let i = 0; i < 150; i++) {
    const x = ((i * 271 + 47) % 960) + 32;
    const y = ((i * 419 + 83) % 960) + 32;
    const dist = Math.hypot(x - 512, y - 512);
    if (dist < 110) continue; // Keep clear directly beneath stump
    const color = flowerColors[i % flowerColors.length];
    ctx.fillStyle = color;
    for (let p = 0; p < 5; p++) {
      const ang = (p / 5) * Math.PI * 2;
      ctx.beginPath();
      ctx.arc(x + Math.cos(ang) * 5, y + Math.sin(ang) * 5, 3.2, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = "#ca8a04";
    ctx.beginPath();
    ctx.arc(x, y, 2.8, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeSkyBackdropTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext("2d")!;

  const sky = ctx.createLinearGradient(0, 0, 0, 512);
  sky.addColorStop(0, "#bae6fd");
  sky.addColorStop(0.5, "#fef9c3");
  sky.addColorStop(0.82, "#d9f99d");
  sky.addColorStop(1, "#84cc16");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 1024, 512);

  // Soft sunlit glow
  const glow = ctx.createRadialGradient(740, 175, 20, 740, 175, 290);
  glow.addColorStop(0, "rgba(254, 240, 138, 0.95)");
  glow.addColorStop(1, "rgba(254, 240, 138, 0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, 1024, 512);

  // Soft painted clouds
  ctx.fillStyle = "rgba(255, 255, 255, 0.78)";
  [
    [180, 110, 62],
    [240, 102, 48],
    [540, 88, 52],
    [595, 96, 40],
    [820, 118, 56],
  ].forEach(([cx, cy, r]) => {
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fill();
  });

  // Distant painterly meadow hill silhouette
  ctx.fillStyle = "rgba(77, 124, 15, 0.35)";
  ctx.beginPath();
  ctx.moveTo(0, 410);
  ctx.quadraticCurveTo(260, 315, 520, 385);
  ctx.quadraticCurveTo(790, 435, 1024, 340);
  ctx.lineTo(1024, 512);
  ctx.lineTo(0, 512);
  ctx.closePath();
  ctx.fill();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeBookCoverTexture(isBack: boolean): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 768;
  canvas.height = 1024;
  const ctx = canvas.getContext("2d")!;

  const grad = ctx.createLinearGradient(0, 0, 768, 1024);
  grad.addColorStop(0, "#001f3f");
  grad.addColorStop(0.65, "#0f345e");
  grad.addColorStop(1, "#1e3a8a");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 768, 1024);

  // Gold foil picture-book border
  ctx.strokeStyle = "#f5b700";
  ctx.lineWidth = 14;
  ctx.strokeRect(36, 36, 696, 952);
  ctx.lineWidth = 4;
  ctx.strokeRect(56, 56, 656, 912);

  // Meadow horizon inside cover medallion
  ctx.save();
  ctx.beginPath();
  ctx.arc(384, 540, 225, 0, Math.PI * 2);
  ctx.clip();
  const medSky = ctx.createLinearGradient(0, 300, 0, 770);
  medSky.addColorStop(0, "#fde68a");
  medSky.addColorStop(0.55, "#bae6fd");
  medSky.addColorStop(0.56, "#65a30d");
  medSky.addColorStop(1, "#3f6212");
  ctx.fillStyle = medSky;
  ctx.fillRect(150, 300, 480, 480);

  // Friendly elephant & tree emblem in medallion
  ctx.fillStyle = "#15803d";
  ctx.beginPath();
  ctx.arc(275, 535, 68, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#f5b700";
  ctx.beginPath();
  ctx.arc(430, 565, 66, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#fb923c";
  ctx.beginPath();
  ctx.arc(395, 545, 50, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  ctx.strokeStyle = "#f5b700";
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.arc(384, 540, 225, 0, Math.PI * 2);
  ctx.stroke();

  ctx.textAlign = "center";
  ctx.fillStyle = "#fde047";
  ctx.font = "bold 28px Georgia, serif";
  ctx.fillText(isBack ? "BACK COVER · NIRMAAN EDITION" : "INTERACTIVE POP-UP EDITION", 384, 145);

  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 56px Georgia, serif";
  ctx.fillText(isBack ? "Curious Minds," : "Nirmaan's", 384, 215);
  ctx.fillText(isBack ? "Warm Hearts" : "Pop-Up Meadow", 384, 278);

  ctx.fillStyle = "#e2e8f0";
  ctx.font = "24px sans-serif";
  ctx.fillText(
    isBack ? "25 Labs · 30 Playbooks · Family Planner" : "Scroll or tap to open every spread",
    384,
    875
  );

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeLeftPageTexture(spread: BookSpread): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 768;
  canvas.height = 1024;
  const ctx = canvas.getContext("2d")!;

  // Warm picture-book parchment base + spine shading on right edge
  const paperGrad = ctx.createLinearGradient(0, 0, 768, 0);
  paperGrad.addColorStop(0, "#fffef5");
  paperGrad.addColorStop(0.86, "#fefae8");
  paperGrad.addColorStop(1, "#e5dcc5");
  ctx.fillStyle = paperGrad;
  ctx.fillRect(0, 0, 768, 1024);

  // Subtle illustrated meadow strip along bottom of left page (matching picture-book style)
  const meadowGrad = ctx.createLinearGradient(0, 760, 0, 1024);
  meadowGrad.addColorStop(0, "rgba(190, 242, 100, 0)");
  meadowGrad.addColorStop(0.35, "rgba(163, 230, 53, 0.32)");
  meadowGrad.addColorStop(1, "rgba(101, 163, 13, 0.65)");
  ctx.fillStyle = meadowGrad;
  ctx.fillRect(0, 760, 768, 264);

  // Painted wildflowers at bottom corners
  const dotColors = ["#ffffff", "#facc15", "#f472b6"];
  for (let i = 0; i < 24; i++) {
    const x = 50 + ((i * 89) % 660);
    const y = 850 + ((i * 47) % 130);
    ctx.fillStyle = dotColors[i % dotColors.length];
    ctx.beginPath();
    ctx.arc(x, y, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#ca8a04";
    ctx.beginPath();
    ctx.arc(x, y, 3, 0, Math.PI * 2);
    ctx.fill();
  }

  // Printed Chapter Eyebrow & Page Headline
  ctx.textAlign = "left";
  ctx.fillStyle = "#92400e";
  ctx.font = "bold 22px sans-serif";
  ctx.fillText(spread.chapterLabel, 76, 132);

  ctx.fillStyle = "#001f3f";
  ctx.font = "italic bold 54px Georgia, serif";
  const titleLines = wrapTextLines(ctx, spread.title, 610);
  let y = 212;
  titleLines.forEach((line) => {
    ctx.fillText(line, 76, y);
    y += 64;
  });

  // Printed picture-book words on the left page!
  y += 22;
  ctx.fillStyle = "#1e293b";
  ctx.font = "31px Georgia, serif";
  for (const para of spread.words) {
    const lines = wrapTextLines(ctx, para, 600);
    for (const line of lines) {
      ctx.fillText(line, 76, y);
      y += 45;
    }
    y += 26;
  }

  // Page number bottom left
  ctx.fillStyle = "#64748b";
  ctx.font = "bold 22px sans-serif";
  ctx.fillText(`Page ${spread.spreadNumber * 2 - 1}`, 76, 972);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeRightPageTexture(spread: BookSpread): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 768;
  canvas.height = 1024;
  const ctx = canvas.getContext("2d")!;

  const grad = ctx.createLinearGradient(0, 0, 0, 1024);
  grad.addColorStop(0, spread.pageTint);
  grad.addColorStop(0.45, "#f0fdf4");
  grad.addColorStop(0.55, "#84cc16");
  grad.addColorStop(1, "#4d7c0f");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 768, 1024);

  // Subtle gutter shadow along left edge
  const spineShadow = ctx.createLinearGradient(0, 0, 90, 0);
  spineShadow.addColorStop(0, "rgba(0,0,0,0.16)");
  spineShadow.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = spineShadow;
  ctx.fillRect(0, 0, 90, 1024);

  // Rolling painted hills on the open right page
  ctx.fillStyle = "#65a30d";
  ctx.beginPath();
  ctx.moveTo(0, 560);
  ctx.quadraticCurveTo(380, 445, 768, 540);
  ctx.lineTo(768, 1024);
  ctx.lineTo(0, 1024);
  ctx.closePath();
  ctx.fill();

  // Scattered meadow flowers on right page
  const flowerColors = ["#ffffff", "#facc15", "#f472b6"];
  for (let i = 0; i < 32; i++) {
    const x = 60 + ((i * 137) % 650);
    const y = 600 + ((i * 97) % 360);
    ctx.fillStyle = flowerColors[i % flowerColors.length];
    ctx.beginPath();
    ctx.arc(x, y, 8, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.textAlign = "right";
  ctx.fillStyle = "#ecfccb";
  ctx.font = "bold 22px sans-serif";
  ctx.fillText(`Page ${spread.spreadNumber * 2}`, 700, 972);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeCutoutTexture(spec: PopUpCutoutSpec): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d")!;
  ctx.clearRect(0, 0, 512, 512);

  // Helper for white die-cut cardstock outline
  const strokeCardRim = () => {
    ctx.strokeStyle = "#fffff0";
    ctx.lineWidth = 14;
    ctx.lineJoin = "round";
  };

  if (spec.shape === "hello") {
    const letters = (spec.label || "HELLO!").split("");
    const palette = ["#ef4444", "#f59e0b", "#22c55e", "#0ea5e9", "#a855f7", "#f5b700"];
    ctx.font = "900 108px sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    const startX = 76;
    const step = 360 / Math.max(1, letters.length - 1);
    letters.forEach((ch, idx) => {
      const lx = startX + idx * step;
      const ly = 290 + Math.sin(idx * 0.9) * 14;
      ctx.lineWidth = 22;
      ctx.strokeStyle = "#fffff0";
      ctx.strokeText(ch, lx, ly);
      ctx.lineWidth = 6;
      ctx.strokeStyle = "#001f3f";
      ctx.strokeText(ch, lx, ly);
      ctx.fillStyle = palette[idx % palette.length];
      ctx.fillText(ch, lx, ly);
    });
  } else if (spec.shape === "tree" || spec.shape === "blossom") {
    // Trunk
    ctx.fillStyle = spec.accentColor;
    strokeCardRim();
    ctx.fillRect(218, 250, 76, 240);
    // Multi-puff leafy/blossom crown
    const puffs = [
      [256, 175, 118],
      [165, 225, 86],
      [345, 225, 86],
      [205, 130, 82],
      [310, 130, 82],
    ];
    puffs.forEach(([px, py, pr]) => {
      ctx.beginPath();
      ctx.arc(px, py, pr, 0, Math.PI * 2);
      ctx.strokeStyle = "#fffff0";
      ctx.lineWidth = 16;
      ctx.stroke();
      ctx.fillStyle = spec.color;
      ctx.fill();
    });
    if (spec.shape === "blossom") {
      // Little wooden rope swing hanging under branch
      ctx.strokeStyle = "#fef3c7";
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(310, 260);
      ctx.lineTo(310, 410);
      ctx.moveTo(368, 260);
      ctx.lineTo(368, 410);
      ctx.stroke();
      ctx.fillStyle = "#f5b700";
      ctx.fillRect(296, 405, 86, 18);
    }
  } else if (spec.shape === "sun") {
    // Stem holding pop-up sun above skyline
    ctx.strokeStyle = "#fefce8";
    ctx.lineWidth = 12;
    ctx.beginPath();
    ctx.moveTo(256, 508);
    ctx.lineTo(256, 250);
    ctx.stroke();
    // Rays
    ctx.fillStyle = spec.accentColor;
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      ctx.beginPath();
      ctx.arc(256 + Math.cos(a) * 116, 195 + Math.sin(a) * 116, 24, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.beginPath();
    ctx.arc(256, 195, 92, 0, Math.PI * 2);
    ctx.strokeStyle = "#fffff0";
    ctx.lineWidth = 14;
    ctx.stroke();
    ctx.fillStyle = spec.color;
    ctx.fill();
    // Smile
    ctx.fillStyle = "#001f3f";
    ctx.beginPath();
    ctx.arc(228, 182, 8, 0, Math.PI * 2);
    ctx.arc(284, 182, 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#001f3f";
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(256, 198, 30, 0.2, Math.PI - 0.2);
    ctx.stroke();
  } else if (spec.shape === "cloud") {
    ctx.strokeStyle = "#fefce8";
    ctx.lineWidth = 12;
    ctx.beginPath();
    ctx.moveTo(256, 508);
    ctx.lineTo(256, 240);
    ctx.stroke();
    const lobes = [
      [190, 195, 72],
      [260, 155, 86],
      [330, 195, 68],
      [260, 212, 74],
    ];
    lobes.forEach(([lx, ly, lr]) => {
      ctx.beginPath();
      ctx.arc(lx, ly, lr, 0, Math.PI * 2);
      ctx.strokeStyle = "#e0f2fe";
      ctx.lineWidth = 12;
      ctx.stroke();
      ctx.fillStyle = "#ffffff";
      ctx.fill();
    });
  } else if (spec.shape === "elephant") {
    // Die-cut friendly mascot character with gold star badge
    ctx.strokeStyle = "#fffff0";
    ctx.lineWidth = 18;
    ctx.beginPath();
    ctx.ellipse(256, 330, 118, 130, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = spec.color;
    ctx.fill();
    // Ears
    ctx.beginPath();
    ctx.arc(146, 175, 58, 0, Math.PI * 2);
    ctx.arc(366, 175, 58, 0, Math.PI * 2);
    ctx.strokeStyle = "#fffff0";
    ctx.lineWidth = 14;
    ctx.stroke();
    ctx.fillStyle = spec.color;
    ctx.fill();
    // Head
    ctx.beginPath();
    ctx.arc(256, 198, 96, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = spec.color;
    ctx.fill();
    // Inner face + eyes + warm gold badge
    ctx.fillStyle = "#fef3c7";
    ctx.beginPath();
    ctx.arc(256, 210, 62, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#001f3f";
    ctx.beginPath();
    ctx.arc(232, 195, 10, 0, Math.PI * 2);
    ctx.arc(280, 195, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#001f3f";
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.arc(256, 215, 22, 0.2, Math.PI - 0.2);
    ctx.stroke();
    // Gold badge
    ctx.fillStyle = "#f5b700";
    ctx.beginPath();
    ctx.arc(256, 335, 36, 0, Math.PI * 2);
    ctx.fill();
  } else if (spec.shape === "bridge") {
    ctx.strokeStyle = "#fffff0";
    ctx.lineWidth = 16;
    ctx.fillStyle = spec.color;
    ctx.fillRect(42, 340, 428, 48);
    ctx.strokeRect(42, 340, 428, 48);
    ctx.strokeStyle = spec.accentColor;
    ctx.lineWidth = 18;
    ctx.beginPath();
    ctx.moveTo(64, 340);
    ctx.lineTo(155, 190);
    ctx.lineTo(357, 190);
    ctx.lineTo(448, 340);
    ctx.stroke();
    ctx.fillStyle = spec.color;
    ctx.fillRect(70, 388, 56, 118);
    ctx.fillRect(386, 388, 56, 118);
  } else if (spec.shape === "sunflower") {
    ctx.fillStyle = spec.accentColor;
    ctx.fillRect(240, 240, 32, 268);
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      ctx.fillStyle = spec.color;
      ctx.beginPath();
      ctx.arc(256 + Math.cos(a) * 86, 170 + Math.sin(a) * 86, 34, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = "#78350f";
    ctx.beginPath();
    ctx.arc(256, 170, 56, 0, Math.PI * 2);
    ctx.fill();
  } else if (spec.shape === "rocket") {
    ctx.fillStyle = "#fffff0";
    ctx.beginPath();
    ctx.ellipse(256, 256, 86, 190, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = spec.color;
    ctx.beginPath();
    ctx.ellipse(256, 245, 70, 168, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = spec.accentColor;
    ctx.beginPath();
    ctx.arc(256, 210, 38, 0, Math.PI * 2);
    ctx.fill();
  } else if (spec.shape === "planet") {
    ctx.fillStyle = spec.color;
    ctx.beginPath();
    ctx.arc(256, 256, 98, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = spec.accentColor;
    ctx.lineWidth = 22;
    ctx.beginPath();
    ctx.ellipse(256, 265, 168, 42, -0.25, 0, Math.PI * 2);
    ctx.stroke();
  } else if (spec.shape === "castle") {
    ctx.fillStyle = "#fffff0";
    ctx.fillRect(102, 238, 308, 270);
    ctx.fillStyle = spec.color;
    ctx.fillRect(116, 250, 280, 256);
    ctx.fillRect(204, 130, 104, 180);
    ctx.fillStyle = spec.accentColor;
    ctx.beginPath();
    ctx.moveTo(256, 48);
    ctx.lineTo(324, 138);
    ctx.lineTo(188, 138);
    ctx.closePath();
    ctx.fill();
  } else {
    // Painted rolling hills
    ctx.fillStyle = spec.accentColor;
    ctx.beginPath();
    ctx.arc(170, 480, 170, Math.PI, 0);
    ctx.fill();
    ctx.fillStyle = spec.color;
    ctx.beginPath();
    ctx.arc(335, 490, 195, Math.PI, 0);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeButterflyTexture(color: string): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = color;
  ctx.strokeStyle = "#001f3f";
  ctx.lineWidth = 4;
  // Upper forewing & lower hindwing on right half
  ctx.beginPath();
  ctx.ellipse(54, 46, 46, 32, -0.35, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(46, 86, 34, 24, 0.35, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = "#fffff0";
  ctx.beginPath();
  ctx.arc(64, 42, 8, 0, Math.PI * 2);
  ctx.fill();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/** Update segmented sheet vertex positions to bend realistically while turning over the spine */
function bendTurnSheet(geometry: THREE.PlaneGeometry, turnFrac: number) {
  const pos = geometry.attributes.position as THREE.BufferAttribute;
  const w = 2.25;
  const baseAngle = turnFrac * Math.PI; // 0 (lying right) -> PI (lying left)
  const midCurve = Math.sin(turnFrac * Math.PI); // strongest curve at mid-flip!

  for (let i = 0; i < pos.count; i++) {
    // original geometry goes from u=0..1 across x in [0, w]
    const rowCol = i % 25;
    const u = rowCol / 24;
    const distFromSpine = u * w;
    // Slight lag near outer edge produces authentic paper curl!
    const lag = midCurve * Math.sin(u * Math.PI) * 0.48;
    const angle = Math.max(0, Math.min(Math.PI, baseAngle - lag));
    const px = Math.cos(angle) * distFromSpine;
    const py = Math.sin(angle) * distFromSpine + midCurve * Math.sin(u * Math.PI) * 0.16;
    pos.setX(i, px);
    pos.setY(i, py + 0.085);
  }
  pos.needsUpdate = true;
  geometry.computeVertexNormals();
}

export interface PopUpMeadowBookProps {
  variant?: "full" | "embedded";
}

export function PopUpMeadowBook({ variant = "full" }: PopUpMeadowBookProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollTrackRef = useRef<HTMLDivElement>(null);
  const targetProgressRef = useRef(0); // 0 = Cover floating, 1..4 = Spreads, 5 = Back Cover floating
  const currentProgressRef = useRef(0);
  const pointerRef = useRef({ x: 0, y: 0 });
  const [activePhase, setActivePhase] = useState(0);
  const [mobileFocus, setMobileFocus] = useState<"left" | "right">("left");
  const mobileFocusRef = useRef<"left" | "right">("left");
  const [emailInput, setEmailInput] = useState("");
  const [nlJoined, setNlJoined] = useState(false);

  useEffect(() => {
    mobileFocusRef.current = mobileFocus;
  }, [mobileFocus]);

  // Full-page scroll driver (only when whole page is the book)
  useEffect(() => {
    if (variant !== "full") return;
    const handleScroll = () => {
      const track = scrollTrackRef.current;
      if (!track) return;
      const rect = track.getBoundingClientRect();
      const totalScrollable = Math.max(1, track.offsetHeight - window.innerHeight);
      const scrolled = Math.max(0, Math.min(totalScrollable, -rect.top));
      const p = (scrolled / totalScrollable) * 5.1;
      targetProgressRef.current = p;

      if (p < 0.52) setActivePhase(0);
      else if (p < 1.52) setActivePhase(1);
      else if (p < 2.52) setActivePhase(2);
      else if (p < 3.52) setActivePhase(3);
      else if (p < 4.52) setActivePhase(4);
      else setActivePhase(5);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [variant]);

  const jumpToPhase = (phase: number) => {
    const clamped = Math.max(0, Math.min(5, phase));
    setActivePhase(clamped);
    setMobileFocus("left");
    targetProgressRef.current = clamped;

    if (variant === "full") {
      const track = scrollTrackRef.current;
      if (!track) return;
      const totalScrollable = Math.max(1, track.offsetHeight - window.innerHeight);
      const targetFrac = Math.min(1, clamped / 5.1);
      const topAbs = track.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({
        top: topAbs + targetFrac * totalScrollable,
        behavior: "smooth",
      });
    }
  };

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    } catch {
      return;
    }

    const w = container.clientWidth || 960;
    const h = container.clientHeight || 600;
    renderer.setSize(w, h);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xc7e6f5);
    scene.fog = new THREE.Fog(0xd9f99d, 11, 25);

    const camera = new THREE.PerspectiveCamera(36, w / h, 0.1, 60);
    camera.position.set(0, 3.1, 6.25);
    camera.lookAt(0, 0.82, 0);

    const hemi = new THREE.HemisphereLight(0xfffbeb, 0x3f6212, 1.05);
    scene.add(hemi);

    const sun = new THREE.DirectionalLight(0xfff7ed, 1.45);
    sun.position.set(4.5, 8.5, 5.2);
    sun.castShadow = true;
    sun.shadow.mapSize.set(1024, 1024);
    scene.add(sun);

    // Wide painted meadow ground
    const meadowTex = makeMeadowGroundTexture();
    const meadow = new THREE.Mesh(
      new THREE.CircleGeometry(20, 48),
      new THREE.MeshStandardMaterial({ map: meadowTex, roughness: 0.92 })
    );
    meadow.rotation.x = -Math.PI / 2;
    meadow.position.y = -0.62;
    meadow.receiveShadow = true;
    scene.add(meadow);

    // Curved sunlit meadow sky backdrop lowered nicely into frame
    const skyTex = makeSkyBackdropTexture();
    const skyDome = new THREE.Mesh(
      new THREE.CylinderGeometry(16, 16, 11, 36, 1, true, Math.PI * 0.62, Math.PI * 0.76),
      new THREE.MeshBasicMaterial({ map: skyTex, side: THREE.BackSide })
    );
    skyDome.position.set(0, 2.35, -2.2);
    scene.add(skyDome);

    // Mossy Stump with Flared Roots & Red-Capped Toadstools
    const stumpGroup = new THREE.Group();
    const barkMat = new THREE.MeshStandardMaterial({ color: 0x6b4423, roughness: 0.92 });
    const bark = new THREE.Mesh(new THREE.CylinderGeometry(1.22, 1.56, 0.78, 22), barkMat);
    bark.position.y = -0.25;
    bark.castShadow = true;
    bark.receiveShadow = true;
    const mossCap = new THREE.Mesh(
      new THREE.CylinderGeometry(1.3, 1.24, 0.14, 22),
      new THREE.MeshStandardMaterial({ color: 0x4d7c0f, roughness: 0.85 })
    );
    mossCap.position.y = 0.16;
    mossCap.receiveShadow = true;
    stumpGroup.add(bark, mossCap);

    // Red-capped fairy mushrooms at stump base
    const stemMat = new THREE.MeshStandardMaterial({ color: 0xfef3c7, roughness: 0.6 });
    const capMat = new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.45 });
    [
      { x: -1.18, z: 1.05, s: 1.0 },
      { x: -0.92, z: 1.22, s: 0.68 },
      { x: 1.22, z: 0.92, s: 0.75 },
    ].forEach((m) => {
      const mStem = new THREE.Mesh(new THREE.CylinderGeometry(0.06 * m.s, 0.08 * m.s, 0.22 * m.s, 10), stemMat);
      mStem.position.set(m.x, -0.5, m.z);
      const mCap = new THREE.Mesh(
        new THREE.SphereGeometry(0.18 * m.s, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.52),
        capMat
      );
      mCap.position.set(m.x, -0.4 * m.s, m.z);
      stumpGroup.add(mStem, mCap);
    });
    scene.add(stumpGroup);

    // Pre-generate textures for each spread (+ un-mirrored clone textures for turning page back face)
    const coverFrontTex = makeBookCoverTexture(false);
    const coverBackTex = makeBookCoverTexture(true);
    const leftTextures = POPUP_BOOK_SPREADS.map((sp) => makeLeftPageTexture(sp));
    const rightTextures = POPUP_BOOK_SPREADS.map((sp) => makeRightPageTexture(sp));
    const leftTurnBackTextures = leftTextures.map((src) => {
      const cloned = new THREE.CanvasTexture(src.image);
      cloned.colorSpace = THREE.SRGBColorSpace;
      cloned.wrapS = THREE.RepeatWrapping;
      cloned.repeat.x = -1;
      cloned.offset.x = 1;
      return cloned;
    });

    // Rounded book root
    const bookRoot = new THREE.Group();
    scene.add(bookRoot);

    const coverBoardMat = new THREE.MeshStandardMaterial({ map: coverFrontTex, roughness: 0.45 });
    const backBoardMat = new THREE.MeshStandardMaterial({ map: coverBackTex, roughness: 0.45 });
    const bindingEdgeMat = new THREE.MeshStandardMaterial({ color: 0x001f3f, roughness: 0.5 });
    const spineMat = new THREE.MeshStandardMaterial({ color: 0xf5b700, metalness: 0.25, roughness: 0.35 });

    // Spine bar
    const spine = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.14, 3.12), spineMat);
    bookRoot.add(spine);

    // Left Hinge Assembly (Front Cover sits cleanly ON TOP when closed -> settles flush when open)
    const leftPivot = new THREE.Group();
    const leftBoard = new THREE.Mesh(new THREE.BoxGeometry(2.35, 0.08, 3.06), bindingEdgeMat);
    leftBoard.position.set(-1.18, -0.06, 0);
    leftBoard.castShadow = true;

    const frontCoverFace = new THREE.Mesh(new THREE.PlaneGeometry(2.3, 3.0), coverBoardMat);
    frontCoverFace.geometry.rotateX(Math.PI / 2);
    frontCoverFace.geometry.rotateY(Math.PI);
    frontCoverFace.position.set(-1.18, -0.105, 0);

    const leftPaperMat = new THREE.MeshStandardMaterial({
      map: leftTextures[0],
      roughness: 0.78,
    });
    const leftPageGeo = new THREE.PlaneGeometry(2.24, 2.94, 18, 4);
    const lPos = leftPageGeo.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < lPos.count; i++) {
      const px = lPos.getX(i);
      const u = (px + 1.12) / 2.24; // 0 left outer -> 1 spine
      lPos.setZ(i, Math.sin(u * Math.PI) * 0.09);
    }
    leftPageGeo.computeVertexNormals();
    const leftPageMesh = new THREE.Mesh(leftPageGeo, leftPaperMat);
    leftPageMesh.rotation.x = -Math.PI / 2;
    leftPageMesh.position.set(-1.14, 0.0, 0);
    leftPageMesh.receiveShadow = true;

    leftPivot.add(leftBoard, frontCoverFace, leftPageMesh);
    bookRoot.add(leftPivot);

    // Right Assembly (Back Cover + Right Illustrated Spread Page)
    const rightPivot = new THREE.Group();
    const rightBoard = new THREE.Mesh(new THREE.BoxGeometry(2.35, 0.07, 3.06), backBoardMat);
    rightBoard.position.set(1.18, -0.05, 0);
    rightBoard.castShadow = true;

    const rightPaperMat = new THREE.MeshStandardMaterial({
      map: rightTextures[0],
      roughness: 0.78,
    });
    const rightPageGeo = new THREE.PlaneGeometry(2.24, 2.94, 18, 4);
    const rPos = rightPageGeo.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < rPos.count; i++) {
      const px = rPos.getX(i);
      const u = (px + 1.12) / 2.24;
      rPos.setZ(i, Math.sin(u * Math.PI) * 0.09);
    }
    rightPageGeo.computeVertexNormals();
    const rightPageMesh = new THREE.Mesh(rightPageGeo, rightPaperMat);
    rightPageMesh.rotation.x = -Math.PI / 2;
    rightPageMesh.position.set(1.14, 0.01, 0);
    rightPageMesh.receiveShadow = true;

    rightPivot.add(rightBoard, rightPageMesh);
    bookRoot.add(rightPivot);

    // Animated Curving Turning Sheet (two-sided materials: un-mirrored front AND back!)
    const turnSheetGeo = new THREE.PlaneGeometry(2.25, 2.94, 24, 6);
    turnSheetGeo.translate(1.125, 0, 0); // pivot at x = 0
    turnSheetGeo.rotateX(-Math.PI / 2);
    const turnFrontMat = new THREE.MeshStandardMaterial({
      map: rightTextures[0],
      side: THREE.FrontSide,
      roughness: 0.75,
    });
    const turnBackMat = new THREE.MeshStandardMaterial({
      map: leftTurnBackTextures[1] || leftTurnBackTextures[0],
      side: THREE.BackSide,
      roughness: 0.75,
    });
    const turnGroup = new THREE.Group();
    const turnFrontMesh = new THREE.Mesh(turnSheetGeo, turnFrontMat);
    turnFrontMesh.castShadow = true;
    const turnBackMesh = new THREE.Mesh(turnSheetGeo, turnBackMat);
    turnGroup.add(turnFrontMesh, turnBackMesh);
    turnGroup.visible = false;
    bookRoot.add(turnGroup);

    // Hinged Pop-Up Cutout Assemblies (1 group per spread, each child hinged at bottom edge!)
    const spreadCutoutHinges: { spreadIdx: number; hinges: THREE.Group[]; root: THREE.Group }[] =
      POPUP_BOOK_SPREADS.map((spread, spreadIdx) => {
        const root = new THREE.Group();
        root.position.set(1.14, 0.11, 0); // sits right on top of the right page

        const hinges: THREE.Group[] = [];
        spread.cutouts.forEach((spec, cIdx) => {
          const hinge = new THREE.Group();
          hinge.position.set(spec.x, 0, spec.z);

          const tex = makeCutoutTexture(spec);
          const cutoutMat = new THREE.MeshStandardMaterial({
            map: tex,
            transparent: true,
            alphaTest: 0.15,
            side: THREE.DoubleSide,
            roughness: 0.65,
          });
          const plane = new THREE.Mesh(
            new THREE.PlaneGeometry(spec.width, spec.height),
            cutoutMat
          );
          // Shift plane up so bottom rests cleanly along hinge X axis!
          plane.position.y = spec.height * 0.5;
          plane.castShadow = true;
          hinge.add(plane);

          // Tiny slanted paper easel tab behind each cutout for physical pop-up feel
          const strut = new THREE.Mesh(
            new THREE.PlaneGeometry(0.12, spec.height * 0.45),
            new THREE.MeshStandardMaterial({ color: 0xfefae8, side: THREE.DoubleSide })
          );
          strut.position.set(0, spec.height * 0.22, -0.09);
          strut.rotation.x = 0.42;
          hinge.add(strut);

          hinge.userData.stagger = cIdx * 0.05;
          hinges.push(hinge);
          root.add(hinge);
        });

        rightPivot.add(root);
        return { spreadIdx, hinges, root };
      });

    // Butterflies & Drifting Blossom Petals
    const bColors = ["#f5b700", "#fb7185", "#38bdf8", "#fde047", "#a78bfa", "#34d399"];
    const butterflies: {
      group: THREE.Group;
      wingL: THREE.Mesh;
      wingR: THREE.Mesh;
      pos: THREE.Vector3;
      vel: THREE.Vector3;
      home: THREE.Vector3;
    }[] = [];

    for (let i = 0; i < 6; i++) {
      const bGroup = new THREE.Group();
      const bTex = makeButterflyTexture(bColors[i % bColors.length]);
      const wingMat = new THREE.MeshStandardMaterial({
        map: bTex,
        transparent: true,
        alphaTest: 0.15,
        side: THREE.DoubleSide,
        roughness: 0.45,
      });
      const wingGeo = new THREE.PlaneGeometry(0.32, 0.32);
      wingGeo.translate(0.16, 0, 0);
      const wingR = new THREE.Mesh(wingGeo, wingMat);
      wingR.rotation.x = -Math.PI / 2;
      const wingL = new THREE.Mesh(wingGeo, wingMat);
      wingL.rotation.x = -Math.PI / 2;
      wingL.scale.x = -1;
      bGroup.add(wingL, wingR);

      const home = new THREE.Vector3(
        (i - 2.5) * 1.15,
        1.15 + (i % 3) * 0.38,
        i % 2 === 0 ? -1.1 : 1.05
      );
      bGroup.position.copy(home);
      scene.add(bGroup);
      butterflies.push({
        group: bGroup,
        wingL,
        wingR,
        pos: home.clone(),
        vel: new THREE.Vector3(),
        home,
      });
    }

    // Floating meadow golden pollen particles
    const petalCount = 36;
    const petalPositions = new Float32Array(petalCount * 3);
    for (let i = 0; i < petalCount; i++) {
      petalPositions[i * 3] = ((i * 1.7) % 10) - 5;
      petalPositions[i * 3 + 1] = 0.2 + ((i * 0.9) % 3.2);
      petalPositions[i * 3 + 2] = ((i * 1.3) % 6) - 3;
    }
    const petalGeo = new THREE.BufferGeometry();
    petalGeo.setAttribute("position", new THREE.BufferAttribute(petalPositions, 3));
    const petals = new THREE.Points(
      petalGeo,
      new THREE.PointsMaterial({ color: 0xfef08a, size: 0.075, transparent: true, opacity: 0.8 })
    );
    scene.add(petals);

    const onPointerMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      pointerRef.current.x = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
      pointerRef.current.y = -((e.clientY - rect.top) / Math.max(1, rect.height)) * 2 + 1;
    };
    window.addEventListener("mousemove", onPointerMove);

    let rafId = 0;
    const clock = new THREE.Clock();
    const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    let lastTextureSpread = 0;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      // Smoothly ease current progress toward target progress
      currentProgressRef.current +=
        (targetProgressRef.current - currentProgressRef.current) * 0.14;
      const p = currentProgressRef.current;

      // Cover opening/closing factor (0 on cover <=0.22 or back cover >=4.75; 1 when open 0.75..4.15)
      const openFactor =
        p < 0.22
          ? 0
          : p < 0.72
          ? (p - 0.22) / 0.5
          : p <= 4.15
          ? 1
          : Math.max(0, 1 - (p - 4.15) / 0.6);

      const bob = Math.sin(t * 1.8) * 0.1;
      bookRoot.position.y = (1 - openFactor) * (0.72 + bob) + openFactor * 0.28;
      bookRoot.rotation.y = (1 - openFactor) * Math.sin(t * 0.65) * 0.15;
      bookRoot.rotation.x = p > 4.4 ? -0.32 * Math.min(1, p - 4.4) : 0;

      // Lift left pivot gently while closed so cover sits cleanly ON TOP of right pages without z-fighting
      leftPivot.position.y = (1 - openFactor) * 0.08 + openFactor * 0.01;
      leftPivot.rotation.z = -(1 - openFactor) * Math.PI * 0.99;

      // Determine active spread index (0..3) and fractional page turn between spreads
      const spreadFloat = Math.max(0, Math.min(3, p - 1));
      const baseSpreadIdx = Math.min(3, Math.floor(spreadFloat));
      const frac = spreadFloat - baseSpreadIdx; // 0..1 between spread N and N+1

      const displayedIdx = frac > 0.52 ? Math.min(3, baseSpreadIdx + 1) : baseSpreadIdx;
      if (displayedIdx !== lastTextureSpread) {
        leftPaperMat.map = leftTextures[displayedIdx];
        leftPaperMat.needsUpdate = true;
        rightPaperMat.map = rightTextures[displayedIdx];
        rightPaperMat.needsUpdate = true;
        lastTextureSpread = displayedIdx;
      }

      // Show curving turning sheet only during active inter-spread flip
      if (openFactor > 0.88 && frac > 0.12 && frac < 0.88 && baseSpreadIdx < 3) {
        turnGroup.visible = true;
        const turnFrac = (frac - 0.12) / 0.76;
        bendTurnSheet(turnSheetGeo, turnFrac);
        turnFrontMat.map = rightTextures[baseSpreadIdx];
        turnFrontMat.needsUpdate = true;
        turnBackMat.map = leftTurnBackTextures[baseSpreadIdx + 1];
        turnBackMat.needsUpdate = true;
      } else {
        turnGroup.visible = false;
      }

      // Hinged pop-up cutouts: stand upright (0 rad) when spread lands, fold flat (-PI/2) before next page turns!
      spreadCutoutHinges.forEach(({ spreadIdx, root, hinges }) => {
        const dist = Math.abs(p - (spreadIdx + 1));
        const active = openFactor > 0.55 ? Math.max(0, Math.min(1, (1 - dist * 1.6) * openFactor)) : 0;
        root.visible = active > 0.02;
        if (root.visible) {
          hinges.forEach((hinge) => {
            const staggered = Math.max(
              0,
              Math.min(1, (active - (hinge.userData.stagger || 0)) / 0.7)
            );
            const eased = 1 - Math.pow(1 - staggered, 3);
            hinge.rotation.x = -(1 - eased) * (Math.PI * 0.49);
          });
        }
      });

      // Responsive camera: on phone (<768px), read left page then glide to right pop-ups!
      const isPhone = window.innerWidth < 768;
      if (isPhone && openFactor > 0.55) {
        const targetX = mobileFocusRef.current === "left" ? -1.08 : 1.08;
        camera.position.x += (targetX - camera.position.x) * 0.08;
        camera.position.z = 5.2;
        camera.lookAt(camera.position.x, 0.55, 0);
      } else {
        camera.position.x += (0 - camera.position.x) * 0.08;
        camera.position.z = 6.25;
        camera.lookAt(0, 0.82, 0);
      }

      // Butterflies dart swiftly away from cursor
      const cursorWorld = new THREE.Vector3(
        pointerRef.current.x * 4.4,
        1.25 + pointerRef.current.y * 1.4,
        0.4
      );
      butterflies.forEach((b, i) => {
        if (!reducedMotion) {
          b.wingL.rotation.z = -Math.sin(t * 15 + i) * 0.72;
          b.wingR.rotation.z = Math.sin(t * 15 + i) * 0.72;
        }
        const away = b.pos.clone().sub(cursorWorld);
        const d = away.length();
        if (d < 2.35 && d > 0.01) {
          b.vel.add(away.normalize().multiplyScalar(0.065));
        }
        const pullHome = b.home
          .clone()
          .add(new THREE.Vector3(Math.sin(t * 0.9 + i) * 0.4, Math.cos(t * 1.4 + i) * 0.25, 0))
          .sub(b.pos)
          .multiplyScalar(0.022);
        b.vel.add(pullHome);
        b.vel.multiplyScalar(0.88);
        b.pos.add(b.vel);
        b.group.position.copy(b.pos);
        b.group.rotation.y = Math.atan2(b.vel.x, b.vel.z);
      });

      if (!reducedMotion) {
        const pArr = petalGeo.attributes.position as THREE.BufferAttribute;
        for (let i = 0; i < petalCount; i++) {
          let py = pArr.getY(i) + 0.004;
          if (py > 3.6) py = 0.2;
          pArr.setY(i, py);
          pArr.setX(i, pArr.getX(i) + Math.sin(t + i) * 0.003);
        }
        pArr.needsUpdate = true;
      }

      renderer.render(scene, camera);
    };
    animate();

    const onResize = () => {
      if (!container) return;
      const rw = container.clientWidth || 960;
      const rh = container.clientHeight || 600;
      camera.aspect = rw / rh;
      camera.updateProjectionMatrix();
      renderer.setSize(rw, rh);
    };
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onPointerMove);
      window.removeEventListener("resize", onResize);
      renderer.dispose();
    };
  }, []);

  const currentSpread =
    activePhase >= 1 && activePhase <= 4 ? POPUP_BOOK_SPREADS[activePhase - 1] : null;

  const viewportContent = (
    <div className={variant === "full" ? "sticky top-16 h-[calc(100vh-4rem)] w-full overflow-hidden" : "relative h-[520px] sm:h-[600px] w-full overflow-hidden rounded-3xl border-4 border-[#001f3f] shadow-2xl"}>
      {/* Painted Meadow + Curving Pop-Up Book WebGL Canvas */}
      <div
        ref={containerRef}
        className="w-full h-full"
        aria-label="Interactive 3D Pop-Up Meadow Picture Book"
      />

      {/* Top Corner Book Title & Fullscreen / Explorer Pills (clean HUD style) */}
      <div className="pointer-events-none absolute top-4 left-4 right-4 z-20 flex flex-wrap items-center justify-between gap-2">
        <div className="pointer-events-auto bg-[#fffff0]/95 border border-[#001f3f] text-[#001f3f] px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-extrabold shadow-md">
          Nirmaan <span className="text-[#92400e]">&amp; Meadow</span>
        </div>

        <div className="pointer-events-auto flex flex-wrap items-center gap-2">
          {variant === "embedded" && (
            <Link
              href="/storybook"
              className="bg-[#001f3f] hover:bg-[#0a2a4d] text-white px-3.5 py-1.5 rounded-full text-xs font-bold shadow-md"
            >
              Full-Page Scroll Book -&gt;
            </Link>
          )}
          <Link
            href="/games"
            className="bg-[#fffff0]/95 hover:bg-white border border-[#001f3f] text-[#001f3f] px-3.5 py-1.5 rounded-full text-xs font-bold shadow-md"
          >
            Explore 25 Labs -&gt;
          </Link>
        </div>
      </div>

      {/* Cover Floating Action (over stump, matches reference template) */}
      {activePhase === 0 && (
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2.5 text-center w-[92%] max-w-md">
          <div className="bg-[#fffff0]/95 border border-[#001f3f] text-[#001f3f] px-4 py-1.5 rounded-full text-xs font-bold shadow">
            {POPUP_BOOK_META.subtitle} · Move cursor to scatter butterflies
          </div>
          <button
            type="button"
            onClick={() => jumpToPhase(1)}
            className="bg-[#ef4444] hover:bg-red-600 text-white font-extrabold px-6 py-3 rounded-full text-sm sm:text-base shadow-xl min-h-[44px] transition-transform active:scale-95"
          >
            Open the book -&gt;
          </button>
        </div>
      )}

      {/* Open Spread Real Page Buttons + Page Turner (`<- 1 / 4 ->`) */}
      {currentSpread && (
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2.5 w-[94%] max-w-3xl pointer-events-none">
          {/* Interactive Page Button Laid Onto Lower Left Page Edge */}
          <div className="pointer-events-auto flex flex-wrap items-center justify-center gap-2 bg-[#fffff0]/95 border-2 border-[#001f3f] px-4 py-2.5 rounded-2xl shadow-xl">
            <span className="text-xs font-bold text-[#92400e] hidden sm:inline">
              {currentSpread.title}:
            </span>
            {currentSpread.actionType === "newsletter" ? (
              nlJoined ? (
                <span className="text-xs font-bold text-emerald-800">
                  Subscribed {emailInput}!
                </span>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!emailInput.includes("@")) return;
                    setNlJoined(true);
                  }}
                  className="flex items-center gap-2"
                >
                  <label htmlFor={`nl-${variant}`} className="sr-only">
                    Parent email
                  </label>
                  <input
                    id={`nl-${variant}`}
                    type="email"
                    required
                    value={emailInput}
                    onChange={(e) => setEmailInput(e.target.value)}
                    placeholder="parent@example.com"
                    className="px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-xs text-[#001f3f]"
                  />
                  <button
                    type="submit"
                    className="bg-[#f5b700] hover:bg-amber-300 text-[#001f3f] font-bold px-3.5 py-1.5 rounded-lg text-xs"
                  >
                    {currentSpread.actionLabel}
                  </button>
                </form>
              )
            ) : currentSpread.actionType === "coloring" ? (
              <button
                type="button"
                onClick={downloadColoringSheet}
                className="bg-[#f5b700] hover:bg-amber-300 text-[#001f3f] font-bold px-4 py-2 rounded-xl text-xs min-h-[36px]"
              >
                {currentSpread.actionLabel}
              </button>
            ) : (
              <Link
                href={currentSpread.actionHref || "/games"}
                className="bg-[#001f3f] hover:bg-[#0a2a4d] text-white font-bold px-4 py-2 rounded-xl text-xs min-h-[36px] inline-flex items-center"
              >
                {currentSpread.actionLabel}
              </Link>
            )}

            {/* Mobile Left-Page -> Pop-Ups Camera Glide Switcher */}
            <button
              type="button"
              onClick={() => setMobileFocus((m) => (m === "left" ? "right" : "left"))}
              className="md:hidden bg-[#faf7e8] border border-[#001f3f] text-[#001f3f] font-bold px-3 py-1.5 rounded-lg text-xs"
            >
              {mobileFocus === "left" ? "Glide to Pop-Ups ->" : "<- Read Page"}
            </button>
          </div>

          {/* Center Page Pager (`<-  1 / 4  ->`) */}
          <div className="pointer-events-auto flex items-center gap-2 bg-[#fffff0]/95 border border-[#001f3f] text-[#001f3f] px-3 py-1.5 rounded-full shadow-lg text-xs font-extrabold">
            <button
              type="button"
              aria-label="Previous spread"
              onClick={() => jumpToPhase(activePhase - 1)}
              className="w-8 h-8 rounded-full hover:bg-[#faf7e8] flex items-center justify-center font-bold"
            >
              &lt;-
            </button>
            <span className="px-2">
              {currentSpread.spreadNumber} / {POPUP_BOOK_SPREADS.length}
            </span>
            <button
              type="button"
              aria-label="Next spread"
              onClick={() => jumpToPhase(activePhase + 1)}
              className="w-8 h-8 rounded-full hover:bg-[#faf7e8] flex items-center justify-center font-bold"
            >
              -&gt;
            </button>
            <button
              type="button"
              onClick={() => jumpToPhase(5)}
              className="ml-1 pl-2 border-l border-[#e5dec9] text-[#92400e] hover:underline"
            >
              Back Cover
            </button>
          </div>
        </div>
      )}

      {/* Back Cover Closing Footer */}
      {activePhase === 5 && (
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 max-w-xl w-[92%] bg-[#001f3f]/95 text-white border-2 border-[#f5b700] rounded-2xl p-5 space-y-3 shadow-2xl text-center">
          <div className="text-xs font-bold text-[#f5b700]">BACK COVER</div>
          <h2 className="font-display text-2xl font-bold">{POPUP_BOOK_META.title}</h2>
          <p className="text-xs text-slate-200">{POPUP_BOOK_META.backCoverNote}</p>
          <div className="flex flex-wrap justify-center gap-2 pt-1">
            {POPUP_BOOK_META.footerLinks.map((fl) => (
              <Link
                key={fl.href}
                href={fl.href}
                className="bg-white/10 hover:bg-white/20 px-3 py-2 rounded-lg text-xs font-bold"
              >
                {fl.label}
              </Link>
            ))}
            <button
              type="button"
              onClick={() => jumpToPhase(0)}
              className="bg-[#f5b700] text-[#001f3f] font-bold px-3.5 py-2 rounded-lg text-xs"
            >
              Re-open Cover
            </button>
          </div>
        </div>
      )}
    </div>
  );

  if (variant === "embedded") {
    return viewportContent;
  }

  return (
    <div ref={scrollTrackRef} className="relative h-[480vh] bg-[#c7e6f5]">
      {viewportContent}
    </div>
  );
}
