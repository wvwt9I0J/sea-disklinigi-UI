"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

interface Sculpture3DCanvasProps {
  artwork?: "colosseum-tooth" | "marble-smile";
  scrollProgress?: number; // 0..1 optional scroll-driven rotation & light sweep
  interactive?: boolean;
  showCalipers?: boolean;
  className?: string;
}

const ART_CONFIG = {
  "colosseum-tooth": {
    colorMap: "/media/sculpture-colosseum-tooth.webp",
    depthMap: "/media/sculpture-colosseum-depth.png",
    normalMap: "/media/sculpture-colosseum-normal.png",
    alphaMap: "/media/sculpture-colosseum-alpha.png",
    fallback: "/media/sculpture-colosseum-cutout.png",
    aspect: 892 / 1200,
    displacementScale: 0.72,
    normalScale: 1.45,
    alt: "Anıtsal 3D oyma diş mimarisi heykeli — Sea Dental Clinic",
  },
  "marble-smile": {
    colorMap: "/media/art-marble-smile.webp",
    depthMap: "/media/art-marble-smile-depth.png",
    normalMap: "/media/art-marble-smile-normal.png",
    alphaMap: null as string | null,
    fallback: "/media/art-marble-smile.webp",
    aspect: 797 / 1200,
    displacementScale: 0.44,
    normalScale: 1.1,
    alt: "Klasik mermer heykel ve doğal gülüş kolajı — Sea Dental Clinic",
  },
};

