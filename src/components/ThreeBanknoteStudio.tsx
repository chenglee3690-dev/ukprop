import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { RectAreaLightUniformsLib } from "three/addons/lights/RectAreaLightUniformsLib.js";
import { ChevronDown, ChevronUp, Layers, Ruler, RotateCcw } from "lucide-react";
import { DenominationKey } from "../types";

interface ThreeBanknoteStudioProps {
  initialDenomination?: DenominationKey;
  fullViewport?: boolean;
  onAddDenominationToCart?: (denom: DenominationKey) => void;
}

type CameraPreset = "hero" | "top" | "edge" | "scale";

const DENOM_CONFIG: Record<
  DenominationKey,
  {
    symbol: string;
    words: string;
    bundleTotal: string;
    propDims: string;
    boeDims: string;
    propWidth: number;
    propDepth: number;
    boeWidth: number;
    boeDepth: number;
    primaryHex: string;
    secondaryHex: string;
    paperTint: string;
    bandHex: string;
    serial: string;
  }
> = {
  "10": {
    symbol: "£10",
    words: "TEN POUNDS",
    bundleTotal: "£1,000",
    propDims: "99mm × 52mm",
    boeDims: "132mm × 69mm",
    propWidth: 1.56,
    propDepth: 0.82,
    boeWidth: 2.08,
    boeDepth: 1.09,
    primaryHex: "#9A4E1C",
    secondaryHex: "#D48446",
    paperTint: "#F7EFE6",
    bandHex: "#8C5828",
    serial: "AB01 123456",
  },
  "20": {
    symbol: "£20",
    words: "TWENTY POUNDS",
    bundleTotal: "£2,000",
    propDims: "104mm × 55mm",
    boeDims: "139mm × 73mm",
    propWidth: 1.64,
    propDepth: 0.87,
    boeWidth: 2.19,
    boeDepth: 1.15,
    primaryHex: "#4B3078",
    secondaryHex: "#8567B8",
    paperTint: "#F3EFF8",
    bandHex: "#E3D6BF",
    serial: "AB20 884219",
  },
  "50": {
    symbol: "£50",
    words: "FIFTY POUNDS",
    bundleTotal: "£5,000",
    propDims: "110mm × 58mm",
    boeDims: "146mm × 77mm",
    propWidth: 1.74,
    propDepth: 0.92,
    boeWidth: 2.31,
    boeDepth: 1.22,
    primaryHex: "#7A1F2E",
    secondaryHex: "#B54858",
    paperTint: "#F8EEEF",
    bandHex: "#8B5A2B",
    serial: "BA77 123456",
  },
};

const CAMERA_PRESETS: Record<
  CameraPreset,
  { pos: [number, number, number]; target: [number, number, number]; label: string }
> = {
  hero: { pos: [2.25, 1.55, 2.35], target: [0, 0.22, 0], label: "Hero 45°" },
  top: { pos: [0.02, 2.85, 0.35], target: [0, 0.15, 0], label: "Top Face" },
  edge: { pos: [2.1, 0.48, 0.9], target: [0, 0.18, 0], label: "Paper Edge" },
  scale: { pos: [0.25, 2.6, 1.75], target: [0, 0.12, 0], label: "25% Scale" },
};

// Pre-allocated scratch helpers outside animation loop
const _desiredCamPos = new THREE.Vector3();
const _desiredTarget = new THREE.Vector3();

