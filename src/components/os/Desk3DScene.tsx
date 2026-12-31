"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { Language } from "@/types/portfolio";

interface Desk3DSceneProps {
  lang: Language;
  isZooming: boolean;
  isMusicPlaying: boolean;
  onClickLaptop: () => void;
  onClickTape: () => void;
  onHoverObject: (label: string | null) => void;
}

function createWoodTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = "#4A3525";
  ctx.fillRect(0, 0, 512, 512);

  for (let i = 0; i < 160; i++) {
    const y = Math.random() * 512;
    const h = 1 + Math.random() * 4;
    ctx.fillStyle =
      i % 2 === 0 ? "rgba(28, 18, 10, 0.28)" : "rgba(112, 82, 56, 0.2)";
    ctx.fillRect(0, y, 512, h);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 1);
  return tex;
}

function createMugTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext("2d")!;

  ctx.fillStyle = "#F4EFE4";
  ctx.fillRect(0, 0, 512, 256);

  ctx.fillStyle = "#2447E5";
  ctx.fillRect(0, 24, 512, 12);
  ctx.fillStyle = "#D8B888";
  ctx.fillRect(0, 42, 512, 5);

  ctx.fillStyle = "#151817";
  ctx.font = "bold 52px Georgia, serif";
  ctx.textAlign = "center";
  ctx.fillText("STARLING", 256, 138);

  ctx.fillStyle = "#565C58";
  ctx.font = "600 18px monospace";
  ctx.fillText("HMTC · KOPI KELILING", 256, 174);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createMacOSScreenTexture(lang: Language): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 1280;
  canvas.height = 800;
  const ctx = canvas.getContext("2d")!;

  // macOS Sierra-inspired mountain sunset sky gradient
  const sky = ctx.createLinearGradient(0, 0, 0, 540);
  sky.addColorStop(0, "#3D4E7A");
  sky.addColorStop(0.45, "#9A6B7A");
  sky.addColorStop(0.85, "#E09B6B");
  sky.addColorStop(1, "#F3C68F");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 1280, 800);

  // Mountain silhouettes
  ctx.fillStyle = "#2A2438";
  ctx.beginPath();
  ctx.moveTo(0, 620);
  ctx.lineTo(220, 410);
  ctx.lineTo(440, 540);
  ctx.lineTo(680, 310);
  ctx.lineTo(920, 500);
  ctx.lineTo(1120, 390);
  ctx.lineTo(1280, 560);
  ctx.lineTo(1280, 800);
  ctx.lineTo(0, 800);
  ctx.closePath();
  ctx.fill();

  // Sunlit mountain ridge highlight
  ctx.fillStyle = "#D47A55";
  ctx.beginPath();
  ctx.moveTo(680, 310);
  ctx.lineTo(790, 420);
  ctx.lineTo(660, 470);
  ctx.closePath();
  ctx.fill();

  // macOS Top Menu Bar
  ctx.fillStyle = "rgba(255, 255, 255, 0.88)";
  ctx.fillRect(0, 0, 1280, 36);

  ctx.fillStyle = "#151817";
  ctx.font = "bold 17px sans-serif";
  ctx.textAlign = "left";
  ctx.fillText("   Finder    File    Edit    View    Go    Window    Help", 22, 24);

  const now = new Date();
  const timeStr = now.toLocaleTimeString("id-ID", {
    hour: "2-digit",
    minute: "2-digit",
  });
  ctx.font = "600 16px monospace";
  ctx.textAlign = "right";
  ctx.fillText(`99%   ${timeStr}`, 1256, 24);

  // Crisp Center Lock / Welcome Window
  ctx.fillStyle = "rgba(243, 244, 242, 0.94)";
  ctx.beginPath();
  ctx.roundRect(340, 180, 600, 370, 20);
  ctx.fill();

  // Traffic lights
  ["#FF5F56", "#FFBD2E", "#27C93F"].forEach((col, i) => {
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.arc(372 + i * 22, 208, 7, 0, Math.PI * 2);
    ctx.fill();
  });

  // Avatar badge
  ctx.fillStyle = "#2447E5";
  ctx.beginPath();
  ctx.arc(640, 275, 42, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#FFFFFF";
  ctx.font = "italic bold 32px Georgia, serif";
  ctx.textAlign = "center";
  ctx.fillText("ZR", 640, 286);

  ctx.fillStyle = "#151817";
  ctx.font = "600 44px Georgia, serif";
  ctx.fillText("Ziyad Raziq", 640, 365);

  ctx.fillStyle = "#565C58";
  ctx.font = "500 20px sans-serif";
  ctx.fillText(
    lang === "id"
      ? "Rekayasa Perangkat Lunak ITS · HMTC · Flexoo"
      : "Software Engineering ITS · HMTC · Flexoo",
    640,
    402
  );

  // Unlock Button
  ctx.fillStyle = "#2447E5";
  ctx.beginPath();
  ctx.roundRect(490, 445, 300, 52, 26);
  ctx.fill();
  ctx.fillStyle = "#FFFFFF";
  ctx.font = "bold 20px monospace";
  ctx.fillText(
    lang === "id" ? "KLIK BUKA LAPTOP →" : "CLICK TO UNLOCK →",
    640,
    478
  );

  // Bottom macOS Dock
  ctx.fillStyle = "rgba(255, 255, 255, 0.35)";
  ctx.beginPath();
  ctx.roundRect(360, 718, 560, 62, 18);
  ctx.fill();

  const dockColors = ["#2447E5", "#34C759", "#FF9500", "#AF52DE", "#FF3B30", "#5AC8FA", "#151817"];
  dockColors.forEach((col, i) => {
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.roundRect(386 + i * 74, 728, 42, 42, 10);
    ctx.fill();
  });

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createPhoneLockScreenTexture(lang: Language): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 600;
  canvas.height = 1100;
  const ctx = canvas.getContext("2d")!;

  const grad = ctx.createLinearGradient(0, 0, 0, 1100);
  grad.addColorStop(0, "#1D1B38");
  grad.addColorStop(0.55, "#2C2B54");
  grad.addColorStop(1, "#12131A");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 600, 1100);

  // Dynamic Island
  ctx.fillStyle = "#08090C";
  ctx.beginPath();
  ctx.roundRect(215, 24, 170, 38, 19);
  ctx.fill();

  const now = new Date();
  const timeStr = now.toLocaleTimeString("id-ID", {
    hour: "2-digit",
    minute: "2-digit",
  });

  ctx.fillStyle = "#FFFFFF";
  ctx.font = "bold 118px Georgia, serif";
  ctx.textAlign = "center";
  ctx.fillText(timeStr, 300, 225);

  ctx.fillStyle = "#C7D2FE";
  ctx.font = "500 26px sans-serif";
  ctx.fillText("ZiyadOS Mobile · ITS", 300, 275);

  // Center ZR Badge
  ctx.fillStyle = "#2447E5";
  ctx.beginPath();
  ctx.arc(300, 495, 68, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#FFFFFF";
  ctx.font = "italic bold 54px Georgia, serif";
  ctx.fillText("ZR", 300, 514);

  ctx.font = "600 44px Georgia, serif";
  ctx.fillText("Ziyad Raziq", 300, 635);

  ctx.fillStyle = "#A5B4FC";
  ctx.font = "500 22px sans-serif";
  ctx.fillText("RPL ITS · HMTC · Flexoo", 300, 678);

  // Unlock CTA Pill
  ctx.fillStyle = "#2447E5";
  ctx.beginPath();
  ctx.roundRect(115, 860, 370, 74, 37);
  ctx.fill();
  ctx.fillStyle = "#FFFFFF";
  ctx.font = "bold 24px monospace";
  ctx.fillText(lang === "id" ? "KETUK HP MASUK ↑" : "TAP PHONE UNLOCK ↑", 300, 906);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function Desk3DScene({
  lang,
  isZooming,
  isMusicPlaying,
  onClickLaptop,
  onClickTape,
  onHoverObject,
}: Desk3DSceneProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const isZoomingRef = useRef(isZooming);
  isZoomingRef.current = isZooming;

  const isMusicPlayingRef = useRef(isMusicPlaying);
  isMusicPlayingRef.current = isMusicPlaying;

  const callbacksRef = useRef({ onClickLaptop, onClickTape, onHoverObject });
  callbacksRef.current = { onClickLaptop, onClickTape, onHoverObject };

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth;
    const height = container.clientHeight;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#070913");

    const camera = new THREE.PerspectiveCamera(width < height ? 48 : 40, width / height, 0.1, 60);
    const getResponsiveCamPos = (w: number, h: number) => {
      const aspect = w / h;
      if (aspect < 1) {
        const pullBack = (1 - aspect) * 5.2;
        return new THREE.Vector3(0, 2.35 + (1 - aspect) * 0.55, 5.05 + pullBack);
      }
      return new THREE.Vector3(0, 2.25, 5.05);
    };
    let baseCamPos = getResponsiveCamPos(width, height);
    const baseLookAt = new THREE.Vector3(0, 0.72, -0.2);
    camera.position.copy(baseCamPos);
    camera.lookAt(baseLookAt);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    // Starry night sky outside window
    const starCount = 1600;
    const starGeo = new THREE.BufferGeometry();
    const starPositions = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      starPositions[i * 3] = (Math.random() - 0.5) * 24;
      starPositions[i * 3 + 1] = Math.random() * 12 - 0.5;
      starPositions[i * 3 + 2] = -3.5 - Math.random() * 11;
    }
    starGeo.setAttribute("position", new THREE.BufferAttribute(starPositions, 3));
    const starMat = new THREE.PointsMaterial({
      color: "#EEF2FF",
      size: 0.048,
      transparent: true,
      opacity: 0.92,
    });
    const stars = new THREE.Points(starGeo, starMat);
    scene.add(stars);

    // Glowing Full Moon visible through upper-right window
    const moon = new THREE.Mesh(
      new THREE.SphereGeometry(0.42, 24, 24),
      new THREE.MeshBasicMaterial({ color: "#FFF3D6" })
    );
    moon.position.set(1.65, 2.55, -6.5);
    scene.add(moon);

    const moonHalo = new THREE.PointLight("#93A8FF", 1.8, 16);
    moonHalo.position.set(1.65, 2.55, -5.5);
    scene.add(moonHalo);

    // Two Animated Shooting Stars streaking across the window sky
    const shootingStar1 = new THREE.Mesh(
      new THREE.BoxGeometry(0.65, 0.022, 0.022),
      new THREE.MeshBasicMaterial({ color: "#FFFFFF", transparent: true, opacity: 0.95 })
    );
    shootingStar1.rotation.z = -0.35;
    scene.add(shootingStar1);

    const shootingStar2 = new THREE.Mesh(
      new THREE.BoxGeometry(0.5, 0.018, 0.018),
      new THREE.MeshBasicMaterial({ color: "#CFE0FF", transparent: true, opacity: 0.9 })
    );
    shootingStar2.rotation.z = -0.28;
    scene.add(shootingStar2);

    // Bedroom wall, window frame, and curtains
    const wallMat = new THREE.MeshStandardMaterial({ color: "#1A1613", roughness: 0.92 });
    const wallZ = -1.95;

    // 4 Wall Panels forming a centered 4.8 x 2.75 window opening (y: 0.55..3.3, x: -2.4..2.4)
    const wallBottom = new THREE.Mesh(new THREE.BoxGeometry(18, 2.55, 0.14), wallMat);
    wallBottom.position.set(0, -0.725, wallZ);
    wallBottom.receiveShadow = true;

    const wallTop = new THREE.Mesh(new THREE.BoxGeometry(18, 4.0, 0.14), wallMat);
    wallTop.position.set(0, 5.3, wallZ);

    const wallLeft = new THREE.Mesh(new THREE.BoxGeometry(6.6, 2.75, 0.14), wallMat);
    wallLeft.position.set(-5.7, 1.925, wallZ);

    const wallRight = new THREE.Mesh(new THREE.BoxGeometry(6.6, 2.75, 0.14), wallMat);
    wallRight.position.set(5.7, 1.925, wallZ);
    scene.add(wallBottom, wallTop, wallLeft, wallRight);

    // Wooden Window Frame & Mullions
    const frameMat = new THREE.MeshStandardMaterial({ color: "#3A291D", roughness: 0.65 });
    const winSill = new THREE.Mesh(new THREE.BoxGeometry(5.1, 0.1, 0.24), frameMat);
    winSill.position.set(0, 0.55, wallZ + 0.04);
    const winTopFrame = new THREE.Mesh(new THREE.BoxGeometry(5.0, 0.1, 0.18), frameMat);
    winTopFrame.position.set(0, 3.3, wallZ + 0.02);
    const winLeftFrame = new THREE.Mesh(new THREE.BoxGeometry(0.1, 2.75, 0.18), frameMat);
    winLeftFrame.position.set(-2.4, 1.925, wallZ + 0.02);
    const winRightFrame = new THREE.Mesh(new THREE.BoxGeometry(0.1, 2.75, 0.18), frameMat);
    winRightFrame.position.set(2.4, 1.925, wallZ + 0.02);
    const winMullionV = new THREE.Mesh(new THREE.BoxGeometry(0.05, 2.75, 0.1), frameMat);
    winMullionV.position.set(0, 1.925, wallZ + 0.01);
    const winMullionH = new THREE.Mesh(new THREE.BoxGeometry(4.8, 0.05, 0.1), frameMat);
    winMullionH.position.set(0, 1.95, wallZ + 0.01);
    scene.add(winSill, winTopFrame, winLeftFrame, winRightFrame, winMullionV, winMullionH);

    // Subtle Window Glass Pane
    const glassPane = new THREE.Mesh(
      new THREE.PlaneGeometry(4.75, 2.7),
      new THREE.MeshPhysicalMaterial({
        color: "#A5B4FC",
        transparent: true,
        opacity: 0.06,
        roughness: 0.1,
      })
    );
    glassPane.position.set(0, 1.925, wallZ);
    scene.add(glassPane);

    // Brass Curtain Rod + Pleated Semi-Vintage Curtains (Gorden)
    const rodMat = new THREE.MeshStandardMaterial({ color: "#C8A464", roughness: 0.3, metalness: 0.8 });
    const curtainRod = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 5.8, 16), rodMat);
    curtainRod.rotation.z = Math.PI / 2;
    curtainRod.position.set(0, 3.48, wallZ + 0.18);
    scene.add(curtainRod);

    [-2.92, 2.92].forEach((xEnd) => {
      const finial = new THREE.Mesh(new THREE.SphereGeometry(0.065, 16, 16), rodMat);
      finial.position.set(xEnd, 3.48, wallZ + 0.18);
      scene.add(finial);
    });

    const curtainMat = new THREE.MeshStandardMaterial({
      color: "#3F3730",
      roughness: 0.88,
    });
    // Left & Right Pleated Curtains (6 vertical fabric folds each)
    [-1, 1].forEach((side) => {
      for (let f = 0; f < 6; f++) {
        const fold = new THREE.Mesh(
          new THREE.CylinderGeometry(0.085, 0.1, 3.15, 14),
          curtainMat
        );
        const xBase = side * (2.68 - f * 0.12);
        fold.position.set(xBase, 1.92, wallZ + 0.18 + (f % 2 === 0 ? 0.02 : -0.02));
        fold.castShadow = true;
        scene.add(fold);
      }
    });

    // Lighting
    const ambient = new THREE.AmbientLight("#FFEAD2", 0.65);
    scene.add(ambient);

    const rimLight = new THREE.DirectionalLight("#93A8FF", 0.55);
    rimLight.position.set(3, 5, -2);
    scene.add(rimLight);

    const lampSpot = new THREE.SpotLight("#FFB86C", 20, 12, Math.PI / 3, 0.55, 1.4);
    lampSpot.position.set(-2.05, 2.35, 0.35);
    lampSpot.target.position.set(-0.2, 0, 0.25);
    lampSpot.castShadow = true;
    lampSpot.shadow.mapSize.set(1024, 1024);
    lampSpot.shadow.bias = -0.0005;
    scene.add(lampSpot);
    scene.add(lampSpot.target);

    const screenGlow = new THREE.PointLight("#F3C68F", 1.25, 3.8);
    screenGlow.position.set(0, 0.95, 0.45);
    scene.add(screenGlow);

    // Wooden Desk (Top at Y = 0)
    const deskTex = createWoodTexture();
    const desk = new THREE.Mesh(
      new THREE.BoxGeometry(7.6, 0.16, 3.3),
      new THREE.MeshStandardMaterial({ map: deskTex, roughness: 0.65, metalness: 0.05 })
    );
    desk.position.set(0, -0.08, 0.15);
    desk.receiveShadow = true;
    scene.add(desk);

    // Stitched Deskmat
    const deskmat = new THREE.Mesh(
      new THREE.BoxGeometry(3.45, 0.02, 1.55),
      new THREE.MeshStandardMaterial({ color: "#1A1C20", roughness: 0.9 })
    );
    deskmat.position.set(0.1, 0.01, 0.34);
    deskmat.receiveShadow = true;
    scene.add(deskmat);

    // Warm Amber + Blue LED Backlight Strip along back edge of desk
    const ledStrip = new THREE.Mesh(
      new THREE.BoxGeometry(7.2, 0.03, 0.04),
      new THREE.MeshBasicMaterial({ color: "#4C6EF5" })
    );
    ledStrip.position.set(0, 0.015, -1.48);
    scene.add(ledStrip);

    const deskBackGlow = new THREE.PointLight("#4C6EF5", 2.2, 5.5);
    deskBackGlow.position.set(0, 0.4, -1.3);
    scene.add(deskBackGlow);

    // 3D Potted Succulent Plant on back-right of desk
    const plantGroup = new THREE.Group();
    plantGroup.position.set(2.35, 0, -0.35);
    const pot = new THREE.Mesh(
      new THREE.CylinderGeometry(0.18, 0.14, 0.24, 24),
      new THREE.MeshStandardMaterial({ color: "#B85D3B", roughness: 0.85 })
    );
    pot.position.y = 0.12;
    pot.castShadow = true;
    plantGroup.add(pot);

    const leafMat = new THREE.MeshStandardMaterial({ color: "#2F855A", roughness: 0.6 });
    for (let i = 0; i < 7; i++) {
      const leaf = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.22, 8), leafMat);
      const angle = (i / 7) * Math.PI * 2;
      leaf.position.set(Math.cos(angle) * 0.07, 0.28, Math.sin(angle) * 0.07);
      leaf.rotation.z = -Math.cos(angle) * 0.45;
      leaf.rotation.x = Math.sin(angle) * 0.45;
      leaf.castShadow = true;
      plantGroup.add(leaf);
    }
    scene.add(plantGroup);

    // 3D Stacked Coding Books on back-left of desk
    const bookColors = ["#2447E5", "#C53030", "#2D3748"];
    bookColors.forEach((col, i) => {
      const book = new THREE.Mesh(
        new THREE.BoxGeometry(0.58, 0.075, 0.42),
        new THREE.MeshStandardMaterial({ color: col, roughness: 0.75 })
      );
      book.position.set(-2.35, 0.0375 + i * 0.076, -0.55);
      book.rotation.y = 0.12 * (i - 1);
      book.castShadow = true;
      scene.add(book);
    });

    const interactiveMeshes: {
      mesh: THREE.Object3D;
      tag: "laptop" | "tape" | "lamp" | "mug" | "mouse" | "headphones" | "hidden_v4";
    }[] = [];

    const isPhoneViewport = width < 768;

    // Center hero device: 3D smartphone on mobile, MacBook on desktop
    let mainScreenMesh: THREE.Mesh;

    if (isPhoneViewport) {
      // 3D Smartphone on Sleek Desk Stand
      const phoneStandGroup = new THREE.Group();
      phoneStandGroup.position.set(0, 0.02, 0.2);

      const standMat = new THREE.MeshStandardMaterial({
        color: "#CFD3D8",
        roughness: 0.3,
        metalness: 0.8,
      });

      const standBase = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.035, 0.56), standMat);
      standBase.position.y = 0.0175;
      standBase.castShadow = true;
      standBase.receiveShadow = true;
      phoneStandGroup.add(standBase);

      const standNeck = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.45, 0.05), standMat);
      standNeck.position.set(0, 0.24, -0.14);
      standNeck.rotation.x = 0.24;
      standNeck.castShadow = true;
      phoneStandGroup.add(standNeck);

      // 3D Phone Body
      const phoneGroup = new THREE.Group();
      phoneGroup.position.set(0, 0.62, 0.02);
      phoneGroup.rotation.x = -0.18;

      const phoneChassis = new THREE.Mesh(
        new THREE.BoxGeometry(0.66, 1.24, 0.045),
        new THREE.MeshStandardMaterial({ color: "#1F2126", roughness: 0.25, metalness: 0.75 })
      );
      phoneChassis.castShadow = true;
      phoneGroup.add(phoneChassis);

      const phoneTex = createPhoneLockScreenTexture(lang);
      mainScreenMesh = new THREE.Mesh(
        new THREE.PlaneGeometry(0.6, 1.16),
        new THREE.MeshStandardMaterial({
          map: phoneTex,
          emissiveMap: phoneTex,
          emissive: new THREE.Color("#FFFFFF"),
          emissiveIntensity: 0.78,
          roughness: 0.2,
        })
      );
      mainScreenMesh.position.z = 0.024;
      phoneGroup.add(mainScreenMesh);

      phoneStandGroup.add(phoneGroup);
      scene.add(phoneStandGroup);
      interactiveMeshes.push({ mesh: phoneStandGroup, tag: "laptop" });
    } else {
      // MACBOOK PRO SILVER UNIBODY LAPTOP (Desktop)
      const laptopGroup = new THREE.Group();
      laptopGroup.position.set(-0.05, 0.02, 0.18);

      const aluminumMat = new THREE.MeshStandardMaterial({
        color: "#CFD3D8",
        roughness: 0.28,
        metalness: 0.82,
      });

      const baseMesh = new THREE.Mesh(new THREE.BoxGeometry(1.74, 0.04, 1.16), aluminumMat);
      baseMesh.position.y = 0.02;
      baseMesh.castShadow = true;
      baseMesh.receiveShadow = true;
      laptopGroup.add(baseMesh);

      const kbWell = new THREE.Mesh(
        new THREE.BoxGeometry(1.42, 0.006, 0.54),
        new THREE.MeshStandardMaterial({ color: "#141518", roughness: 0.7 })
      );
      kbWell.position.set(0, 0.042, -0.14);
      laptopGroup.add(kbWell);

      const keyMat = new THREE.MeshStandardMaterial({ color: "#18191D", roughness: 0.45 });
      for (let row = 0; row < 5; row++) {
        for (let col = 0; col < 13; col++) {
          const key = new THREE.Mesh(new THREE.BoxGeometry(0.088, 0.012, 0.084), keyMat);
          key.position.set(-0.59 + col * 0.098, 0.048, -0.34 + row * 0.098);
          laptopGroup.add(key);
        }
      }

      const trackpad = new THREE.Mesh(
        new THREE.BoxGeometry(0.58, 0.004, 0.35),
        new THREE.MeshStandardMaterial({ color: "#B8BCC2", roughness: 0.3, metalness: 0.65 })
      );
      trackpad.position.set(0, 0.042, 0.32);
      laptopGroup.add(trackpad);

      const lidPivot = new THREE.Group();
      lidPivot.position.set(0, 0.04, -0.56);
      lidPivot.rotation.x = -0.22;

      const lidBack = new THREE.Mesh(new THREE.BoxGeometry(1.74, 1.1, 0.028), aluminumMat);
      lidBack.position.set(0, 0.55, -0.014);
      lidBack.castShadow = true;
      lidPivot.add(lidBack);

      const bezel = new THREE.Mesh(
        new THREE.BoxGeometry(1.7, 1.06, 0.008),
        new THREE.MeshStandardMaterial({ color: "#0F1012", roughness: 0.3 })
      );
      bezel.position.set(0, 0.55, 0.002);
      lidPivot.add(bezel);

      const screenTex = createMacOSScreenTexture(lang);
      mainScreenMesh = new THREE.Mesh(
        new THREE.PlaneGeometry(1.62, 0.99),
        new THREE.MeshStandardMaterial({
          map: screenTex,
          emissiveMap: screenTex,
          emissive: new THREE.Color("#FFFFFF"),
          emissiveIntensity: 0.72,
          roughness: 0.2,
        })
      );
      mainScreenMesh.position.set(0, 0.55, 0.008);
      lidPivot.add(mainScreenMesh);

      laptopGroup.add(lidPivot);
      scene.add(laptopGroup);
      interactiveMeshes.push({ mesh: laptopGroup, tag: "laptop" });
    }

    // Ergonomic mouse next to laptop
    const mouseGroup = new THREE.Group();
    mouseGroup.position.set(1.18, 0.02, 0.35);

    const mouseBody = new THREE.Mesh(
      new THREE.SphereGeometry(0.13, 24, 18),
      new THREE.MeshStandardMaterial({ color: "#25282E", roughness: 0.32, metalness: 0.25 })
    );
    mouseBody.scale.set(0.95, 0.55, 1.55);
    mouseBody.position.y = 0.045;
    mouseBody.castShadow = true;
    mouseGroup.add(mouseBody);

    const scrollWheel = new THREE.Mesh(
      new THREE.CylinderGeometry(0.022, 0.022, 0.025, 16),
      new THREE.MeshStandardMaterial({ color: "#93A8FF", roughness: 0.3 })
    );
    scrollWheel.rotation.z = Math.PI / 2;
    scrollWheel.position.set(0, 0.088, -0.07);
    mouseGroup.add(scrollWheel);

    scene.add(mouseGroup);
    interactiveMeshes.push({ mesh: mouseGroup, tag: "mouse" });

    // Wired headphones plugged into laptop
    const headphonesGroup = new THREE.Group();
    headphonesGroup.position.set(-1.18, 0.02, -0.28);
    headphonesGroup.rotation.y = 0.42;

    const hpMat = new THREE.MeshStandardMaterial({ color: "#222428", roughness: 0.4, metalness: 0.5 });
    const padMat = new THREE.MeshStandardMaterial({ color: "#151618", roughness: 0.85 });

    // Headband arc
    const headband = new THREE.Mesh(
      new THREE.TorusGeometry(0.22, 0.024, 12, 32, Math.PI),
      hpMat
    );
    headband.position.set(0, 0.16, 0);
    headband.rotation.x = Math.PI / 2.2;
    headband.castShadow = true;
    headphonesGroup.add(headband);

    // Left & Right Earcups
    [-0.21, 0.21].forEach((xPos) => {
      const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.095, 0.06, 24), hpMat);
      cup.rotation.z = Math.PI / 2;
      cup.position.set(xPos, 0.085, 0.08);
      cup.castShadow = true;
      const pad = new THREE.Mesh(new THREE.TorusGeometry(0.075, 0.025, 10, 24), padMat);
      pad.rotation.y = Math.PI / 2;
      pad.position.set(xPos > 0 ? xPos - 0.03 : xPos + 0.03, 0.085, 0.08);
      headphonesGroup.add(cup, pad);
    });

    scene.add(headphonesGroup);
    interactiveMeshes.push({ mesh: headphonesGroup, tag: "headphones" });

    // Visible 3D Audio Cable plugged from Laptop left jack into Headphones
    const cableCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.92, 0.04, 0.05), // Laptop audio jack
      new THREE.Vector3(-1.05, 0.025, 0.18),
      new THREE.Vector3(-1.26, 0.022, 0.05),
      new THREE.Vector3(-1.28, 0.06, -0.18),
    ]);
    const cableMesh = new THREE.Mesh(
      new THREE.TubeGeometry(cableCurve, 24, 0.01, 8, false),
      new THREE.MeshStandardMaterial({ color: "#1B1C20", roughness: 0.6 })
    );
    scene.add(cableMesh);

    // Study lamp on left-front
    const lampGroup = new THREE.Group();
    lampGroup.position.set(-2.28, 0, 0.28);

    const lampMat = new THREE.MeshStandardMaterial({ color: "#222428", roughness: 0.4, metalness: 0.65 });
    const brassMat = new THREE.MeshStandardMaterial({ color: "#C8A464", roughness: 0.3, metalness: 0.8 });

    const lampBase = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.28, 0.05, 32), lampMat);
    lampBase.position.y = 0.025;
    lampBase.castShadow = true;
    lampGroup.add(lampBase);

    const arm1 = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 1.05, 16), lampMat);
    arm1.position.set(-0.06, 0.54, 0);
    arm1.rotation.z = 0.14;
    arm1.castShadow = true;
    lampGroup.add(arm1);

    const joint = new THREE.Mesh(new THREE.SphereGeometry(0.042, 16, 16), brassMat);
    joint.position.set(-0.13, 1.06, 0);
    lampGroup.add(joint);

    const arm2 = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.85, 16), lampMat);
    arm2.position.set(0.15, 1.38, 0.08);
    arm2.rotation.z = -0.65;
    arm2.castShadow = true;
    lampGroup.add(arm2);

    const shade = new THREE.Mesh(
      new THREE.ConeGeometry(0.22, 0.3, 32, 1, true),
      new THREE.MeshStandardMaterial({
        color: "#2B3A2E",
        roughness: 0.35,
        metalness: 0.5,
        side: THREE.DoubleSide,
      })
    );
    shade.position.set(0.42, 1.56, 0.14);
    shade.rotation.z = -0.55;
    shade.castShadow = true;
    lampGroup.add(shade);

    const bulb = new THREE.Mesh(
      new THREE.SphereGeometry(0.07, 16, 16),
      new THREE.MeshBasicMaterial({ color: "#FFD699" })
    );
    bulb.position.set(0.45, 1.48, 0.15);
    lampGroup.add(bulb);

    scene.add(lampGroup);
    interactiveMeshes.push({ mesh: lampGroup, tag: "lamp" });

    // Starling coffee mug facing user
    const mugGroup = new THREE.Group();
    mugGroup.position.set(-1.38, 0, 0.58);

    const coaster = new THREE.Mesh(
      new THREE.CylinderGeometry(0.22, 0.22, 0.02, 28),
      new THREE.MeshStandardMaterial({ color: "#7C5B3E", roughness: 0.9 })
    );
    coaster.position.y = 0.01;
    mugGroup.add(coaster);

    const mugTex = createMugTexture();
    const mugBody = new THREE.Mesh(
      new THREE.CylinderGeometry(0.165, 0.155, 0.34, 32),
      new THREE.MeshStandardMaterial({ map: mugTex, roughness: 0.25 })
    );
    mugBody.position.y = 0.19;
    // Cylinder UV u=0.5 is at +Z in Three.js, slight angle toward camera
    mugBody.rotation.y = 0.22;
    mugBody.castShadow = true;
    mugGroup.add(mugBody);

    const mugHandle = new THREE.Mesh(
      new THREE.TorusGeometry(0.085, 0.02, 12, 24, Math.PI),
      new THREE.MeshStandardMaterial({ color: "#F4EFE4", roughness: 0.25 })
    );
    mugHandle.position.set(-0.155, 0.19, 0);
    mugHandle.rotation.z = Math.PI / 2;
    mugGroup.add(mugHandle);

    const coffeeTop = new THREE.Mesh(
      new THREE.CircleGeometry(0.145, 24),
      new THREE.MeshStandardMaterial({ color: "#2B180E", roughness: 0.15 })
    );
    coffeeTop.rotation.x = -Math.PI / 2;
    coffeeTop.position.y = 0.348;
    mugGroup.add(coffeeTop);

    scene.add(mugGroup);
    interactiveMeshes.push({ mesh: mugGroup, tag: "mug" });

    // Rising Coffee Steam Particles above STARLING Mug
    const steamSpheres: THREE.Mesh[] = [];
    const steamMat = new THREE.MeshBasicMaterial({
      color: "#F4EFE4",
      transparent: true,
      opacity: 0.28,
    });
    for (let i = 0; i < 4; i++) {
      const s = new THREE.Mesh(new THREE.SphereGeometry(0.035, 8, 8), steamMat);
      s.position.set(-1.38 + (i % 2 === 0 ? -0.03 : 0.03), 0.42 + i * 0.12, 0.58);
      scene.add(s);
      steamSpheres.push(s);
    }

    // Walkman and Indonesian cassette tapes
    const tapeGroup = new THREE.Group();
    tapeGroup.position.set(1.68, 0, 0.45);
    tapeGroup.rotation.y = -0.25;

    const deckBody = new THREE.Mesh(
      new THREE.BoxGeometry(0.62, 0.13, 0.42),
      new THREE.MeshStandardMaterial({ color: "#232220", roughness: 0.55, metalness: 0.35 })
    );
    deckBody.position.y = 0.065;
    deckBody.castShadow = true;
    tapeGroup.add(deckBody);

    const cassetteLabel = new THREE.Mesh(
      new THREE.BoxGeometry(0.44, 0.015, 0.24),
      new THREE.MeshStandardMaterial({ color: "#D8B888", roughness: 0.6 })
    );
    cassetteLabel.position.set(0, 0.135, -0.02);
    tapeGroup.add(cassetteLabel);

    // Indonesian Cassette Cases around the Walkman (Nike Ardilla, Dewa 19, Sal Priadi)
    const cassetteColors = ["#2B6CB0", "#C53030", "#2F855A", "#D69E2E"];
    cassetteColors.forEach((col, idx) => {
      const caseMesh = new THREE.Mesh(
        new THREE.BoxGeometry(0.32, 0.045, 0.22),
        new THREE.MeshStandardMaterial({ color: col, roughness: 0.5 })
      );
      caseMesh.position.set(0.36 + (idx % 2) * 0.08, 0.0225 + Math.floor(idx / 2) * 0.046, -0.18 + idx * 0.05);
      caseMesh.rotation.y = 0.15 * (idx - 1.5);
      caseMesh.castShadow = true;
      tapeGroup.add(caseMesh);
    });

    scene.add(tapeGroup);
    interactiveMeshes.push({ mesh: tapeGroup, tag: "tape" });

    // Super-hidden 3D gem near the study lamp (large touch hitbox for mobile & desktop) -> portal to v4
    const hiddenGemGroup = new THREE.Group();
    const hiddenGemMesh = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.11, 0),
      new THREE.MeshStandardMaterial({
        color: "#2447E5",
        emissive: "#1E3AB8",
        emissiveIntensity: 0.65,
        roughness: 0.22,
        metalness: 0.72,
      })
    );
    const hiddenGemHitbox = new THREE.Mesh(
      new THREE.SphereGeometry(0.24, 12, 12),
      new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false })
    );
    hiddenGemGroup.add(hiddenGemMesh, hiddenGemHitbox);
    hiddenGemGroup.position.set(isPhoneViewport ? -1.45 : -2.25, 0.14, -0.18);
    scene.add(hiddenGemGroup);
    interactiveMeshes.push({ mesh: hiddenGemGroup, tag: "hidden_v4" });

    // Raycasting and animation loop
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let targetTiltX = 0;
    let targetTiltY = 0;
    let lampOn = true;
    let elapsed = 0;

    const getHitTag = (clientX: number, clientY: number) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);

      for (const item of interactiveMeshes) {
        const hits = raycaster.intersectObject(item.mesh, true);
        if (hits.length > 0) return item.tag;
      }
      return null;
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      targetTiltX = ((e.clientX - rect.left) / rect.width - 0.5) * 0.4;
      targetTiltY = ((e.clientY - rect.top) / rect.height - 0.5) * 0.22;

      const hit = getHitTag(e.clientX, e.clientY);
      renderer.domElement.style.cursor = hit ? "pointer" : "default";

      const labels: Record<string, { id: string; en: string }> = {
        laptop: {
          id: "MacBook Ziyad: Klik untuk masuk ke ZiyadOS",
          en: "Ziyad's MacBook: Click to unlock ZiyadOS",
        },
        tape: {
          id: "Walkman & Kaset Pita Indonesia: Klik untuk putar lagu",
          en: "Walkman & Indonesian Tapes: Click to play music",
        },
        lamp: {
          id: "Lampu Belajar: Klik untuk ubah pencahayaan",
          en: "Study Lamp: Click to toggle light",
        },
        mug: {
          id: "Cangkir Kopi STARLING: Usaha kopi keliling HMTC",
          en: "STARLING Coffee Mug: HMTC mobile coffee venture",
        },
        mouse: {
          id: "Mouse Nirkabel: Terhubung ke MacBook",
          en: "Wireless Mouse: Connected to MacBook",
        },
        headphones: {
          id: "Headphone Kabel: Klik untuk putar/jeda musik",
          en: "Wired Headphones: Click to play/pause music",
        },
        hidden_v4: {
          id: "Hidden Gem: Portal ke Porto v4",
          en: "Hidden Gem: Portal to Porto v4",
        },
      };

      callbacksRef.current.onHoverObject(hit ? labels[hit][lang] : null);
    };

    const onClick = (e: MouseEvent) => {
      const hit = getHitTag(e.clientX, e.clientY);
      if (hit === "laptop") {
        callbacksRef.current.onClickLaptop();
      } else if (hit === "tape" || hit === "headphones") {
        callbacksRef.current.onClickTape();
      } else if (hit === "lamp") {
        lampOn = !lampOn;
        lampSpot.intensity = lampOn ? 20 : 3;
        bulb.visible = lampOn;
      } else if (hit === "hidden_v4") {
        window.open("https://itsyad.github.io/ziyad-porto-v4/", "_blank", "noopener,noreferrer");
      }
    };

    renderer.domElement.addEventListener("pointermove", onPointerMove);
    renderer.domElement.addEventListener("click", onClick);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.fov = w < h ? 48 : 40;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      baseCamPos = getResponsiveCamPos(w, h);
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    let rafId = 0;
    const zoomTargetPos = new THREE.Vector3(-0.05, 0.72, 1.02);
    const zoomLookTarget = new THREE.Vector3(-0.05, 0.62, -0.32);

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      elapsed += 0.016;

      // Twinkle stars slowly + 2 Shooting star streaks visible through window
      stars.rotation.y = elapsed * 0.008;
      const shoot1 = (elapsed * 0.42) % 3.5;
      if (shoot1 < 1) {
        shootingStar1.visible = true;
        shootingStar1.position.set(-3.2 + shoot1 * 7.2, 3.4 - shoot1 * 1.5, -4.8);
      } else {
        shootingStar1.visible = false;
      }

      const shoot2 = ((elapsed + 1.8) * 0.36) % 4.5;
      if (shoot2 < 1) {
        shootingStar2.visible = true;
        shootingStar2.position.set(2.8 - shoot2 * 6.4, 3.2 - shoot2 * 1.2, -5.2);
      } else {
        shootingStar2.visible = false;
      }

      // Subtle breathing screen glow on main device
      const screenMat = mainScreenMesh.material as THREE.MeshStandardMaterial;
      screenMat.emissiveIntensity = 0.72 + Math.sin(elapsed * 2.2) * 0.08;

      // Animate coffee steam rising
      steamSpheres.forEach((s, idx) => {
        const phase = (elapsed * 0.45 + idx * 0.25) % 1;
        s.position.y = 0.38 + phase * 0.42;
        s.position.x = -1.38 + Math.sin(elapsed * 2 + idx) * 0.035;
        s.scale.setScalar(0.6 + phase * 0.8);
      });

      // Animate headphones bobbing when music is playing!
      if (isMusicPlayingRef.current) {
        headphonesGroup.position.y = 0.02 + Math.abs(Math.sin(elapsed * 5.2)) * 0.05;
        headphonesGroup.rotation.z = Math.sin(elapsed * 2.6) * 0.06;
      } else {
        headphonesGroup.position.y += (0.02 - headphonesGroup.position.y) * 0.1;
        headphonesGroup.rotation.z += (0 - headphonesGroup.rotation.z) * 0.1;
      }

      if (isZoomingRef.current) {
        camera.position.lerp(zoomTargetPos, 0.09);
        camera.lookAt(zoomLookTarget);
      } else {
        const desiredPos = new THREE.Vector3(
          baseCamPos.x + targetTiltX,
          baseCamPos.y - targetTiltY,
          baseCamPos.z
        );
        camera.position.lerp(desiredPos, 0.07);
        camera.lookAt(baseLookAt);
      }

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
      renderer.domElement.removeEventListener("pointermove", onPointerMove);
      renderer.domElement.removeEventListener("click", onClick);
      renderer.dispose();
      if (renderer.domElement.parentElement === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [lang]);

  return <div ref={mountRef} className="w-full h-full" />;
}
