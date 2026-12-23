"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";

function makeBlueHardcoverTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 720;
  const ctx = canvas.getContext("2d")!;

  ctx.fillStyle = "#3b82f6";
  ctx.fillRect(0, 0, 512, 720);
  ctx.strokeStyle = "#1e3a8a";
  ctx.lineWidth = 14;
  ctx.strokeRect(12, 12, 488, 696);

  ctx.textAlign = "center";
  ctx.fillStyle = "#dbeafe";
  ctx.font = "bold 20px sans-serif";
  ctx.fillText("PHYSICS LAB", 256, 120);

  ctx.fillStyle = "#ffffff";
  ctx.font = "italic bold 44px Georgia, serif";
  ctx.fillText("Forces & Motion", 256, 205);

  ctx.strokeStyle = "#001f3f";
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(256, 355, 76, 0, Math.PI * 2);
  ctx.fillStyle = "rgba(255,255,255,0.22)";
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 36px Georgia, serif";
  ctx.fillText("F = ma", 256, 368);

  ctx.font = "bold 18px sans-serif";
  ctx.fillText("NIRMAAN EDITION", 256, 610);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeDiyLeftTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 720;
  const ctx = canvas.getContext("2d")!;

  ctx.fillStyle = "#fbf6e5";
  ctx.fillRect(0, 0, 512, 720);
  ctx.fillStyle = "#2563eb";
  ctx.font = "bold 17px sans-serif";
  ctx.fillText("NEWTON'S 2ND LAW", 42, 72);

  ctx.fillStyle = "#0f172a";
  ctx.font = "bold 30px Georgia, serif";
  ctx.fillText("Force, mass & acceleration", 42, 122);

  ctx.fillStyle = "#cbd5e1";
  [168, 206, 244, 470, 508, 546].forEach((ry) => ctx.fillRect(42, ry, 420, 14));

  ctx.strokeStyle = "#0f172a";
  ctx.lineWidth = 4;
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(42, 305, 420, 110);
  ctx.strokeRect(42, 305, 420, 110);

  ctx.textAlign = "center";
  ctx.fillStyle = "#0f172a";
  ctx.font = "bold 44px Georgia, serif";
  ctx.fillText("a = F / m", 252, 376);

  ctx.font = "bold 18px sans-serif";
  ctx.fillStyle = "#64748b";
  ctx.fillText("4", 60, 675);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeDiyRightTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 720;
  const ctx = canvas.getContext("2d")!;

  ctx.fillStyle = "#fbf6e5";
  ctx.fillRect(0, 0, 512, 720);
  ctx.fillStyle = "#2563eb";
  ctx.font = "bold 17px sans-serif";
  ctx.fillText("CHAPTER 1 · FORCES & MOTION", 42, 72);

  ctx.textAlign = "center";
  ctx.fillStyle = "#475569";
  ctx.font = "italic 22px Georgia, serif";
  ctx.fillText("Figure 1.1: Same pull, different mass", 256, 610);

  ctx.font = "bold 18px sans-serif";
  ctx.fillStyle = "#64748b";
  ctx.fillText("5", 455, 675);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function DiyPopUpTextbook({ heightClass = "h-[260px] sm:h-[300px]" }: { heightClass?: string }) {
  const mountRef = useRef<HTMLDivElement>(null);
  const [replay, setReplay] = useState(0);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    } catch {
      return;
    }

    const w = container.clientWidth || 560;
    const h = container.clientHeight || 300;
    renderer.setSize(w, h);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = true;
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xf4f1ea);

    const camera = new THREE.PerspectiveCamera(38, w / h, 0.1, 50);
    camera.position.set(1.9, 3.8, 4.9);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.target.set(0.15, 0.3, 0);
    controls.update();

    scene.add(new THREE.HemisphereLight(0xffffff, 0x94a3b8, 1.0));
    const sun = new THREE.DirectionalLight(0xfffbeb, 1.2);
    sun.position.set(3, 6, 4);
    sun.castShadow = true;
    scene.add(sun);

    // Cream Desk Mat & Yellow Sticky Note (matching /diy/fig/popup-book.html)
    const mat = new THREE.Mesh(
      new THREE.BoxGeometry(6.8, 0.08, 4.4),
      new THREE.MeshStandardMaterial({ color: 0xe7e2d3, roughness: 0.9 })
    );
    mat.position.y = -0.14;
    mat.receiveShadow = true;
    scene.add(mat);

    const sticky = new THREE.Mesh(
      new THREE.BoxGeometry(0.65, 0.02, 0.65),
      new THREE.MeshStandardMaterial({ color: 0xfde047, roughness: 0.6 })
    );
    sticky.position.set(-2.6, -0.09, 1.45);
    sticky.rotation.y = 0.22;
    scene.add(sticky);

    // Blue Hardcover Textbook Opening Animation
    const bookRoot = new THREE.Group();
    scene.add(bookRoot);

    const coverTex = makeBlueHardcoverTexture();
    const leftTex = makeDiyLeftTexture();
    const rightTex = makeDiyRightTexture();

    // Right page & base
    const rightCover = new THREE.Mesh(
      new THREE.BoxGeometry(2.1, 0.07, 2.8),
      new THREE.MeshStandardMaterial({ color: 0x1e3a8a })
    );
    rightCover.position.set(1.05, -0.05, 0);
    const rightPage = new THREE.Mesh(
      new THREE.BoxGeometry(2.0, 0.08, 2.66),
      new THREE.MeshStandardMaterial({ map: rightTex })
    );
    rightPage.position.set(1.02, 0.01, 0);
    rightPage.receiveShadow = true;
    bookRoot.add(rightCover, rightPage);

    // Left cover pivot (rotates open from PI -> 0!)
    const leftPivot = new THREE.Group();
    const leftCoverBoard = new THREE.Mesh(
      new THREE.BoxGeometry(2.1, 0.07, 2.8),
      new THREE.MeshStandardMaterial({ color: 0x2563eb })
    );
    leftCoverBoard.position.set(-1.05, -0.05, 0);
    const frontCoverFace = new THREE.Mesh(
      new THREE.PlaneGeometry(2.08, 2.78),
      new THREE.MeshStandardMaterial({ map: coverTex })
    );
    frontCoverFace.rotation.x = Math.PI / 2;
    frontCoverFace.rotation.z = Math.PI;
    frontCoverFace.position.set(-1.05, -0.09, 0);

    const leftPage = new THREE.Mesh(
      new THREE.BoxGeometry(2.0, 0.08, 2.66),
      new THREE.MeshStandardMaterial({ map: leftTex })
    );
    leftPage.position.set(-1.02, 0.01, 0);
    leftPivot.add(leftCoverBoard, frontCoverFace, leftPage);
    bookRoot.add(leftPivot);

    // Popped-up 3D Red Physics Cart + Force Arrows + Sensor Post on Page 5
    const popUpGroup = new THREE.Group();
    popUpGroup.position.set(1.02, 0.06, 0);

    const track = new THREE.Mesh(
      new THREE.BoxGeometry(1.55, 0.05, 0.34),
      new THREE.MeshStandardMaterial({ color: 0x94a3b8 })
    );
    track.position.y = 0.03;
    popUpGroup.add(track);

    const cart = new THREE.Mesh(
      new THREE.BoxGeometry(0.42, 0.2, 0.3),
      new THREE.MeshStandardMaterial({ color: 0xef4444 })
    );
    cart.position.set(-0.22, 0.16, 0);
    const block = new THREE.Mesh(
      new THREE.BoxGeometry(0.22, 0.16, 0.22),
      new THREE.MeshStandardMaterial({ color: 0x1e293b })
    );
    block.position.set(-0.22, 0.32, 0);
    const greenArrow = new THREE.Mesh(
      new THREE.ConeGeometry(0.08, 0.3, 10),
      new THREE.MeshStandardMaterial({ color: 0x22c55e })
    );
    greenArrow.rotation.z = -Math.PI / 2;
    greenArrow.position.set(-0.15, 0.52, 0);
    const yellowArrow = new THREE.Mesh(
      new THREE.ConeGeometry(0.08, 0.36, 10),
      new THREE.MeshStandardMaterial({ color: 0xf59e0b })
    );
    yellowArrow.rotation.z = -Math.PI / 2;
    yellowArrow.position.set(0.22, 0.2, 0);
    const post = new THREE.Mesh(
      new THREE.BoxGeometry(0.05, 0.58, 0.05),
      new THREE.MeshStandardMaterial({ color: 0x0f172a })
    );
    post.position.set(0.68, 0.32, 0);
    const sensorFlag = new THREE.Mesh(
      new THREE.BoxGeometry(0.2, 0.14, 0.04),
      new THREE.MeshStandardMaterial({ color: 0x0f172a })
    );
    sensorFlag.position.set(0.76, 0.56, 0);

    popUpGroup.add(cart, block, greenArrow, yellowArrow, post, sensorFlag);
    bookRoot.add(popUpGroup);

    let rafId = 0;
    const clock = new THREE.Clock();
    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      const openT = Math.min(1, t / 1.1);
      const easeOpen = 1 - Math.pow(1 - openT, 3);
      leftPivot.rotation.z = -(1 - easeOpen) * Math.PI;

      const popT = Math.max(0, Math.min(1, (t - 0.55) / 0.65));
      const easePop = 1 - Math.pow(1 - popT, 3);
      popUpGroup.rotation.x = -(1 - easePop) * (Math.PI * 0.49);

      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      controls.dispose();
      renderer.dispose();
    };
  }, [replay]);

  return (
    <div className={`relative w-full ${heightClass} rounded-xl overflow-hidden border border-[#e5dec9] bg-[#f4f1ea]`}>
      <div ref={mountRef} className="w-full h-full" aria-label="Interactive opening 3D pop-up physics textbook" />
      <div className="absolute top-2 right-2 flex gap-1.5">
        <button
          type="button"
          onClick={() => setReplay((r) => r + 1)}
          className="bg-[#001f3f] text-white text-[11px] font-bold px-2.5 py-1 rounded-lg shadow"
        >
          Replay Open
        </button>
      </div>
      <div className="pointer-events-none absolute bottom-2 left-2 bg-white/90 text-[#001f3f] text-[11px] font-semibold px-2.5 py-1 rounded-md border border-[#e5dec9]">
        Drag to turn the open 3D book
      </div>
    </div>
  );
}