export function Sculpture3DCanvas({
  artwork = "colosseum-tooth",
  scrollProgress,
  interactive = true,
  showCalipers = false,
  className = "",
}: Sculpture3DCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [ready, setReady] = useState(false);
  const [useFallback, setUseFallback] = useState(false);
  const scrollRef = useRef<number | undefined>(scrollProgress);

  useEffect(() => {
    scrollRef.current = scrollProgress;
  }, [scrollProgress]);

  const cfg = ART_CONFIG[artwork];

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setUseFallback(true);
      return;
    }

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      setUseFallback(true);
      return;
    }

    renderer.setClearColor(0x000000, 0);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.8));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 40);
    camera.position.set(0, 0.05, 5.4);

    // Museum Chiaroscuro Lighting
    const ambient = new THREE.AmbientLight(0xf2ede8, 0.62);
    scene.add(ambient);

    const keySpot = new THREE.DirectionalLight(0xfff5e8, 2.05);
    keySpot.position.set(2.8, 3.2, 4.4);
    scene.add(keySpot);

    const cobaltRim = new THREE.DirectionalLight(0x1f56ff, 1.15);
    cobaltRim.position.set(-4.2, 1.4, 1.2);
    scene.add(cobaltRim);

    const warmUnder = new THREE.PointLight(0xd9b99b, 0.75, 12);
    warmUnder.position.set(1.6, -2.8, 2.4);
    scene.add(warmUnder);

    // High-density 3D vertex-displaced relief plane
    const planeH = 3.1;
    const planeW = planeH * cfg.aspect;
    const geometry = new THREE.PlaneGeometry(planeW, planeH, 180, 240);

    const texLoader = new THREE.TextureLoader();
    const loadedTextures: THREE.Texture[] = [];
    let loadedCount = 0;
    const neededCount = cfg.alphaMap ? 4 : 3;
    let disposed = false;

    const onTexReady = () => {
      loadedCount += 1;
      if (loadedCount >= neededCount && !disposed) {
        setReady(true);
      }
    };

    const colorTex = texLoader.load(cfg.colorMap, onTexReady, undefined, () => setUseFallback(true));
    colorTex.colorSpace = THREE.SRGBColorSpace;
    loadedTextures.push(colorTex);

    const depthTex = texLoader.load(cfg.depthMap, onTexReady, undefined, () => setUseFallback(true));
    loadedTextures.push(depthTex);

    const normalTex = texLoader.load(cfg.normalMap, onTexReady, undefined, () => setUseFallback(true));
    loadedTextures.push(normalTex);

    let alphaTex: THREE.Texture | null = null;
    if (cfg.alphaMap) {
      alphaTex = texLoader.load(cfg.alphaMap, onTexReady, undefined, () => setUseFallback(true));
      loadedTextures.push(alphaTex);
    }

    const material = new THREE.MeshStandardMaterial({
      map: colorTex,
      displacementMap: depthTex,
      displacementScale: cfg.displacementScale,
      displacementBias: -cfg.displacementScale * 0.42,
      normalMap: normalTex,
      normalScale: new THREE.Vector2(cfg.normalScale, cfg.normalScale),
      alphaMap: alphaTex ?? undefined,
      transparent: Boolean(alphaTex),
      alphaTest: alphaTex ? 0.04 : 0.0,
      roughness: 0.64,
      metalness: 0.06,
      side: THREE.FrontSide,
    });

    const sculptureGroup = new THREE.Group();
    const mesh = new THREE.Mesh(geometry, material);
    sculptureGroup.add(mesh);

    // Optional razor-thin architectural cobalt elevation rings (only when showCalipers is true)
    let caliperGroup: THREE.Group | null = null;
    const extraGeos: THREE.BufferGeometry[] = [];
    const extraMats: THREE.Material[] = [];

    if (showCalipers) {
      caliperGroup = new THREE.Group();
      const ringGeo1 = new THREE.TorusGeometry(1.52, 0.0045, 8, 128);
      const ringMat1 = new THREE.MeshBasicMaterial({
        color: 0x2a62ff,
        transparent: true,
        opacity: 0.68,
      });
      const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
      ring1.rotation.set(Math.PI * 0.44, 0.14, 0);
      ring1.position.y = 0.32;
      caliperGroup.add(ring1);

      const ringGeo2 = new THREE.TorusGeometry(1.24, 0.0032, 8, 128);
      const ringMat2 = new THREE.MeshBasicMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.25,
      });
      const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
      ring2.rotation.set(Math.PI * 0.52, -0.18, 0);
      ring2.position.y = -0.45;
      caliperGroup.add(ring2);

      extraGeos.push(ringGeo1, ringGeo2);
      extraMats.push(ringMat1, ringMat2);
      sculptureGroup.add(caliperGroup);
    }

    scene.add(sculptureGroup);

    // Pointer + Drag 3D inspection
    let targetYaw = 0;
    let targetPitch = 0;
    let curYaw = 0;
    let curPitch = 0;
    let dragYaw = 0;
    let dragPitch = 0;
    let isDragging = false;
    let lastX = 0;
    let lastY = 0;

    const onPointerDown = (e: PointerEvent) => {
      if (!interactive) return;
      isDragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
    };
    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 2;
      if (interactive) {
        targetYaw = THREE.MathUtils.clamp(nx * 0.36, -0.42, 0.42);
        targetPitch = THREE.MathUtils.clamp(ny * 0.22, -0.26, 0.26);
      }
      if (isDragging) {
        dragYaw = THREE.MathUtils.clamp(dragYaw + (e.clientX - lastX) * 0.0045, -0.48, 0.48);
        dragPitch = THREE.MathUtils.clamp(dragPitch + (e.clientY - lastY) * 0.0035, -0.28, 0.28);
        lastX = e.clientX;
        lastY = e.clientY;
      }
    };
    const onPointerUp = () => {
      isDragging = false;
    };
    const onPointerLeave = () => {
      isDragging = false;
      targetYaw = 0;
      targetPitch = 0;
    };

    container.addEventListener("pointerdown", onPointerDown);
    container.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
    container.addEventListener("pointerleave", onPointerLeave);

    const resize = () => {
      const w = Math.max(1, container.clientWidth);
      const h = Math.max(1, container.clientHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.8));
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      // Fit sculpture cleanly inside any container aspect ratio without clipping
      const vFov = (camera.fov * Math.PI) / 180;
      const fitH = (planeH * 1.16) / (2 * Math.tan(vFov / 2));
      const fitW = (planeW * 1.24) / (2 * Math.tan(vFov / 2) * Math.max(0.45, camera.aspect));
      camera.position.z = Math.max(fitH, fitW, 4.4);
      camera.updateProjectionMatrix();
    };
    resize();

    const ro = new ResizeObserver(resize);
    ro.observe(container);

    let visible = true;
    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.02 }
    );
    io.observe(container);

    const clock = new THREE.Clock();
    let rafId = 0;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (!visible || document.hidden) return;

      const t = clock.getElapsedTime();
      const sp = scrollRef.current;

      let goalY = targetYaw + dragYaw + Math.sin(t * 0.55) * 0.14;
      let goalX = targetPitch + dragPitch + Math.cos(t * 0.42) * 0.04;

      if (typeof sp === "number") {
        // Scroll-driven sculptural turn (-24deg -> +24deg) & dramatic museum light sweep!
        const centered = sp * 2 - 1;
        goalY = centered * 0.42 + targetYaw * 0.4;
        goalX = Math.sin(sp * Math.PI) * 0.12 + targetPitch * 0.3;
        keySpot.position.x = -3.4 + sp * 6.8;
        keySpot.position.y = 2.4 + Math.sin(sp * Math.PI) * 1.8;
      } else {
        keySpot.position.x = 2.2 + Math.sin(t * 0.5) * 1.6 + curYaw * 4.5;
        keySpot.position.y = 2.8 + Math.cos(t * 0.4) * 0.8 - curPitch * 3.0;
      }

      curYaw = THREE.MathUtils.lerp(curYaw, goalY, 0.07);
      curPitch = THREE.MathUtils.lerp(curPitch, goalX, 0.07);

      sculptureGroup.rotation.y = curYaw;
      sculptureGroup.rotation.x = curPitch;
      sculptureGroup.position.y = Math.sin(t * 0.7) * 0.03;

      if (caliperGroup) {
        caliperGroup.rotation.z = t * 0.14;
      }

      renderer.render(scene, camera);
    };
    animate();

    const onContextLost = (e: Event) => {
      e.preventDefault();
      setUseFallback(true);
    };
    canvas.addEventListener("webglcontextlost", onContextLost);

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
      container.removeEventListener("pointerdown", onPointerDown);
      container.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      container.removeEventListener("pointerleave", onPointerLeave);
      canvas.removeEventListener("webglcontextlost", onContextLost);
      geometry.dispose();
      material.dispose();
      loadedTextures.forEach((tx) => tx.dispose());
      extraGeos.forEach((g) => g.dispose());
      extraMats.forEach((m) => m.dispose());
      renderer.dispose();
    };
  }, [artwork, cfg, interactive, showCalipers]);

  return (
    <div
      ref={containerRef}
      className={`relative select-none ${interactive ? "cursor-grab active:cursor-grabbing" : ""} ${className}`}
    >
      <img
        src={cfg.fallback}
        alt={cfg.alt}
        className={`pointer-events-none absolute inset-0 h-full w-full object-contain transition-opacity duration-500 ${
          ready && !useFallback ? "opacity-0" : "opacity-100"
        }`}
      />
      {!useFallback && (
        <canvas
          ref={canvasRef}
          aria-label={cfg.alt}
          className={`block h-full w-full transition-opacity duration-500 ${
            ready ? "opacity-100" : "opacity-0"
          }`}
        />
      )}
    </div>
  );
}