"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";

export interface ThreeDSceneProps {
  slug: string;
  controlValue: string;
  coinsCount?: number;
  replayTrigger?: number;
  viewPreset?: "default" | "above";
  heightClass?: string;
  bookTitle?: string;
  pageLabel?: string;
  pageTitle?: string;
  paragraphs?: string[];
  keyRule?: string;
  figureCaption?: string;
}

function makeTextbookLeftPageTexture(
  bookTitle: string,
  pageLabel: string,
  pageTitle: string,
  paragraphs: string[],
  keyRule: string
): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 768;
  canvas.height = 1024;
  const ctx = canvas.getContext("2d")!;

  const grad = ctx.createLinearGradient(0, 0, 768, 0);
  grad.addColorStop(0, "#fffef4");
  grad.addColorStop(0.88, "#fbf6e5");
  grad.addColorStop(1, "#ddd5c0");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 768, 1024);

  // Header hairline
  ctx.fillStyle = "#92400e";
  ctx.font = "bold 20px sans-serif";
  ctx.fillText(bookTitle.toUpperCase(), 64, 82);
  ctx.strokeStyle = "#cbd5e1";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(64, 100);
  ctx.lineTo(688, 100);
  ctx.stroke();

  // Page section label
  ctx.fillStyle = "#c2410c";
  ctx.font = "bold 24px sans-serif";
  ctx.fillText(pageLabel.toUpperCase(), 64, 152);

  // Printed serif heading (matching Structure Lab screenshot!)
  ctx.fillStyle = "#0f172a";
  ctx.font = "italic bold 48px Georgia, serif";
  ctx.fillText(pageTitle, 64, 218);

  // Body lines
  ctx.fillStyle = "#334155";
  ctx.font = "27px Georgia, serif";
  let y = 285;
  paragraphs.slice(0, 2).forEach((para) => {
    const words = para.split(" ");
    let line = "";
    for (const w of words) {
      const test = line ? `${line} ${w}` : w;
      if (ctx.measureText(test).width > 610 && line) {
        ctx.fillText(line, 64, y);
        y += 38;
        line = w;
      } else {
        line = test;
      }
    }
    if (line) {
      ctx.fillText(line, 64, y);
      y += 54;
    }
  });

  // Rounded highlighted rule box on the page (`deeper beam -> much stronger` / `a = F / m`)
  const boxY = Math.max(540, y + 18);
  ctx.strokeStyle = "#c2410c";
  ctx.lineWidth = 4;
  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.roundRect(64, boxY, 620, 96, 18);
  ctx.fill();
  ctx.stroke();

  ctx.textAlign = "center";
  ctx.fillStyle = "#001f3f";
  ctx.font = "italic bold 32px Georgia, serif";
  ctx.fillText(keyRule, 374, boxY + 58);

  // Footer rule & page note
  ctx.textAlign = "left";
  ctx.fillStyle = "#64748b";
  ctx.font = "italic 22px Georgia, serif";
  ctx.fillText("Experiment directly with the pop-up model on the opposite page.", 64, 860);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeTextbookRightPageTexture(bookTitle: string, caption: string): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 768;
  canvas.height = 1024;
  const ctx = canvas.getContext("2d")!;

  const grad = ctx.createLinearGradient(0, 0, 768, 0);
  grad.addColorStop(0, "#ddd5c0");
  grad.addColorStop(0.12, "#fbf6e5");
  grad.addColorStop(1, "#fffef4");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 768, 1024);

  // Header
  ctx.textAlign = "right";
  ctx.fillStyle = "#92400e";
  ctx.font = "bold 20px sans-serif";
  ctx.fillText(bookTitle.toUpperCase(), 700, 82);
  ctx.strokeStyle = "#cbd5e1";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(80, 100);
  ctx.lineTo(700, 100);
  ctx.stroke();

  // Dashed engineering placement box on right page (seen under bridge in Structure Lab screenshot!)
  ctx.save();
  ctx.setLineDash([12, 10]);
  ctx.strokeStyle = "#94a3b8";
  ctx.lineWidth = 3;
  ctx.strokeRect(110, 290, 560, 420);
  ctx.restore();

  // Figure caption
  ctx.textAlign = "center";
  ctx.fillStyle = "#475569";
  ctx.font = "italic 25px Georgia, serif";
  ctx.fillText(caption, 384, 940);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function ThreeDSceneCanvas({
  slug,
  controlValue,
  coinsCount = 0,
  replayTrigger = 0,
  viewPreset = "default",
  heightClass = "h-[360px] lg:h-[520px]",
  bookTitle = "CHAPTER 1 · INTERACTIVE TEXTBOOK",
  pageLabel = "PAGE 1.2 · SHAPE & DEPTH",
  pageTitle = "Folds make paper strong",
  paragraphs = [
    "Fold a flat sheet into a U-channel or roll it into a tube so material sits far from the center.",
    "Depth lets the beam resist bending under heavy weight without adding extra material.",
  ],
  keyRule = "deeper beam -> much stronger",
  figureCaption = "Figure 1.2: Interactive 3D model on open page",
}: ThreeDSceneProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const [webglError, setWebglError] = useState(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    } catch {
      setWebglError(true);
      return;
    }

    const width = container.clientWidth || 640;
    const height = container.clientHeight || 420;
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x162235);

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    if (viewPreset === "above") {
      camera.position.set(0, 7.2, 2.2);
    } else {
      camera.position.set(0, 3.7, 6.2);
    }

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.maxPolarAngle = Math.PI / 2 - 0.06;
    controls.minDistance = 2.5;
    controls.maxDistance = 13;
    controls.target.set(0, 0.45, 0);
    controls.update();

    const hemi = new THREE.HemisphereLight(0xfffff0, 0x1e293b, 0.95);
    scene.add(hemi);

    const dirLight = new THREE.DirectionalLight(0xfffbeb, 1.35);
    dirLight.position.set(4, 7, 5);
    dirLight.castShadow = true;
    dirLight.shadow.mapSize.width = 1024;
    dirLight.shadow.mapSize.height = 1024;
    scene.add(dirLight);

    // Classroom desk & yellow sticky note accent
    const desk = new THREE.Mesh(
      new THREE.BoxGeometry(16, 0.4, 11),
      new THREE.MeshStandardMaterial({ color: 0x263244, roughness: 0.85 })
    );
    desk.position.y = -0.35;
    desk.receiveShadow = true;
    scene.add(desk);

    const sticky = new THREE.Mesh(
      new THREE.BoxGeometry(0.95, 0.02, 0.95),
      new THREE.MeshStandardMaterial({ color: 0xfef08a, roughness: 0.6 })
    );
    sticky.position.set(3.9, -0.14, -1.2);
    sticky.rotation.y = 0.28;
    scene.add(sticky);

    // Open 3D Spiral-Bound Pop-Up Textbook with Curved Pages & Live Printed Text Textures
    const bookGroup = new THREE.Group();
    const coverMat = new THREE.MeshStandardMaterial({ color: 0x001f3f, roughness: 0.55 });
    const blockMat = new THREE.MeshStandardMaterial({ color: 0xfefae8, roughness: 0.82 });

    const leftCover = new THREE.Mesh(new THREE.BoxGeometry(3.22, 0.08, 4.12), coverMat);
    leftCover.position.set(-1.65, -0.1, 0);
    leftCover.receiveShadow = true;
    bookGroup.add(leftCover);

    const rightCover = new THREE.Mesh(new THREE.BoxGeometry(3.22, 0.08, 4.12), coverMat);
    rightCover.position.set(1.65, -0.1, 0);
    rightCover.receiveShadow = true;
    bookGroup.add(rightCover);

    const leftBlock = new THREE.Mesh(new THREE.BoxGeometry(3.0, 0.08, 3.9), blockMat);
    leftBlock.position.set(-1.54, -0.02, 0);
    leftBlock.receiveShadow = true;
    bookGroup.add(leftBlock);

    const rightBlock = new THREE.Mesh(new THREE.BoxGeometry(3.0, 0.08, 3.9), blockMat);
    rightBlock.position.set(1.54, -0.02, 0);
    rightBlock.receiveShadow = true;
    bookGroup.add(rightBlock);

    // Curved Left Printed Page
    const leftTex = makeTextbookLeftPageTexture(bookTitle, pageLabel, pageTitle, paragraphs, keyRule);
    const leftGeo = new THREE.PlaneGeometry(3.0, 3.9, 18, 4);
    const lPos = leftGeo.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < lPos.count; i++) {
      const u = (lPos.getX(i) + 1.5) / 3.0;
      lPos.setZ(i, Math.sin(u * Math.PI) * 0.09);
    }
    leftGeo.computeVertexNormals();
    const leftSheet = new THREE.Mesh(
      leftGeo,
      new THREE.MeshStandardMaterial({ map: leftTex, roughness: 0.78 })
    );
    leftSheet.rotation.x = -Math.PI / 2;
    leftSheet.position.set(-1.54, 0.03, 0);
    leftSheet.receiveShadow = true;
    bookGroup.add(leftSheet);

    // Curved Right Illustrated Page
    const rightTex = makeTextbookRightPageTexture(bookTitle, figureCaption);
    const rightGeo = new THREE.PlaneGeometry(3.0, 3.9, 18, 4);
    const rPos = rightGeo.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < rPos.count; i++) {
      const u = (rPos.getX(i) + 1.5) / 3.0;
      rPos.setZ(i, Math.sin(u * Math.PI) * 0.09);
    }
    rightGeo.computeVertexNormals();
    const rightSheet = new THREE.Mesh(
      rightGeo,
      new THREE.MeshStandardMaterial({ map: rightTex, roughness: 0.78 })
    );
    rightSheet.rotation.x = -Math.PI / 2;
    rightSheet.position.set(1.54, 0.03, 0);
    rightSheet.receiveShadow = true;
    bookGroup.add(rightSheet);

    // Spiral rings down the middle spine
    const ringMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.6, roughness: 0.3 });
    for (let z = -1.75; z <= 1.75; z += 0.35) {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.022, 8, 16), ringMat);
      ring.position.set(0, 0.08, z);
      ring.rotation.y = Math.PI / 2;
      bookGroup.add(ring);
    }
    scene.add(bookGroup);

    // Dynamic 3D Apparatus Hinged Pop-Up on the Right Open Page!
    const apparatus = new THREE.Group();
    apparatus.position.set(1.54, 0.08, 0.05);
    scene.add(apparatus);

    let animCallback: ((t: number) => void) | null = null;
    const goldMat = new THREE.MeshStandardMaterial({ color: 0xf5b700, metalness: 0.35, roughness: 0.3 });
    const woodMat = new THREE.MeshStandardMaterial({ color: 0xd9a066, roughness: 0.7 });
    const navyMat = new THREE.MeshStandardMaterial({ color: 0x001f3f, roughness: 0.5 });
    const whiteMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.4 });
    const emeraldMat = new THREE.MeshStandardMaterial({ color: 0x10b981, roughness: 0.4 });
    const redMat = new THREE.MeshStandardMaterial({ color: 0xef4444, roughness: 0.4 });

    if (slug === "bridge-tower-lab") {
      const supportL = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.46, 0.72), woodMat);
      supportL.position.set(-1.02, 0.23, 0);
      supportL.castShadow = true;
      apparatus.add(supportL);

      const supportR = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.46, 0.72), woodMat);
      supportR.position.set(1.02, 0.23, 0);
      supportR.castShadow = true;
      apparatus.add(supportR);

      const shape = controlValue;
      const beamGroup = new THREE.Group();
      beamGroup.position.set(0, 0.49, 0);

      if (shape === "U-channel") {
        const base = new THREE.Mesh(new THREE.BoxGeometry(2.15, 0.05, 0.46), whiteMat);
        const wallF = new THREE.Mesh(new THREE.BoxGeometry(2.15, 0.24, 0.05), whiteMat);
        wallF.position.set(0, 0.12, 0.2);
        const wallB = new THREE.Mesh(new THREE.BoxGeometry(2.15, 0.24, 0.05), whiteMat);
        wallB.position.set(0, 0.12, -0.2);
        beamGroup.add(base, wallF, wallB);
      } else if (shape === "Tube") {
        const cyl = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 2.15, 20), whiteMat);
        cyl.rotation.z = Math.PI / 2;
        cyl.position.y = 0.2;
        cyl.castShadow = true;
        beamGroup.add(cyl);
      } else if (shape === "Full Truss" || shape === "Single Brace") {
        const deck = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.07, 0.58), woodMat);
        beamGroup.add(deck);
        for (let x = -0.8; x <= 0.8; x += 0.52) {
          const strut = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.52, 0.07), goldMat);
          strut.position.set(x, 0.24, 0.24);
          strut.rotation.z = x % 2 === 0 ? 0.45 : -0.45;
          beamGroup.add(strut);
        }
      } else {
        const flat = new THREE.Mesh(new THREE.BoxGeometry(2.15, 0.04, 0.54), whiteMat);
        flat.castShadow = true;
        beamGroup.add(flat);
      }

      if (controlValue === "Center Pier") {
        const pier = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.46, 0.6), navyMat);
        pier.position.set(0, 0.23, 0);
        apparatus.add(pier);
      }

      const sagAmount =
        shape === "Flat" || shape.startsWith("Coins:")
          ? Math.min(0.22, coinsCount * 0.03)
          : Math.min(0.04, coinsCount * 0.007);
      beamGroup.position.y -= sagAmount;
      apparatus.add(beamGroup);

      const numCoins = Math.max(coinsCount, controlValue === "Coins: 4" ? 4 : controlValue === "Coins: 8" ? 8 : 0);
      for (let i = 0; i < numCoins; i++) {
        const coin = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.045, 18), goldMat);
        coin.position.set(i % 2 === 0 ? -0.09 : 0.09, 0.56 - sagAmount + Math.floor(i / 2) * 0.052, 0);
        coin.castShadow = true;
        apparatus.add(coin);
      }
    } else if (slug === "physics-lab" || slug === "mechanics-sandbox") {
      const track = new THREE.Mesh(
        new THREE.BoxGeometry(2.45, 0.07, 0.54),
        new THREE.MeshStandardMaterial({ color: 0x64748b })
      );
      track.position.set(0, 0.06, 0);
      if (controlValue.includes("deg")) {
        const angle = parseInt(controlValue, 10) || 25;
        track.rotation.z = -(angle * Math.PI) / 180 * 0.45;
        track.position.y = 0.36;
      }
      apparatus.add(track);

      const cartGroup = new THREE.Group();
      const cartBody = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.22, 0.38), redMat);
      cartBody.position.y = 0.22;
      cartBody.castShadow = true;
      cartGroup.add(cartBody);

      const blocks = controlValue.includes("2") ? 2 : controlValue.includes("3") ? 3 : 1;
      for (let b = 0; b < blocks; b++) {
        const block = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.18, 0.24), goldMat);
        block.position.set(0, 0.4 + b * 0.2, 0);
        cartGroup.add(block);
      }
      const arrow = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.3, 12), emeraldMat);
      arrow.rotation.z = -Math.PI / 2;
      arrow.position.set(0.45, 0.24, 0);
      cartGroup.add(arrow);
      apparatus.add(cartGroup);

      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.72), whiteMat);
      pole.position.set(1.12, 0.42, 0);
      const flag = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.2, 0.04), emeraldMat);
      flag.position.set(1.26, 0.68, 0);
      apparatus.add(pole, flag);

      const speedFactor = 1.6 / blocks;
      animCallback = (t) => {
        const cycle = (t * speedFactor) % 2.2;
        cartGroup.position.x = -0.95 + Math.min(1.85, cycle * 0.92);
      };
    } else if (slug.includes("circuit") || slug === "electrical-engineer") {
      const board = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.12, 1.75), emeraldMat);
      board.position.y = 0.06;
      apparatus.add(board);

      const battery = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.38, 0.38), navyMat);
      battery.position.set(-0.68, 0.32, 0);
      apparatus.add(battery);

      const bulbOn = !controlValue.includes("OFF");
      const bulb = new THREE.Mesh(
        new THREE.SphereGeometry(0.24, 20, 16),
        new THREE.MeshStandardMaterial({
          color: bulbOn ? 0xfde047 : 0x64748b,
          emissive: bulbOn ? 0xf5b700 : 0x000000,
          emissiveIntensity: bulbOn ? 0.9 : 0,
        })
      );
      bulb.position.set(0.68, 0.38, -0.35);
      apparatus.add(bulb);

      if (controlValue.includes("Parallel") || slug === "circuit-basics") {
        const bulb2 = bulb.clone();
        bulb2.position.set(0.68, 0.38, 0.42);
        apparatus.add(bulb2);
      }
    } else if (slug.includes("robot")) {
      const pad = new THREE.Mesh(
        new THREE.BoxGeometry(2.4, 0.1, 1.85),
        new THREE.MeshStandardMaterial({ color: 0x334155 })
      );
      pad.position.y = 0.05;
      apparatus.add(pad);

      const robotGroup = new THREE.Group();
      const chassis = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.14, 0.78), emeraldMat);
      chassis.position.y = 0.36;
      const brain = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.12, 0.45), navyMat);
      brain.position.set(-0.08, 0.48, 0);
      const pack = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.16, 0.42), redMat);
      pack.position.set(0.28, 0.5, 0);
      const wheelFL = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.1, 18), goldMat);
      wheelFL.rotation.x = Math.PI / 2;
      wheelFL.position.set(-0.34, 0.24, 0.45);
      const wheelFR = wheelFL.clone();
      wheelFR.position.z = -0.45;
      const wheelBL = wheelFL.clone();
      wheelBL.position.x = 0.34;
      const wheelBR = wheelFR.clone();
      wheelBR.position.x = 0.34;
      robotGroup.add(chassis, brain, pack, wheelFL, wheelFR, wheelBL, wheelBR);
      apparatus.add(robotGroup);

      animCallback = (t) => {
        robotGroup.rotation.y = Math.sin(t * 0.8) * 0.35;
      };
    } else {
      const centerOrb = new THREE.Mesh(new THREE.IcosahedronGeometry(0.45, 1), goldMat);
      centerOrb.position.set(0, 0.72, 0);
      centerOrb.castShadow = true;
      apparatus.add(centerOrb);

      const orbitRing = new THREE.Mesh(new THREE.TorusGeometry(0.88, 0.035, 10, 48), navyMat);
      orbitRing.position.set(0, 0.72, 0);
      orbitRing.rotation.x = 1.1;
      apparatus.add(orbitRing);

      const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.4, 0.22, 20), woodMat);
      pillar.position.set(0, 0.14, 0);
      apparatus.add(pillar);

      animCallback = (t) => {
        centerOrb.rotation.y = t * 0.7;
        orbitRing.rotation.z = t * 0.5;
      };
    }

    // Pop-up emergence spring on load or page flip!
    apparatus.rotation.x = -Math.PI * 0.42;

    let rafId = 0;
    const clock = new THREE.Clock();
    const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();
      const unfold = reducedMotion ? 1 : Math.min(1, elapsed * 1.9);
      const ease = 1 - Math.pow(1 - unfold, 3);
      apparatus.rotation.x = -(1 - ease) * (Math.PI * 0.42);
      if (!reducedMotion && animCallback) {
        animCallback(elapsed);
      }
      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 640;
      const h = container.clientHeight || 420;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", handleResize);
      controls.dispose();
      renderer.dispose();
    };
  }, [slug, controlValue, coinsCount, replayTrigger, viewPreset, bookTitle, pageLabel, pageTitle, paragraphs, keyRule, figureCaption]);

  if (webglError) {
    return (
      <div className={`${heightClass} w-full bg-[#162235] rounded-2xl flex items-center justify-center p-6 text-white text-sm text-center`}>
        3D WebGL view is unavailable in this browser; switch to Lab mode for full interactive controls.
      </div>
    );
  }

  return (
    <div className={`relative w-full ${heightClass} rounded-2xl overflow-hidden bg-[#162235] border border-[#0f345e]`}>
      <div ref={mountRef} className="w-full h-full" aria-label="Interactive 3D Pop-Up Textbook Scene" />
      <div className="pointer-events-none absolute bottom-3 left-3 bg-black/70 text-slate-100 text-xs px-3 py-1.5 rounded-lg">
        Drag to look around · right-drag to move · scroll to zoom · Left/Right keys turn pages
      </div>
    </div>
  );
}