function createBanknoteFaceTexture(
  denom: DenominationKey,
  maxAnisotropy: number
): THREE.CanvasTexture {
  const cfg = DENOM_CONFIG[denom];
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 540;
  const ctx = canvas.getContext("2d")!;

  // Matte cotton paper base
  ctx.fillStyle = cfg.paperTint;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Subtle paper fiber grain
  for (let i = 0; i < 2400; i++) {
    const x = (Math.sin(i * 12.9898) * 43758.5453) % 1;
    const y = (Math.sin(i * 78.233) * 43758.5453) % 1;
    const px = Math.abs(x) * canvas.width;
    const py = Math.abs(y) * canvas.height;
    ctx.fillStyle = i % 2 === 0 ? "rgba(15,23,42,0.03)" : "rgba(212,175,55,0.04)";
    ctx.fillRect(px, py, 2, 1.5);
  }

  // Outer engraved guilloche border
  ctx.strokeStyle = cfg.primaryHex;
  ctx.lineWidth = 10;
  ctx.strokeRect(24, 24, canvas.width - 48, canvas.height - 48);

  ctx.strokeStyle = cfg.secondaryHex;
  ctx.lineWidth = 2;
  ctx.strokeRect(38, 38, canvas.width - 76, canvas.height - 76);

  // Guilloche wave bands
  ctx.save();
  ctx.strokeStyle = cfg.secondaryHex;
  ctx.globalAlpha = 0.25;
  ctx.lineWidth = 1.5;
  for (let row = 0; row < 10; row++) {
    ctx.beginPath();
    for (let x = 50; x <= canvas.width - 50; x += 12) {
      const y = 135 + row * 30 + Math.sin(x * 0.035 + row * 0.7) * 14;
      if (x === 50) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
  ctx.restore();

  // Issuing Authority Header
  ctx.fillStyle = cfg.primaryHex;
  ctx.font = "800 34px Montserrat, sans-serif";
  ctx.fillText("BANK OF ALBION", 64, 96);

  ctx.fillStyle = "#334155";
  ctx.font = "600 18px Plus Jakarta Sans, sans-serif";
  ctx.fillText("MOTION PICTURE & TELEVISION PROP CURRENCY", 64, 126);

  // Top-left & Bottom-left & Top-right denomination numerals
  ctx.fillStyle = cfg.primaryHex;
  ctx.font = "800 72px Montserrat, sans-serif";
  ctx.fillText(cfg.symbol, 64, 224);

  ctx.font = "700 24px Montserrat, sans-serif";
  ctx.fillText(cfg.words, 64, 260);
  ctx.font = "700 44px Montserrat, sans-serif";
  ctx.fillText(cfg.symbol, 64, 476);

  ctx.textAlign = "right";
  ctx.font = "800 66px Montserrat, sans-serif";
  ctx.fillText(cfg.symbol, canvas.width - 64, 114);
  ctx.textAlign = "left";

  // Fictional Portrait Medallion (Right Side)
  const cx = 760;
  const cy = 285;
  ctx.save();
  ctx.beginPath();
  ctx.ellipse(cx, cy, 122, 152, 0, 0, Math.PI * 2);
  ctx.fillStyle = "#EAE3D8";
  ctx.fill();
  ctx.lineWidth = 5;
  ctx.strokeStyle = cfg.primaryHex;
  ctx.stroke();

  // Engraved bust silhouette
  ctx.beginPath();
  ctx.arc(cx, cy - 34, 46, 0, Math.PI * 2);
  ctx.fillStyle = cfg.primaryHex;
  ctx.globalAlpha = 0.78;
  ctx.fill();

  ctx.beginPath();
  ctx.ellipse(cx, cy + 72, 74, 58, 0, Math.PI, Math.PI * 2);
  ctx.fill();
  ctx.globalAlpha = 1;

  // Fine engraving hatch lines across medallion
  ctx.clip();
  ctx.strokeStyle = "rgba(248,250,252,0.3)";
  ctx.lineWidth = 1.5;
  for (let y = cy - 160; y <= cy + 160; y += 6) {
    ctx.beginPath();
    ctx.moveTo(cx - 130, y);
    ctx.lineTo(cx + 130, y);
    ctx.stroke();
  }
  ctx.restore();

  // Serial Numbers
  ctx.fillStyle = "#1E293B";
  ctx.font = "600 22px JetBrains Mono, monospace";
  ctx.fillText(cfg.serial, 64, 340);
  ctx.fillText(cfg.serial, 725, 476);

  // Legal Compliance Stamps ("SPECIMEN" & "PROP USE ONLY")
  ctx.save();
  ctx.translate(370, 320);
  ctx.rotate(-0.28);
  ctx.strokeStyle = "#B91C1C";
  ctx.lineWidth = 5;
  ctx.strokeRect(-145, -42, 290, 84);
  ctx.fillStyle = "#B91C1C";
  ctx.font = "800 44px Montserrat, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("SPECIMEN", 0, 14);
  ctx.restore();

  ctx.save();
  ctx.translate(765, 295);
  ctx.rotate(-0.28);
  ctx.fillStyle = "rgba(185, 28, 28, 0.9)";
  ctx.font = "800 30px Montserrat, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("PROP USE ONLY", 0, 10);
  ctx.restore();

  // Scale notice footer
  ctx.fillStyle = "#475569";
  ctx.font = "600 15px JetBrains Mono, monospace";
  ctx.fillText(`NON-LEGAL TENDER · 25% REDUCED SCALE (${cfg.propDims}) · 120GSM MATTE`, 210, 476);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  tex.needsUpdate = true;
  return tex;
}

function createPaperStackEdgeTexture(
  denom: DenominationKey,
  maxAnisotropy: number
): { map: THREE.CanvasTexture; bumpMap: THREE.CanvasTexture } {
  const cfg = DENOM_CONFIG[denom];
  const width = 512;
  const height = 256;

  const colorCanvas = document.createElement("canvas");
  colorCanvas.width = width;
  colorCanvas.height = height;
  const cCtx = colorCanvas.getContext("2d")!;

  const bumpCanvas = document.createElement("canvas");
  bumpCanvas.width = width;
  bumpCanvas.height = height;
  const bCtx = bumpCanvas.getContext("2d")!;

  cCtx.fillStyle = cfg.paperTint;
  cCtx.fillRect(0, 0, width, height);

  bCtx.fillStyle = "#808080";
  bCtx.fillRect(0, 0, width, height);

  // 100 crisp individual paper sheets
  const sheetCount = 100;
  const step = height / sheetCount;
  for (let i = 0; i < sheetCount; i++) {
    const y = i * step;
    const shade = i % 2 === 0 ? "rgba(15,23,42,0.16)" : "rgba(255,255,255,0.45)";
    cCtx.fillStyle = shade;
    cCtx.fillRect(0, y, width, Math.max(1, step * 0.52));

    // Edge ink bleed accent
    if (i % 3 === 0) {
      cCtx.fillStyle = cfg.primaryHex;
      cCtx.globalAlpha = 0.08;
      cCtx.fillRect(0, y, width, step * 0.4);
      cCtx.globalAlpha = 1;
    }

    bCtx.fillStyle = i % 2 === 0 ? "#454545" : "#d8d8d8";
    bCtx.fillRect(0, y, width, Math.max(1, step * 0.55));
  }

  const map = new THREE.CanvasTexture(colorCanvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = maxAnisotropy;

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.colorSpace = THREE.NoColorSpace;
  bumpMap.anisotropy = maxAnisotropy;

  return { map, bumpMap };
}

function createBandTexture(denom: DenominationKey, maxAnisotropy: number): THREE.CanvasTexture {
  const cfg = DENOM_CONFIG[denom];
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d")!;

  ctx.fillStyle = cfg.bandHex;
  ctx.fillRect(0, 0, 512, 512);

  // Side accent stripes
  ctx.fillStyle = cfg.primaryHex;
  ctx.fillRect(0, 0, 512, 56);
  ctx.fillRect(0, 456, 512, 56);

  ctx.fillStyle = cfg.bandHex === "#E3D6BF" ? "#1E293B" : "#F8FAFC";
  ctx.textAlign = "center";
  ctx.font = "700 32px Montserrat, sans-serif";
  ctx.fillText("BANK OF ALBION", 256, 175);

  ctx.font = "800 66px Montserrat, sans-serif";
  ctx.fillText(cfg.bundleTotal, 256, 268);

  ctx.font = "700 22px JetBrains Mono, monospace";
  ctx.fillText(`${cfg.symbol} × 100 PROP NOTES`, 256, 332);

  ctx.fillStyle = cfg.bandHex === "#E3D6BF" ? "#B91C1C" : "#FDE68A";
  ctx.font = "700 20px Montserrat, sans-serif";
  ctx.fillText("SPECIMEN · FILM & TV PROP", 256, 385);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  return tex;
}

function createContactShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext("2d")!;
  const grad = ctx.createRadialGradient(128, 128, 18, 128, 128, 126);
  grad.addColorStop(0, "rgba(2, 6, 23, 0.72)");
  grad.addColorStop(0.55, "rgba(2, 6, 23, 0.28)");
  grad.addColorStop(1, "rgba(2, 6, 23, 0)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createScaleLabelTexture(denom: DenominationKey, maxAnisotropy: number): THREE.CanvasTexture {
  const cfg = DENOM_CONFIG[denom];
  const canvas = document.createElement("canvas");
  canvas.width = 768;
  canvas.height = 128;
  const ctx = canvas.getContext("2d")!;

  ctx.fillStyle = "#0F172A";
  ctx.fillRect(0, 0, 768, 128);
  ctx.strokeStyle = "#D4AF37";
  ctx.lineWidth = 4;
  ctx.strokeRect(4, 4, 760, 120);

  ctx.fillStyle = "#D4AF37";
  ctx.font = "700 22px JetBrains Mono, monospace";
  ctx.fillText(`UK PROP NOTES ${cfg.symbol}: ${cfg.propDims} (25% SMALLER)`, 26, 52);

  ctx.fillStyle = "#CBD5E1";
  ctx.font = "500 20px JetBrains Mono, monospace";
  ctx.fillText(`GENUINE BoE ${cfg.symbol}: ${cfg.boeDims} (DASHED OUTER FRAME)`, 26, 94);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  return tex;
}

export function ThreeBanknoteStudio({
  initialDenomination = "50",
  fullViewport = false,
  onAddDenominationToCart,
}: ThreeBanknoteStudioProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [denomination, setDenomination] = useState<DenominationKey>(initialDenomination);
  const [explodeFactor, setExplodeFactor] = useState<number>(0.25);
  const [showScaleCompare, setShowScaleCompare] = useState<boolean>(true);
  const [activePreset, setActivePreset] = useState<CameraPreset>("hero");
  const [dockCollapsed, setDockCollapsed] = useState<boolean>(false);
  const [contextLost, setContextLost] = useState<boolean>(false);

  const stateRef = useRef({
    denomination,
    explodeFactor,
    showScaleCompare,
    targetExplode: explodeFactor,
    camTransitionActive: false,
    preset: "hero" as CameraPreset,
  });

  const sceneApiRef = useRef<{
    applyDenomination: (d: DenominationKey) => void;
    setScaleVisible: (v: boolean) => void;
    triggerPreset: (p: CameraPreset) => void;
    requestRender: () => void;
  } | null>(null);

  useEffect(() => {
    stateRef.current.denomination = denomination;
    sceneApiRef.current?.applyDenomination(denomination);
  }, [denomination]);

  useEffect(() => {
    stateRef.current.targetExplode = explodeFactor;
    sceneApiRef.current?.requestRender();
  }, [explodeFactor]);

  useEffect(() => {
    stateRef.current.showScaleCompare = showScaleCompare;
    sceneApiRef.current?.setScaleVisible(showScaleCompare);
  }, [showScaleCompare]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        (e.key === "h" || e.key === "H") &&
        document.activeElement?.tagName !== "INPUT" &&
        document.activeElement?.tagName !== "TEXTAREA"
      ) {
        setDockCollapsed((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // Software WebGL probe (reads GPU renderer string, never UA)
    const isSoftwareGl = (() => {
      try {
        const probe = document.createElement("canvas");
        const gl = probe.getContext("webgl2");
        if (!gl) return true;
        const ext = gl.getExtension("WEBGL_debug_renderer_info");
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
        const gpu = String(gl.getParameter(param));
        gl.getExtension("WEBGL_lose_context")?.loseContext();
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      } catch {
        return true;
      }
    })();

    const width = container.clientWidth || 1280;
    const height = container.clientHeight || 680;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0b1220);
    scene.fog = new THREE.FogExp2(0x0b1220, 0.055);

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 40);
    camera.position.set(...CAMERA_PRESETS.hero.pos);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      powerPreference: "high-performance",
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    container.innerHTML = "";
    container.appendChild(renderer.domElement);
    renderer.domElement.style.display = "block";
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";

    const onContextLost = (ev: Event) => {
      ev.preventDefault();
      setContextLost(true);
    };
    const onContextRestored = () => {
      setContextLost(false);
      requestRender();
    };
    renderer.domElement.addEventListener("webglcontextlost", onContextLost);
    renderer.domElement.addEventListener("webglcontextrestored", onContextRestored);

    // Mandatory RoomEnvironment studio reflections
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTex = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;
    pmremGenerator.dispose();

    // Warm/cool 3-point studio lighting + optional softbox RectAreaLights
    const hemiLight = new THREE.HemisphereLight(0xcbdcf7, 0x0f172a, 0.72);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff1d6, 2.2);
    keyLight.position.set(3.2, 4.5, 2.6);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.width = 1024;
    keyLight.shadow.mapSize.height = 1024;
    keyLight.shadow.camera.near = 0.5;
    keyLight.shadow.camera.far = 14;
    keyLight.shadow.camera.left = -2.8;
    keyLight.shadow.camera.right = 2.8;
    keyLight.shadow.camera.top = 2.8;
    keyLight.shadow.camera.bottom = -2.8;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xd4af37, 0.95);
    rimLight.position.set(-3.0, 2.2, -2.5);
    scene.add(rimLight);

    if (!isSoftwareGl) {
      RectAreaLightUniformsLib.init();
      const overheadSoftbox = new THREE.RectAreaLight(0xffffff, 2.6, 3.2, 1.8);
      overheadSoftbox.position.set(0, 3.2, 0.4);
      overheadSoftbox.lookAt(0, 0, 0);
      scene.add(overheadSoftbox);
    }

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(...CAMERA_PRESETS.hero.target);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.minDistance = 1.4;
    controls.maxDistance = 5.4;
    controls.maxPolarAngle = Math.PI / 2 - 0.04;
    controls.minPolarAngle = 0.12;

    // Cancel scripted camera presets immediately on user interaction
    controls.addEventListener("start", () => {
      stateRef.current.camTransitionActive = false;
    });

    const maxAniso = renderer.capabilities.getMaxAnisotropy();
    const disposables: Array<{ dispose: () => void }> = [];

    // Studio floor plane
    const floorGeo = new THREE.CircleGeometry(14, 64);
    floorGeo.rotateX(-Math.PI / 2);
    const floorMat = new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      roughness: 0.92,
      metalness: 0.05,
    });
    const floorMesh = new THREE.Mesh(floorGeo, floorMat);
    floorMesh.position.y = -0.14;
    floorMesh.receiveShadow = true;
    scene.add(floorMesh);
    disposables.push(floorGeo, floorMat);

    // Composite Studio Assembly (grounded at y = 0)
    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // 1. Contact Shadow Plane directly beneath plinth
    const shadowTex = createContactShadowTexture();
    const shadowGeo = new THREE.PlaneGeometry(3.4, 3.4);
    shadowGeo.rotateX(-Math.PI / 2);
    const shadowMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.48,
    });
    const shadowPlane = new THREE.Mesh(shadowGeo, shadowMat);
    shadowPlane.position.y = -0.138;
    rootGroup.add(shadowPlane);
    disposables.push(shadowTex, shadowGeo, shadowMat);

    // 2. Dark Slate Turntable Plinth + 3. Brushed Brass Bezel Ring
    const plinthGeo = new THREE.CylinderGeometry(1.42, 1.48, 0.12, 64);
    const plinthMat = new THREE.MeshStandardMaterial({
      color: 0x162033,
      roughness: 0.78,
      metalness: 0.12,
    });
    const plinthMesh = new THREE.Mesh(plinthGeo, plinthMat);
    plinthMesh.position.y = -0.06;
    plinthMesh.receiveShadow = true;
    plinthMesh.castShadow = true;
    rootGroup.add(plinthMesh);

    const brassRingGeo = new THREE.TorusGeometry(1.43, 0.016, 18, 72);
    brassRingGeo.rotateX(Math.PI / 2);
    const brassMat = new THREE.MeshPhysicalMaterial({
      color: 0xd4af37,
      metalness: 0.94,
      roughness: 0.18,
      anisotropy: 0.8,
      clearcoat: 0.35,
    });
    const brassRing = new THREE.Mesh(brassRingGeo, brassMat);
    brassRing.position.y = 0.002;
    rootGroup.add(brassRing);
    disposables.push(plinthGeo, plinthMat, brassRingGeo, brassMat);

    // Dynamic texture & stack sub-group (rebuilt cleanly when denomination changes)
    const propAssembly = new THREE.Group();
    rootGroup.add(propAssembly);

    let dynamicDisposables: Array<{ dispose: () => void }> = [];
    let fannedNotes: THREE.Mesh[] = [];
    let bandMeshRef: THREE.Mesh | null = null;
    let scaleGroupRef: THREE.Group | null = null;

    function buildPropStack(denom: DenominationKey) {
      dynamicDisposables.forEach((d) => d.dispose());
      dynamicDisposables = [];
      while (propAssembly.children.length > 0) {
        propAssembly.remove(propAssembly.children[0]);
      }
      fannedNotes = [];

      const cfg = DENOM_CONFIG[denom];
      const stackHeight = 0.19;
      const faceTex = createBanknoteFaceTexture(denom, maxAniso);
      const { map: edgeMap, bumpMap: edgeBump } = createPaperStackEdgeTexture(denom, maxAniso);
      const bandTex = createBandTexture(denom, maxAniso);
      const scaleLabelTex = createScaleLabelTexture(denom, maxAniso);

      const faceMat = new THREE.MeshStandardMaterial({
        map: faceTex,
        roughness: 0.88, // 120gsm anti-glare matte paper
        metalness: 0.02,
      });
      const edgeMat = new THREE.MeshStandardMaterial({
        map: edgeMap,
        bumpMap: edgeBump,
        bumpScale: 0.008,
        roughness: 0.92,
        metalness: 0.0,
      });
      const underMat = new THREE.MeshStandardMaterial({
        color: 0xe2e8f0,
        roughness: 0.94,
        metalness: 0.0,
      });

      // 4. Primary 100-note main stack block (bottom-center flush on plinth at y = 0)
      const stackGeo = new THREE.BoxGeometry(cfg.propWidth, stackHeight, cfg.propDepth);
      const stackMesh = new THREE.Mesh(stackGeo, [
        edgeMat,
        edgeMat,
        faceMat,
        underMat,
        edgeMat,
        edgeMat,
      ]);
      stackMesh.position.set(0, stackHeight / 2, 0);
      stackMesh.castShadow = true;
      stackMesh.receiveShadow = true;
      propAssembly.add(stackMesh);

      // 5. Authentic Kraft Paper Currency Band wrapped tightly around stack
      const bandWidth = cfg.propWidth * 0.24;
      const bandGeo = new THREE.BoxGeometry(
        bandWidth,
        stackHeight + 0.006,
        cfg.propDepth + 0.012
      );
      const bandMat = new THREE.MeshStandardMaterial({
        map: bandTex,
        roughness: 0.84,
        metalness: 0.04,
      });
      const bandMesh = new THREE.Mesh(bandGeo, bandMat);
      bandMesh.position.set(0, stackHeight / 2 + 0.002, 0);
      bandMesh.castShadow = true;
      bandMesh.receiveShadow = true;
      propAssembly.add(bandMesh);
      bandMeshRef = bandMesh;

      // 6–8. Three fanned inspection notes on top of stack (animated by Explode slider)
      const singleNoteGeo = new THREE.BoxGeometry(cfg.propWidth, 0.0035, cfg.propDepth);
      for (let i = 0; i < 3; i++) {
        const noteMesh = new THREE.Mesh(singleNoteGeo, [
          edgeMat,
          edgeMat,
          faceMat,
          underMat,
          edgeMat,
          edgeMat,
        ]);
        noteMesh.position.set(0, stackHeight + 0.004 + i * 0.005, 0);
        noteMesh.castShadow = true;
        noteMesh.receiveShadow = true;
        propAssembly.add(noteMesh);
        fannedNotes.push(noteMesh);
      }

      // 9. Loose hero note resting beside the stack on the slate plinth
      const looseNoteMesh = new THREE.Mesh(singleNoteGeo, [
        edgeMat,
        edgeMat,
        faceMat,
        underMat,
        edgeMat,
        edgeMat,
      ]);
      looseNoteMesh.position.set(-0.22, 0.003, 0.72);
      looseNoteMesh.rotation.y = 0.24;
      looseNoteMesh.castShadow = true;
      looseNoteMesh.receiveShadow = true;
      propAssembly.add(looseNoteMesh);

      // 10. 25% Scale Comparison Frame (Genuine BoE dimensions vs UK Prop Notes dimensions)
      const scaleGroup = new THREE.Group();
      scaleGroup.visible = stateRef.current.showScaleCompare;

      const boeOutlineGeo = new THREE.EdgesGeometry(
        new THREE.BoxGeometry(cfg.boeWidth, 0.006, cfg.boeDepth)
      );
      const boeLineMat = new THREE.LineDashedMaterial({
        color: 0xd4af37,
        dashSize: 0.06,
        gapSize: 0.03,
      });
      const boeOutline = new THREE.LineSegments(boeOutlineGeo, boeLineMat);
      boeOutline.computeLineDistances();
      boeOutline.position.y = 0.008;
      scaleGroup.add(boeOutline);

      // Brass scale caliper bar along front edge
      const rulerGeo = new THREE.BoxGeometry(cfg.boeWidth, 0.012, 0.028);
      const rulerMesh = new THREE.Mesh(rulerGeo, brassMat);
      rulerMesh.position.set(0, 0.007, cfg.boeDepth / 2 + 0.06);
      scaleGroup.add(rulerMesh);

      // Scale specification placard on plinth
      const placardGeo = new THREE.PlaneGeometry(1.42, 0.24);
      placardGeo.rotateX(-Math.PI / 2);
      const placardMat = new THREE.MeshStandardMaterial({
        map: scaleLabelTex,
        roughness: 0.5,
        metalness: 0.15,
        polygonOffset: true,
        polygonOffsetFactor: -1,
        polygonOffsetUnits: -1,
      });
      const placardMesh = new THREE.Mesh(placardGeo, placardMat);
      placardMesh.position.set(0, 0.009, -cfg.boeDepth / 2 - 0.18);
      scaleGroup.add(placardMesh);

      propAssembly.add(scaleGroup);
      scaleGroupRef = scaleGroup;

      dynamicDisposables.push(
        faceTex,
        edgeMap,
        edgeBump,
        bandTex,
        scaleLabelTex,
        faceMat,
        edgeMat,
        underMat,
        stackGeo,
        bandGeo,
        bandMat,
        singleNoteGeo,
        boeOutlineGeo,
        boeLineMat,
        rulerGeo,
        placardGeo,
        placardMat
      );
    }

    buildPropStack(stateRef.current.denomination);

    // Pre-warm shaders when running on hardware GPU
    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Coalesced render loop with exponential damping + software-WebGL fence guard
    let frameId = 0;
    let renderBusy = false;
    let renderDirty = false;
    let currentExplode = stateRef.current.targetExplode;
    let lastTime = performance.now();

    function afterDraw(cb: () => void) {
      try {
        const gl = renderer.getContext() as WebGL2RenderingContext;
        const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
        gl.flush();
        const poll = () => {
          const status = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
          if (status === gl.UNSIGNALED) {
            frameId = window.setTimeout(poll, 5);
          } else {
            if (sync) gl.deleteSync(sync);
            frameId = window.setTimeout(cb, 80);
          }
        };
        frameId = window.setTimeout(poll, 5);
      } catch {
        frameId = window.setTimeout(cb, 80);
      }
    }

    function applyExplodeKinematics(factor: number) {
      const baseTop = 0.194;
      fannedNotes.forEach((note, idx) => {
        const layer = idx + 1;
        note.position.y = baseTop + layer * (0.004 + factor * 0.11);
        note.position.x = factor * (idx - 1) * 0.22;
        note.position.z = factor * (idx === 1 ? -0.05 : 0.08);
        note.rotation.y = factor * (idx - 1) * 0.24;
        note.rotation.z = factor * (idx - 1) * -0.04;
      });
      if (bandMeshRef) {
        bandMeshRef.position.y = 0.097 + factor * 0.025;
      }
    }

    applyExplodeKinematics(currentExplode);

    function requestRender() {
      if (renderBusy) {
        renderDirty = true;
        return;
      }
      renderBusy = true;
      frameId = requestAnimationFrame((now) => {
        renderDirty = false;
        const dt = Math.min((now - lastTime) / 1000, 0.1);
        lastTime = now;

        let needsMoreFrames = false;

        // Smooth exploded-layer damping
        const targetExplode = stateRef.current.targetExplode;
        if (Math.abs(currentExplode - targetExplode) > 0.001) {
          currentExplode = isSoftwareGl
            ? targetExplode
            : THREE.MathUtils.damp(currentExplode, targetExplode, 9, dt);
          applyExplodeKinematics(currentExplode);
          if (Math.abs(currentExplode - targetExplode) > 0.002) {
            needsMoreFrames = true;
          }
        }

        // Smooth camera preset damping
        if (stateRef.current.camTransitionActive) {
          const p = CAMERA_PRESETS[stateRef.current.preset];
          _desiredCamPos.set(...p.pos);
          _desiredTarget.set(...p.target);
          if (isSoftwareGl) {
            camera.position.copy(_desiredCamPos);
            controls.target.copy(_desiredTarget);
            stateRef.current.camTransitionActive = false;
          } else {
            const alpha = 1 - Math.exp(-7 * dt);
            camera.position.lerp(_desiredCamPos, alpha);
            controls.target.lerp(_desiredTarget, alpha);
            if (
              camera.position.distanceTo(_desiredCamPos) < 0.015 &&
              controls.target.distanceTo(_desiredTarget) < 0.015
            ) {
              camera.position.copy(_desiredCamPos);
              controls.target.copy(_desiredTarget);
              stateRef.current.camTransitionActive = false;
            } else {
              needsMoreFrames = true;
            }
          }
        }

        const controlsChanged = controls.update();
        if (controlsChanged && !isSoftwareGl) {
          needsMoreFrames = true;
        }

        renderer.render(scene, camera);

        const done = () => {
          renderBusy = false;
          if (renderDirty || needsMoreFrames) {
            requestRender();
          }
        };
        if (isSoftwareGl) {
          afterDraw(done);
        } else {
          done();
        }
      });
    }

    controls.addEventListener("change", () => requestRender());

    sceneApiRef.current = {
      applyDenomination: (d: DenominationKey) => {
        buildPropStack(d);
        applyExplodeKinematics(currentExplode);
        requestRender();
      },
      setScaleVisible: (v: boolean) => {
        if (scaleGroupRef) {
          scaleGroupRef.visible = v;
        }
        requestRender();
      },
      triggerPreset: (p: CameraPreset) => {
        stateRef.current.preset = p;
        stateRef.current.camTransitionActive = true;
        requestRender();
      },
      requestRender,
    };

    const handleResize = () => {
      if (!mountRef.current) return;
      const w = mountRef.current.clientWidth || 1280;
      const h = mountRef.current.clientHeight || 680;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
      requestRender();
    };
    window.addEventListener("resize", handleResize);

    requestRender();

    return () => {
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener("resize", handleResize);
      renderer.domElement.removeEventListener("webglcontextlost", onContextLost);
      renderer.domElement.removeEventListener("webglcontextrestored", onContextRestored);
      controls.dispose();
      dynamicDisposables.forEach((d) => d.dispose());
      disposables.forEach((d) => d.dispose());
      envTex.dispose();
      renderer.dispose();
      sceneApiRef.current = null;
    };
  }, []);

  const cfg = DENOM_CONFIG[denomination];

  return (
    <section
      aria-label="Interactive 3D Banknote Stack & Scale Inspector"
      className={`relative w-full overflow-hidden bg-[#0B1220] text-[#F8FAFC] ${
        fullViewport ? "h-[calc(100vh-64px)] min-h-[600px]" : "h-[600px] lg:h-[660px] rounded-xl border border-slate-800"
      }`}
    >
      {/* Isolated WebGL mount container */}
      <div ref={mountRef} className="w-full h-full cursor-grab active:cursor-grabbing" />

      {contextLost && (
        <div className="absolute inset-0 flex items-center justify-center bg-[#0F172A] text-center p-6 z-20">
          <div>
            <p className="font-display font-bold text-lg text-[#F8FAFC]">
              3D Viewport Paused
            </p>
            <p className="text-sm text-slate-300 mt-2">
              Hardware graphics context was suspended. Reload or click reset to resume.
            </p>
          </div>
        </div>
      )}

      {/* Minimal Top-Left Spec Overlay (No backdrop-filter over WebGL) */}
      <div className="absolute top-4 left-4 z-10 pointer-events-none max-w-sm">
        <div className="bg-[#0F172A]/95 border border-slate-700/80 rounded-lg px-4 py-3 shadow-lg">
          <div className="flex items-center gap-2 text-xs text-[#D4AF37] font-mono">
            <span>BANK OF ALBION</span>
            <span aria-hidden="true">·</span>
            <span>{cfg.propDims}</span>
          </div>
          <h3 className="font-display font-bold text-base text-[#F8FAFC] mt-0.5">
            {cfg.symbol} Prop Stack ({cfg.bundleTotal} Face Value)
          </h3>
          <p className="text-xs text-slate-300 mt-1">
            Drag to orbit 360° · Scroll to zoom · Genuine BoE {cfg.symbol} is {cfg.boeDims}
          </p>
        </div>
      </div>

      {/* Unified Collapsible Bottom Control Dock (<= 15% footprint, solid rgba surface) */}
      <div
        className={`absolute left-1/2 -translate-x-1/2 z-10 w-[min(940px,94vw)] transition-transform duration-200 ${
          dockCollapsed ? "bottom-3 translate-y-[calc(100%-40px)]" : "bottom-4 translate-y-0"
        }`}
      >
        <div className="flex justify-center mb-1.5">
          <button
            type="button"
            onClick={() => setDockCollapsed((prev) => !prev)}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#0F172A]/95 border border-slate-700 text-xs font-medium text-slate-200 hover:text-white hover:border-[#D4AF37] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {dockCollapsed ? (
              <>
                <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Show 3D Controls (H)</span>
              </>
            ) : (
              <>
                <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Hide Controls (H)</span>
              </>
            )}
          </button>
        </div>

        <div className="bg-[#0F172A]/95 border border-slate-700/90 rounded-xl px-4 py-3 shadow-2xl">
          <div className="flex flex-wrap items-center justify-between gap-4">
            {/* Denomination Switcher */}
            <div className="flex items-center gap-1 bg-slate-800/90 p-1 rounded-lg">
              {(["10", "20", "50"] as DenominationKey[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setDenomination(key)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    denomination === key
                      ? "bg-[#D4AF37] text-[#0F172A]"
                      : "text-slate-300 hover:text-white"
                  }`}
                >
                  {DENOM_CONFIG[key].symbol} Stack
                </button>
              ))}
            </div>

            {/* Exploded / Fanned Layers Slider */}
            <label className="flex items-center gap-2.5 text-xs text-slate-200 min-w-[190px]">
              <Layers className="w-4 h-4 text-[#D4AF37] shrink-0" aria-hidden="true" />
              <span className="whitespace-nowrap">Fan Notes</span>
              <input
                type="range"
                min={0}
                max={1}
                step={0.05}
                value={explodeFactor}
                onChange={(e) => setExplodeFactor(parseFloat(e.target.value))}
                aria-label="Fan inspection notes above stack"
                className="w-24 accent-[#D4AF37] cursor-pointer"
              />
              <span className="font-mono tabular-nums text-slate-300 w-9 text-right">
                {Math.round(explodeFactor * 100)}%
              </span>
            </label>

            {/* Camera View Presets */}
            <div className="flex items-center gap-1 bg-slate-800/90 p-1 rounded-lg">
              {(Object.keys(CAMERA_PRESETS) as CameraPreset[]).map((presetKey) => (
                <button
                  key={presetKey}
                  type="button"
                  onClick={() => {
                    setActivePreset(presetKey);
                    sceneApiRef.current?.triggerPreset(presetKey);
                  }}
                  className={`px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    activePreset === presetKey
                      ? "bg-slate-700 text-white"
                      : "text-slate-300 hover:text-white"
                  }`}
                >
                  {CAMERA_PRESETS[presetKey].label}
                </button>
              ))}
            </div>

            {/* 25% Scale Frame Toggle & Add to Cart */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setShowScaleCompare((prev) => !prev)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  showScaleCompare
                    ? "bg-[#10B981]/15 border-[#10B981] text-[#10B981]"
                    : "border-slate-700 text-slate-300 hover:text-white"
                }`}
              >
                <Ruler className="w-3.5 h-3.5" aria-hidden="true" />
                <span>25% Scale Guide</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setExplodeFactor(0.25);
                  setActivePreset("hero");
                  sceneApiRef.current?.triggerPreset("hero");
                }}
                aria-label="Reset 3D camera"
                className="p-2 rounded-lg border border-slate-700 text-slate-300 hover:text-white hover:border-slate-500 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              </button>

              {onAddDenominationToCart && (
                <button
                  type="button"
                  onClick={() => onAddDenominationToCart(denomination)}
                  className="px-3.5 py-1.5 rounded-lg bg-[#D4AF37] text-[#0F172A] text-xs font-bold hover:bg-[#E2BE4A] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Add {cfg.symbol} Stack
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
