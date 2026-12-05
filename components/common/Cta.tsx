"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, useMotionValue, useSpring, type MotionValue } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import * as THREE from "three";
import { ArrowRight } from "lucide-react";

/**
 * Generates a soft radial Gaussian puff CanvasTexture for volumetric rocket exhaust gas.
 */
function createGasPuffTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    const grad = ctx.createRadialGradient(64, 64, 2, 64, 64, 64);
    grad.addColorStop(0, "rgba(255, 255, 255, 1)");
    grad.addColorStop(0.28, "rgba(224, 242, 254, 0.85)");
    grad.addColorStop(0.6, "rgba(147, 197, 253, 0.35)");
    grad.addColorStop(1, "rgba(59, 130, 246, 0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 128, 128);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

/**
 * Builds an aerodynamic sculpted 3D rocket mesh (Lathe body, porthole, beveled swept fins, nozzle).
 */
function buildRocketMesh() {
  const rocketGroup = new THREE.Group();
  const disposables: Array<{ dispose: () => void }> = [];

  const bodyMat = new THREE.MeshPhysicalMaterial({
    color: 0xeef6ff,
    roughness: 0.16,
    metalness: 0.12,
    clearcoat: 1,
    clearcoatRoughness: 0.08,
  });
  const finMat = new THREE.MeshPhysicalMaterial({
    color: 0x3b82f6,
    emissive: new THREE.Color(0x1d4ed8),
    emissiveIntensity: 0.28,
    roughness: 0.2,
    metalness: 0.42,
    clearcoat: 0.9,
  });
  const ringMat = new THREE.MeshStandardMaterial({
    color: 0x93c5fd,
    emissive: new THREE.Color(0x2563eb),
    emissiveIntensity: 0.35,
    metalness: 0.72,
    roughness: 0.2,
  });
  const glassDomeMat = new THREE.MeshPhysicalMaterial({
    color: 0x0ea5e9,
    emissive: new THREE.Color(0x0284c7),
    emissiveIntensity: 0.85,
    roughness: 0.06,
    metalness: 0.15,
    clearcoat: 1,
  });
  const nozzleMat = new THREE.MeshStandardMaterial({
    color: 0x1e293b,
    metalness: 0.85,
    roughness: 0.24,
  });
  const coreGlowMat = new THREE.MeshBasicMaterial({
    color: 0x7dd3fc,
    side: THREE.DoubleSide,
  });

  disposables.push(
    bodyMat,
    finMat,
    ringMat,
    glassDomeMat,
    nozzleMat,
    coreGlowMat
  );

  // 1. Sculpted Aerodynamic Fuselage via LatheGeometry
  const profilePoints: THREE.Vector2[] = [];
  const steps = 28;
  for (let i = 0; i <= steps; i++) {
    const t = i / steps; // 0 = tail (-0.82), 1 = nose tip (+1.08)
    const y = -0.82 + t * 1.9;
    // Smooth teardrop/ogive radius profile
    const r =
      t < 0.04
        ? 0.26 + (t / 0.04) * 0.04
        : Math.sin(Math.pow(1 - t, 0.72) * Math.PI * 0.84) * 0.48;
    profilePoints.push(new THREE.Vector2(Math.max(0.001, r), y));
  }
  const bodyGeo = new THREE.LatheGeometry(profilePoints, 48);
  disposables.push(bodyGeo);
  const bodyMesh = new THREE.Mesh(bodyGeo, bodyMat);
  rocketGroup.add(bodyMesh);

  // Subtle nose & tail metallic collar rings
  const noseRingGeo = new THREE.TorusGeometry(0.325, 0.02, 16, 48);
  noseRingGeo.rotateX(Math.PI / 2);
  const tailRingGeo = new THREE.TorusGeometry(0.315, 0.022, 16, 48);
  tailRingGeo.rotateX(Math.PI / 2);
  disposables.push(noseRingGeo, tailRingGeo);

  const noseRing = new THREE.Mesh(noseRingGeo, ringMat);
  noseRing.position.y = 0.56;
  const tailRing = new THREE.Mesh(tailRingGeo, ringMat);
  tailRing.position.y = -0.78;
  rocketGroup.add(noseRing, tailRing);

  // 2. 3D Porthole Window on Front Chest
  const portholeGroup = new THREE.Group();
  portholeGroup.position.set(0, 0.16, 0.43);
  portholeGroup.rotation.x = -0.18;
  rocketGroup.add(portholeGroup);

  const bezelGeo = new THREE.TorusGeometry(0.19, 0.042, 20, 48);
  const domeGeo = new THREE.SphereGeometry(0.17, 32, 24);
  domeGeo.scale(1, 1, 0.42);
  const glintGeo = new THREE.SphereGeometry(0.036, 16, 16);
  const glintMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
  disposables.push(bezelGeo, domeGeo, glintGeo, glintMat);

  const bezelMesh = new THREE.Mesh(bezelGeo, ringMat);
  const domeMesh = new THREE.Mesh(domeGeo, glassDomeMat);
  domeMesh.position.z = 0.01;
  const glintMesh = new THREE.Mesh(glintGeo, glintMat);
  glintMesh.position.set(-0.06, 0.06, 0.068);
  portholeGroup.add(bezelMesh, domeMesh, glintMesh);

  // 3. Three Swept Beveled Tail Fins (120° radial symmetry)
  const finShape = new THREE.Shape();
  finShape.moveTo(0.28, -0.18);
  finShape.quadraticCurveTo(0.68, -0.35, 0.72, -0.84);
  finShape.quadraticCurveTo(0.66, -1.04, 0.48, -0.96);
  finShape.quadraticCurveTo(0.36, -0.84, 0.25, -0.72);
  finShape.closePath();

  const finGeo = new THREE.ExtrudeGeometry(finShape, {
    depth: 0.065,
    bevelEnabled: true,
    bevelThickness: 0.028,
    bevelSize: 0.025,
    bevelSegments: 4,
    curveSegments: 16,
  });
  finGeo.translate(0, 0, -0.0325);
  disposables.push(finGeo);

  [0.2, 2.29, 4.39].forEach((angle) => {
    const finHolder = new THREE.Group();
    finHolder.rotation.y = angle;
    const fin = new THREE.Mesh(finGeo, finMat);
    finHolder.add(fin);
    rocketGroup.add(finHolder);
  });

  // 4. Metallic Thruster Nozzle Bell + Inner Plasma Core
  const nozzlePoints = [
    new THREE.Vector2(0.24, -0.78),
    new THREE.Vector2(0.18, -0.88),
    new THREE.Vector2(0.27, -1.06),
    new THREE.Vector2(0.23, -1.06),
    new THREE.Vector2(0.15, -0.88),
  ];
  const nozzleGeo = new THREE.LatheGeometry(nozzlePoints, 36);
  const coreDiskGeo = new THREE.CircleGeometry(0.19, 32);
  coreDiskGeo.rotateX(Math.PI / 2);
  disposables.push(nozzleGeo, coreDiskGeo);

  const nozzleMesh = new THREE.Mesh(nozzleGeo, nozzleMat);
  const coreDisk = new THREE.Mesh(coreDiskGeo, coreGlowMat);
  coreDisk.position.y = -0.95;
  rocketGroup.add(nozzleMesh, coreDisk);

  return {
    rocketGroup,
    dispose: () => {
      disposables.forEach((d) => d.dispose());
    },
  };
}

interface GasParticle {
  sprite: THREE.Sprite;
  age: number;
  maxAge: number;
  vel: THREE.Vector3;
  baseScale: number;
  rotSpeed: number;
}

/**
 * Interactive Three.js 3D Rocket with flickering plasma jet and streaming exhaust gas puffs.
 */
function Rocket3DCanvas({
  mouseX,
  mouseY,
  boosted,
}: {
  mouseX: MotionValue<number>;
  mouseY: MotionValue<number>;
  boosted: boolean;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const boostedRef = useRef(boosted);

  useEffect(() => {
    boostedRef.current = boosted;
  }, [boosted]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 1.25, 0.1, 40);
    camera.position.set(0, 0.05, 5.4);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.display = "block";
    container.appendChild(renderer.domElement);

    // Studio Key + Cyan/Magenta Rim Lights matching the CTA banner gradient
    const ambient = new THREE.AmbientLight(0xe0f2fe, 1.45);
    const hemi = new THREE.HemisphereLight(0xffffff, 0x312e81, 1.1);
    const keyLight = new THREE.DirectionalLight(0xffffff, 2.3);
    keyLight.position.set(-2.5, 4.5, 5.5);

    const cyanRim = new THREE.PointLight(0x38bdf8, 22, 14);
    cyanRim.position.set(-3.0, 2.4, 1.8);

    const pinkThrusterGlow = new THREE.PointLight(0xe879f9, 26, 10);
    pinkThrusterGlow.position.set(-1.2, -1.4, 1.6);

    scene.add(ambient, hemi, keyLight, cyanRim, pinkThrusterGlow);

    // Root Pivot centered for launch-angle rocket + world-aligned exhaust plume
    const launchPivot = new THREE.Group();
    launchPivot.position.set(0.18, 0.16, 0);
    scene.add(launchPivot);

    const { rocketGroup, dispose: disposeRocket } = buildRocketMesh();
    const baseRotZ = -0.74; // ~42 deg launch tilt upward-right
    const baseRotY = 0.28;
    const baseRotX = 0.14;
    rocketGroup.rotation.set(baseRotX, baseRotY, baseRotZ);
    launchPivot.add(rocketGroup);

    // Inner & Outer Flickering Exhaust Flame Cones attached to rocket tail
    const innerFlameGeo = new THREE.ConeGeometry(0.17, 0.95, 24, 1, true);
    innerFlameGeo.rotateX(Math.PI);
    innerFlameGeo.translate(0, -1.42, 0);
    const innerFlameMat = new THREE.MeshBasicMaterial({
      color: 0xe0f2fe,
      transparent: true,
      opacity: 0.92,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
    });

    const outerFlameGeo = new THREE.ConeGeometry(0.28, 1.25, 24, 1, true);
    outerFlameGeo.rotateX(Math.PI);
    outerFlameGeo.translate(0, -1.52, 0);
    const outerFlameMat = new THREE.MeshBasicMaterial({
      color: 0xd946ef,
      transparent: true,
      opacity: 0.56,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
    });

    const innerFlame = new THREE.Mesh(innerFlameGeo, innerFlameMat);
    const outerFlame = new THREE.Mesh(outerFlameGeo, outerFlameMat);
    rocketGroup.add(outerFlame, innerFlame);

    // Volumetric Gas & Smoke Particle System streaming out of the thruster
    const puffTex = createGasPuffTexture();
    const gasCount = 54;
    const particles: GasParticle[] = [];
    const gasMaterials: THREE.SpriteMaterial[] = [];

    const spawnParticle = (p: GasParticle, randomAge = false) => {
      // Nozzle exit in rocket local space -> convert to launchPivot space
      const nozzleLocal = new THREE.Vector3(
        (Math.random() - 0.5) * 0.14,
        -1.08,
        (Math.random() - 0.5) * 0.14
      );
      nozzleLocal.applyEuler(rocketGroup.rotation);
      p.sprite.position.copy(nozzleLocal);

      // Exhaust direction along rocket's -Y axis in launchPivot space + turbulent spread
      const dir = new THREE.Vector3(0, -1, 0).applyEuler(rocketGroup.rotation);
      const speed = 2.4 + Math.random() * 1.4;
      p.vel.copy(dir).multiplyScalar(speed);
      p.vel.x += (Math.random() - 0.5) * 0.65;
      p.vel.y += (Math.random() - 0.5) * 0.65;
      p.vel.z += (Math.random() - 0.5) * 0.55;

      p.maxAge = 0.55 + Math.random() * 0.55;
      p.age = randomAge ? Math.random() * p.maxAge : 0;
      p.baseScale = 0.24 + Math.random() * 0.16;
      p.rotSpeed = (Math.random() - 0.5) * 2.5;

      if (randomAge && p.age > 0) {
        p.sprite.position.addScaledVector(p.vel, p.age * 0.85);
      }
    };

    for (let i = 0; i < gasCount; i++) {
      const mat = new THREE.SpriteMaterial({
        map: puffTex,
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        opacity: 0.7,
      });
      gasMaterials.push(mat);
      const sprite = new THREE.Sprite(mat);
      launchPivot.add(sprite);

      const particle: GasParticle = {
        sprite,
        age: 0,
        maxAge: 0.8,
        vel: new THREE.Vector3(),
        baseScale: 0.3,
        rotSpeed: 1,
      };
      spawnParticle(particle, true);
      particles.push(particle);
    }

    const colorHot = new THREE.Color(0xe0f2fe);
    const colorPlasma = new THREE.Color(0x38bdf8);
    const colorViolet = new THREE.Color(0xe879f9);
    const colorCoolGas = new THREE.Color(0x60a5fa);

    const updateSize = () => {
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (w === 0 || h === 0) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };

    updateSize();
    const resizeObserver = new ResizeObserver(updateSize);
    resizeObserver.observe(container);

    let curRotY = baseRotY;
    let curRotX = baseRotX;
    let curRotZ = baseRotZ;
    let rafId = 0;
    let lastTime = performance.now();

    const animate = (now: number) => {
      rafId = requestAnimationFrame(animate);
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (container.clientWidth === 0 || container.clientHeight === 0) return;

      const t = now * 0.001;
      const mx = mouseX.get();
      const my = mouseY.get();
      const isBoost = boostedRef.current;

      // Cursor-reactive 3D banking + gentle engine vibration
      const vibX = Math.sin(t * 28) * 0.012;
      const vibY = Math.cos(t * 24) * 0.014;
      const targetRotY = baseRotY + mx * 0.55;
      const targetRotX = baseRotX + my * 0.42;
      const targetRotZ = baseRotZ - mx * 0.14;

      const factor = 1 - Math.exp(-7 * dt);
      curRotY += (targetRotY - curRotY) * factor;
      curRotX += (targetRotX - curRotX) * factor;
      curRotZ += (targetRotZ - curRotZ) * factor;

      rocketGroup.rotation.set(curRotX, curRotY, curRotZ);
      rocketGroup.position.set(
        vibX,
        Math.sin(t * 2.4) * 0.06 + vibY,
        0
      );

      // Flickering supersonic plasma cones
      const boostScale = isBoost ? 1.24 : 1.0;
      const flicker =
        0.92 + Math.sin(t * 36) * 0.08 + Math.cos(t * 21) * 0.06;
      innerFlame.scale.set(
        flicker * 0.96,
        flicker * boostScale,
        flicker * 0.96
      );
      outerFlame.scale.set(
        flicker * 1.04,
        flicker * (boostScale + 0.06),
        flicker * 1.04
      );
      pinkThrusterGlow.intensity = (isBoost ? 34 : 24) * flicker;

      // Update streaming rocket gas puffs
      const simSpeed = isBoost ? 1.35 : 1.0;
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.age += dt * simSpeed;
        if (p.age >= p.maxAge) {
          spawnParticle(p, false);
        }

        const life = p.age / p.maxAge; // 0 -> 1
        // Exponential drag slows gas as it billows outward
        const drag = Math.max(0.25, 1 - life * 0.65);
        p.sprite.position.addScaledVector(p.vel, dt * drag * simSpeed);
        // Subtle swirling dispersion
        p.sprite.position.x += Math.sin(t * 8 + i) * 0.14 * dt;
        p.sprite.position.y += Math.cos(t * 7 + i) * 0.14 * dt;

        // Billowing expansion
        const scale = p.baseScale * (0.65 + life * 2.45) * (isBoost ? 1.15 : 1);
        p.sprite.scale.set(scale, scale, 1);

        // Color & opacity lifecycle: hot white-cyan -> plasma blue/magenta -> soft cooling gas
        const mat = p.sprite.material;
        if (life < 0.2) {
          mat.color.copy(colorHot).lerp(colorPlasma, life / 0.2);
          mat.opacity = 0.85;
        } else if (life < 0.55) {
          mat.color.copy(colorPlasma).lerp(colorViolet, (life - 0.2) / 0.35);
          mat.opacity = 0.65 * (1 - (life - 0.2) * 0.5);
        } else {
          mat.color.copy(colorViolet).lerp(colorCoolGas, (life - 0.55) / 0.45);
          mat.opacity = Math.max(0, 0.48 * (1 - (life - 0.55) / 0.45));
        }
        mat.rotation += p.rotSpeed * dt;
      }

      renderer.render(scene, camera);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      disposeRocket();
      innerFlameGeo.dispose();
      innerFlameMat.dispose();
      outerFlameGeo.dispose();
      outerFlameMat.dispose();
      gasMaterials.forEach((m) => m.dispose());
      puffTex.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [mouseX, mouseY]);

  return (
    <div
      ref={containerRef}
      aria-label="Interactive 3D Rocket Launching"
      className="h-full w-full"
    />
  );
}

const Cta = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [hovered, setHovered] = useState(false);

  const rawMouseX = useMotionValue(0);
  const rawMouseY = useMotionValue(0);
  const smoothMouseX = useSpring(rawMouseX, {
    stiffness: 120,
    damping: 22,
    mass: 0.65,
  });
  const smoothMouseY = useSpring(rawMouseY, {
    stiffness: 120,
    damping: 22,
    mass: 0.65,
  });

  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.from(".cta-banner-shell", {
        y: 30,
        opacity: 0,
        scale: 0.97,
        duration: 0.85,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: root,
          start: "top 86%",
          once: true,
        },
      });

      gsap.fromTo(
        ".cta-banner-sheen",
        { xPercent: -150 },
        {
          xPercent: 280,
          duration: 1.6,
          repeat: -1,
          repeatDelay: 4.0,
          ease: "power2.inOut",
        }
      );
    }, root);

    return () => ctx.revert();
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    rawMouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    rawMouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    setHovered(false);
    rawMouseX.set(0);
    rawMouseY.set(0);
  };

  return (
    <section
      ref={sectionRef}
      className="relative w-full overflow-hidden bg-[linear-gradient(90deg,#DCEBFF_0%,#F2F7FF_22%,#F8FBFF_50%,#F2F7FF_78%,#DCEBFF_100%)] px-4 py-12 sm:px-6 sm:py-14 lg:px-10 lg:py-16"
    >
      <div className="mx-auto max-w-[1280px]">
        {/* Wide 3D Gradient Pill Banner */}
        <div
          onMouseEnter={() => setHovered(true)}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className="cta-banner-shell relative overflow-hidden rounded-[30px] bg-[linear-gradient(100deg,#031E78_0%,#0048E8_24%,#1D4ED8_52%,#5B21B6_78%,#A825E3_95%,#C03AF2_100%)] shadow-[0_24px_50px_-14px_rgba(37,99,235,0.52),0_10px_24px_-6px_rgba(147,51,234,0.28),inset_0_1.5px_3px_rgba(255,255,255,0.48),inset_0_-6px_16px_rgba(12,18,75,0.45)] sm:rounded-[34px]"
        >
          {/* Decorative flowing translucent silk waves inside the banner */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1280 180"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 h-full w-full"
          >
            <defs>
              <linearGradient
                id="cta-wave-right"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#93C5FD" stopOpacity="0.06" />
                <stop offset="55%" stopColor="#C084FC" stopOpacity="0.24" />
                <stop offset="100%" stopColor="#F0ABFC" stopOpacity="0.34" />
              </linearGradient>
              <radialGradient id="cta-rocket-pocket" cx="12%" cy="55%" r="28%">
                <stop offset="0%" stopColor="#021048" stopOpacity="0.72" />
                <stop offset="65%" stopColor="#05268C" stopOpacity="0.28" />
                <stop offset="100%" stopColor="#0048E8" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Dark cosmic thrust pocket behind the 3D rocket on the left */}
            <rect x="0" y="0" width="1280" height="180" fill="url(#cta-rocket-pocket)" />

            {/* Flowing translucent diagonal waves matching reference banner */}
            <path
              d="M 650 180 C 830 140, 995 75, 1140 0 L 1280 0 L 1280 180 Z"
              fill="url(#cta-wave-right)"
            />
            <path
              d="M 880 180 C 1025 145, 1150 95, 1280 35 L 1280 180 Z"
              fill="rgba(255,255,255,0.12)"
            />
            <path
              d="M 0 0 L 215 0 C 175 65, 155 125, 175 180 L 0 180 Z"
              fill="rgba(2, 16, 72, 0.25)"
            />
          </svg>

          {/* Subtle ambient light sweep across banner */}
          <span
            aria-hidden="true"
            className="cta-banner-sheen pointer-events-none absolute inset-y-0 left-0 w-1/3 -skew-x-20 bg-gradient-to-r from-transparent via-white/12 to-transparent"
          />

          {/* Top glass edge reflection */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-8 top-[1px] h-[1.5px] rounded-full bg-gradient-to-r from-transparent via-white/55 to-transparent"
          />

          {/* Banner Content Row */}
          <div className="relative z-10 flex flex-col items-center justify-between gap-4 px-5 py-6 text-center md:flex-row md:gap-6 md:py-0 md:pl-2 md:pr-8 md:text-left lg:pr-10">
            {/* Left: Interactive 3D Rocket & Exhaust Gas Canvas */}
            <div className="relative h-[145px] w-[200px] shrink-0 sm:h-[155px] sm:w-[225px] md:-my-2 lg:h-[168px] lg:w-[245px]">
              <Rocket3DCanvas
                mouseX={smoothMouseX}
                mouseY={smoothMouseY}
                boosted={hovered}
              />
            </div>

            {/* Center: Headline & Subtext */}
            <div className="flex-1 md:py-7">
              <h2 className="text-[24px] font-bold leading-tight tracking-[-0.02em] text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.2)] sm:text-[28px] lg:text-[34px]">
                Ready to Start Your Next Project?
              </h2>
              <p className="mt-1.5 text-[14.5px] font-normal text-blue-100/95 sm:text-[16px]">
                Let&apos;s build something amazing together.
              </p>
            </div>

            {/* Right: 3D White Pill CTA Button */}
            <div className="shrink-0 pb-1 md:pb-0">
              <Link href="/contact-us" className="group inline-block">
                <motion.div
                  whileHover={{ scale: 1.04, y: -2 }}
                  whileTap={{ scale: 0.96, y: 1.5 }}
                  transition={{ type: "spring", stiffness: 380, damping: 22 }}
                  className="relative flex items-center gap-2 rounded-full border border-white bg-[linear-gradient(180deg,#FFFFFF_0%,#F1F6FF_68%,#E2ECFE_100%)] px-7 py-3.5 text-[15px] font-bold text-[#0B153D] shadow-[0_14px_28px_-6px_rgba(12,18,75,0.44),inset_0_2px_3px_rgba(255,255,255,1),inset_0_-3px_6px_rgba(147,184,248,0.35)]"
                >
                  <span className="whitespace-nowrap">Get in Touch</span>
                  <ArrowRight className="h-4 w-4 stroke-[2.5] text-[#1D4ED8] transition-transform duration-300 group-hover:translate-x-1" />
                </motion.div>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Cta;
