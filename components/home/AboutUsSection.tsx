"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import * as THREE from "three";
import {
  ArrowRight,
  Headphones,
  Rocket,
  Smile,
  Trophy,
  type LucideIcon,
} from "lucide-react";

interface StatItem {
  value: string;
  countTarget?: number;
  suffix?: string;
  label: string;
  icon: LucideIcon;
}

const STATS: StatItem[] = [
  {
    value: "100+",
    countTarget: 100,
    suffix: "+",
    label: "Projects Delivered",
    icon: Rocket,
  },
  {
    value: "98%",
    countTarget: 98,
    suffix: "%",
    label: "Client Satisfaction",
    icon: Smile,
  },
  {
    value: "5+",
    countTarget: 5,
    suffix: "+",
    label: "Years Experience",
    icon: Trophy,
  },
  {
    value: "24/7",
    label: "Support",
    icon: Headphones,
  },
];

function createRoundedRectShape(width: number, height: number, radius: number) {
  const shape = new THREE.Shape();
  const x = -width / 2;
  const y = -height / 2;

  shape.moveTo(x + radius, y);
  shape.lineTo(x + width - radius, y);
  shape.quadraticCurveTo(x + width, y, x + width, y + radius);
  shape.lineTo(x + width, y + height - radius);
  shape.quadraticCurveTo(
    x + width,
    y + height,
    x + width - radius,
    y + height
  );
  shape.lineTo(x + radius, y + height);
  shape.quadraticCurveTo(x, y + height, x, y + height - radius);
  shape.lineTo(x, y + radius);
  shape.quadraticCurveTo(x, y, x + radius, y);

  return shape;
}

/**
 * Generates a transparent CanvasTexture containing only the 3D S3 icon mark from the brand logo.
 */
function createS3EmblemTexture(): {
  texture: THREE.CanvasTexture;
  dispose: () => void;
} {
  const canvas = document.createElement("canvas");
  canvas.width = 768;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;

  let cancelled = false;
  const img = new window.Image();
  img.crossOrigin = "anonymous";
  img.onload = () => {
    if (cancelled || !ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Crop cleanly to the upper S3 icon mark (excluding text)
    const sx = 100;
    const sy = 50;
    const sw = 1230;
    const sh = 695;
    const targetW = 620;
    const targetH = targetW * (sh / sw);

    ctx.save();
    ctx.shadowColor = "rgba(56, 189, 248, 0.55)";
    ctx.shadowBlur = 24;
    ctx.drawImage(
      img,
      sx,
      sy,
      sw,
      sh,
      (canvas.width - targetW) / 2,
      (canvas.height - targetH) / 2,
      targetW,
      targetH
    );
    ctx.restore();
    texture.needsUpdate = true;
  };
  img.src = "/images/logo/s3-techify-logo.png";

  return {
    texture,
    dispose: () => {
      cancelled = true;
      texture.dispose();
    },
  };
}

/**
 * Angled 3D frosted office showcase card on the left column with cursor-reactive tilt.
 */
function OfficeCard3D({
  mouseX,
  mouseY,
}: {
  mouseX: MotionValue<number>;
  mouseY: MotionValue<number>;
}) {
  const rotateY = useTransform(mouseX, [-0.5, 0.5], [10, 20]);
  const rotateX = useTransform(mouseY, [-0.5, 0.5], [5, -3]);

  return (
    <div style={{ perspective: 1100 }} className="about-left-card relative">
      {/* Ground 3D shadow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-5 left-[8%] right-[8%] h-8 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(15,48,125,0.28)_0%,transparent_72%)] blur-md"
      />

      <motion.div
        style={{
          rotateY,
          rotateX,
          rotateZ: -0.6,
          transformStyle: "preserve-3d",
        }}
        className="relative overflow-hidden rounded-[26px] border-2 border-white/95 bg-[linear-gradient(145deg,rgba(255,255,255,0.96)_0%,rgba(219,234,254,0.75)_100%)] p-1.5 shadow-[0_24px_48px_-14px_rgba(15,48,125,0.28),0_8px_18px_-4px_rgba(37,99,235,0.16),inset_0_2px_4px_rgba(255,255,255,1)]"
      >
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[20px]">
          <Image
            src="/images/about/office-banner.jpg"
            alt="S3 Techify Modern Glass Office & Collaboration Space"
            width={1376}
            height={768}
            className="h-full w-full select-none object-cover"
          />
          {/* Subtle glass surface sheen */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(120deg,rgba(255,255,255,0.24)_0%,transparent_38%,rgba(59,130,246,0.08)_100%)]"
          />
        </div>
      </motion.div>
    </div>
  );
}

/**
 * Interactive WebGL 3D S3 Pedestal + Frosted Glass Plaque + Orbiting Cubes on the right column.
 */
function AboutPedestal3D({
  mouseX,
  mouseY,
}: {
  mouseX: MotionValue<number>;
  mouseY: MotionValue<number>;
}) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 1.15, 0.1, 40);
    camera.position.set(0, 0.34, 6.0);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.display = "block";
    container.appendChild(renderer.domElement);

    // Studio & Cyan/Violet Rim Lighting
    const ambient = new THREE.AmbientLight(0xeef6ff, 1.6);
    const hemi = new THREE.HemisphereLight(0xf8fafc, 0x312e81, 1.15);
    const keyLight = new THREE.DirectionalLight(0xffffff, 2.0);
    keyLight.position.set(-3, 5, 5);

    const cyanRim = new THREE.PointLight(0x0ea5e9, 20, 14);
    cyanRim.position.set(-3.4, 1.1, 2.2);

    const violetRim = new THREE.PointLight(0x9333ea, 22, 14);
    violetRim.position.set(3.4, -0.4, 2.2);

    scene.add(ambient, hemi, keyLight, cyanRim, violetRim);

    const disposables: Array<{ dispose: () => void }> = [];
    const { texture: emblemTexture, dispose: disposeEmblem } =
      createS3EmblemTexture();

    const assembly = new THREE.Group();
    assembly.position.set(0, 0.04, 0);
    scene.add(assembly);

    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0xeef6ff,
      transparent: true,
      opacity: 0.42,
      roughness: 0.12,
      metalness: 0.1,
      clearcoat: 1,
      clearcoatRoughness: 0.08,
    });
    const orbitMat = new THREE.MeshStandardMaterial({
      color: 0x60a5fa,
      emissive: new THREE.Color(0x4f46e5),
      emissiveIntensity: 0.75,
      roughness: 0.2,
      metalness: 0.6,
    });
    const cubeMat = new THREE.MeshStandardMaterial({
      color: 0x2563eb,
      emissive: new THREE.Color(0x4338ca),
      emissiveIntensity: 0.4,
      metalness: 0.55,
      roughness: 0.22,
    });
    const emblemMat = new THREE.MeshBasicMaterial({
      map: emblemTexture,
      transparent: true,
      depthWrite: false,
    });

    disposables.push(glassMat, orbitMat, cubeMat, emblemMat);

    // 1. Frosted Glass Plaque + Floating 3D S3 Emblem
    const plaqueGroup = new THREE.Group();
    plaqueGroup.position.set(0, 0.34, 0);
    assembly.add(plaqueGroup);

    const plaqueShape = createRoundedRectShape(2.2, 1.58, 0.22);
    const plaqueGeo = new THREE.ExtrudeGeometry(plaqueShape, {
      depth: 0.14,
      bevelEnabled: true,
      bevelThickness: 0.04,
      bevelSize: 0.04,
      bevelSegments: 5,
      curveSegments: 16,
    });
    plaqueGeo.center();
    disposables.push(plaqueGeo);

    const plaqueMesh = new THREE.Mesh(plaqueGeo, glassMat);
    plaqueGroup.add(plaqueMesh);

    const emblemGeo = new THREE.PlaneGeometry(1.85, 1.24);
    disposables.push(emblemGeo);
    const emblemFront = new THREE.Mesh(emblemGeo, emblemMat);
    emblemFront.position.z = 0.125;
    const emblemBack = new THREE.Mesh(emblemGeo, emblemMat);
    emblemBack.position.z = -0.125;
    emblemBack.rotation.y = Math.PI;
    plaqueGroup.add(emblemFront, emblemBack);

    // 2. Clean Uniform Rotating Blue Orbital Ring
    const orbitGeo = new THREE.TorusGeometry(1.64, 0.022, 24, 128);
    const orbitHighlightGeo = new THREE.TorusGeometry(
      1.64,
      0.024,
      20,
      40,
      Math.PI * 0.28
    );
    const highlightMat = new THREE.MeshBasicMaterial({
      color: 0x7dd3fc,
    });
    disposables.push(orbitGeo, orbitHighlightGeo, highlightMat);

    const orbitPivot = new THREE.Group();
    orbitPivot.position.set(0, 0.34, 0);
    orbitPivot.rotation.set(1.2, 0.22, 0.14);
    assembly.add(orbitPivot);

    const orbitSpinGroup = new THREE.Group();
    orbitPivot.add(orbitSpinGroup);

    const orbitMesh = new THREE.Mesh(orbitGeo, orbitMat);
    const highlightArcA = new THREE.Mesh(orbitHighlightGeo, highlightMat);
    const highlightArcB = new THREE.Mesh(orbitHighlightGeo, highlightMat);
    highlightArcB.rotation.z = Math.PI;
    orbitSpinGroup.add(orbitMesh, highlightArcA, highlightArcB);

    // 3. Four Uniform 3D Cubes Orbiting Cleanly Around the Ring
    const cubeGeo = new THREE.BoxGeometry(0.18, 0.18, 0.18);
    disposables.push(cubeGeo);

    const cubes = [0, Math.PI / 2, Math.PI, (3 * Math.PI) / 2].map((angle) => {
      const mesh = new THREE.Mesh(cubeGeo, cubeMat);
      const orbitRadius = 1.86;
      mesh.position.set(
        Math.cos(angle) * orbitRadius,
        Math.sin(angle) * orbitRadius,
        0
      );
      orbitSpinGroup.add(mesh);
      return mesh;
    });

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

    const baseRotY = -0.32;
    const baseRotX = 0.08;
    let curRotY = baseRotY;
    let curRotX = baseRotX;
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

      const targetRotY = baseRotY + mx * 0.65;
      const targetRotX = baseRotX + my * 0.28;
      const factor = 1 - Math.exp(-6.5 * dt);

      curRotY += (targetRotY - curRotY) * factor;
      curRotX += (targetRotX - curRotX) * factor;

      assembly.rotation.y = curRotY;
      assembly.rotation.x = curRotX;

      plaqueGroup.position.y = 0.34 + Math.sin(t * 1.6) * 0.05;
      orbitSpinGroup.rotation.z = t * 0.55;

      cubes.forEach((cube) => {
        cube.rotation.x += dt * 0.7;
        cube.rotation.y += dt * 0.9;
      });

      renderer.render(scene, camera);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      disposables.forEach((d) => d.dispose());
      disposeEmblem();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [mouseX, mouseY]);

  return (
    <div className="about-right-pedestal relative mx-auto aspect-[1.12/1] w-full max-w-[440px]">
      {/* Ambient blue-purple aura behind pedestal */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-[12%] rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.22)_0%,rgba(124,58,237,0.14)_52%,transparent_76%)] blur-2xl"
      />
      <div
        ref={containerRef}
        aria-label="S3 Techify 3D Emblem Showcase"
        className="relative z-10 h-full w-full"
      />
    </div>
  );
}

const AboutUsSection = () => {
  const sectionRef = useRef<HTMLElement>(null);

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
      gsap.from(".about-left-card", {
        x: -36,
        opacity: 0,
        duration: 0.85,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: root,
          start: "top 78%",
          once: true,
        },
      });

      gsap.from(".about-center-stagger", {
        y: 26,
        opacity: 0,
        duration: 0.75,
        stagger: 0.09,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: root,
          start: "top 78%",
          once: true,
        },
      });

      gsap.from(".about-right-pedestal", {
        x: 36,
        opacity: 0,
        scale: 0.94,
        duration: 0.9,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: root,
          start: "top 78%",
          once: true,
        },
      });

      gsap.from(".about-stat-card", {
        y: 28,
        opacity: 0,
        scale: 0.96,
        duration: 0.7,
        stagger: 0.09,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: ".about-stats-grid",
          start: "top 86%",
          once: true,
        },
      });

      const counterEls = gsap.utils.toArray<HTMLElement>(".about-stat-count");
      counterEls.forEach((el) => {
        const target = Number(el.dataset.target ?? "0");
        const suffix = el.dataset.suffix ?? "";
        const obj = { val: 0 };

        gsap.to(obj, {
          val: target,
          duration: 1.5,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".about-stats-grid",
            start: "top 86%",
            once: true,
          },
          onUpdate: () => {
            el.textContent = `${Math.round(obj.val)}${suffix}`;
          },
        });
      });

      gsap.fromTo(
        ".about-cta-sheen",
        { xPercent: -160 },
        {
          xPercent: 260,
          duration: 1.35,
          repeat: -1,
          repeatDelay: 3.3,
          ease: "power2.inOut",
        }
      );
    }, root);

    return () => ctx.revert();
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const el = sectionRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    rawMouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    rawMouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    rawMouseX.set(0);
    rawMouseY.set(0);
  };

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full overflow-hidden bg-[linear-gradient(90deg,#DCEBFF_0%,#F2F7FF_22%,#F8FBFF_50%,#F2F7FF_78%,#DCEBFF_100%)] py-8 sm:py-16 "
    >
      {/* Continuous SVG Silk Wave Backdrop (Top Half: y = 0..500, seamlessly joins ServiceSection at y = 500) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 500"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <defs>
          <linearGradient id="about-tl-back" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#60A5FA" stopOpacity="0.38" />
            <stop offset="55%" stopColor="#93C5FD" stopOpacity="0.24" />
            <stop offset="100%" stopColor="#DBEAFE" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="about-tl-front" x1="0%" y1="0%" x2="100%" y2="85%">
            <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.38" />
            <stop offset="65%" stopColor="#60A5FA" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#93C5FD" stopOpacity="0.04" />
          </linearGradient>
          <linearGradient id="about-tl-fade" x1="0" y1="0" x2="0" y2="1" gradientUnits="objectBoundingBox">
            <stop offset="0%" stopColor="white" stopOpacity="0" />
            <stop offset="35%" stopColor="white" stopOpacity="0.7" />
            <stop offset="100%" stopColor="white" stopOpacity="1" />
          </linearGradient>
          <mask id="about-tl-mask">
            <rect x="0" y="0" width="520" height="260" fill="url(#about-tl-fade)" />
          </mask>
          <linearGradient id="about-seam-left" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#93C5FD" stopOpacity="0.48" />
            <stop offset="50%" stopColor="#DBEAFE" stopOpacity="0.58" />
            <stop offset="100%" stopColor="#EFF6FF" stopOpacity="0.2" />
          </linearGradient>
          <linearGradient id="about-seam-right" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#DBEAFE" stopOpacity="0.25" />
            <stop offset="48%" stopColor="#93C5FD" stopOpacity="0.48" />
            <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.62" />
          </linearGradient>
          <linearGradient id="about-seam-right-deep" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#60A5FA" stopOpacity="0.22" />
            <stop offset="60%" stopColor="#2563EB" stopOpacity="0.46" />
            <stop offset="100%" stopColor="#6366F1" stopOpacity="0.45" />
          </linearGradient>
        </defs>

        {/* Softened top-left silk corner fold (feathers cleanly at y = 0 to avoid hard seam with HeroSection) */}
        <g mask="url(#about-tl-mask)">
          <path
            d="M 0 18 C 145 14, 285 16, 430 0 C 315 72 185 135 0 225 Z"
            fill="url(#about-tl-back)"
          />
          <path
            d="M 0 24 C 110 22, 210 14, 295 0 C 205 74 112 122 0 158 Z"
            fill="url(#about-tl-front)"
          />
          <path
            d="M 0 158 C 112 122 205 74 295 0"
            fill="none"
            stroke="rgba(255,255,255,0.55)"
            strokeWidth="2"
          />
        </g>

        {/* Continuous right-side luminous wave crossing seam at y = 500 */}
        <path
          d="M 1440 160 C 1270 250 1180 370 1120 500 C 1060 630 1150 790 1320 960 L 1440 960 Z"
          fill="url(#about-seam-right)"
        />
        <path
          d="M 1440 270 C 1280 350 1140 425 1020 500 C 900 575 1050 760 1230 960 L 1440 960 Z"
          fill="url(#about-seam-right)"
        />
        <path
          d="M 1440 365 C 1320 420 1240 460 1185 500 C 1125 545 1210 735 1350 960 L 1440 960 Z"
          fill="url(#about-seam-right-deep)"
        />
        <path
          d="M 1440 270 C 1280 350 1140 425 1020 500 C 900 575 1050 760 1230 960"
          fill="none"
          stroke="rgba(255,255,255,0.7)"
          strokeWidth="2.5"
        />

        {/* Continuous left-side luminous wave crossing seam at y = 500 */}
        <path
          d="M 0 325 C 160 370 310 430 425 500 C 535 568 350 715 110 830 C 45 860 15 905 0 960 L 0 960 Z"
          fill="url(#about-seam-left)"
        />
        <path
          d="M 0 400 C 125 435 230 465 305 500 C 390 540 250 660 65 765 C 25 790 8 830 0 885 Z"
          fill="rgba(255,255,255,0.52)"
        />
        <path
          d="M 0 325 C 160 370 310 430 425 500 C 535 568 350 715 110 830"
          fill="none"
          stroke="rgba(255,255,255,0.82)"
          strokeWidth="2.5"
        />
      </svg>

      <div className="relative z-10 mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10">
        {/* Main 3-Column Row */}
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left: Angled 3D Office Showcase */}
          <div className="lg:col-span-4">
            <OfficeCard3D mouseX={smoothMouseX} mouseY={smoothMouseY} />
          </div>

          {/* Center: Content & Learn More CTA */}
          <div className="lg:col-span-4 lg:px-2">
            {/* Eyebrow 3D Pill: • About S3 Techify • */}
            <div className="about-center-stagger inline-flex items-center gap-2 rounded-full border border-white/95 bg-[linear-gradient(180deg,rgba(255,255,255,0.96)_0%,rgba(238,245,255,0.9)_100%)] px-4 py-1.5 shadow-[0_10px_22px_-6px_rgba(37,99,235,0.2),inset_0_2px_3px_rgba(255,255,255,1),inset_0_-3px_6px_rgba(156,190,248,0.26)] backdrop-blur-xl">
              <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" />
              <span className="text-[13px] font-semibold tracking-[0.01em] text-[#1E3A8A]">
                About S3 Techify
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" />
            </div>

            {/* Heading */}
            <h2 className="about-center-stagger mt-5 text-[36px] font-extrabold leading-[1.12] tracking-[-0.02em] text-[#0B153D] sm:text-[42px] xl:text-[46px]">
              Who We{" "}
              <span className="bg-[linear-gradient(95deg,#0066FF_0%,#2563EB_65%,#4F46E5_100%)] bg-clip-text text-transparent">
                Are?
              </span>
            </h2>

            {/* Description */}
            <p className="about-center-stagger mt-4 text-[15px] leading-[1.68] text-[#334155] sm:text-[15.5px]">
              We are a team of passionate developers, designers, and innovators
              dedicated to turning ideas into reality. With a focus on quality,
              performance, and customer satisfaction, we deliver solutions that
              make a difference.
            </p>

            {/* Primary 3D CTA: Learn More -> */}
            <div className="about-center-stagger mt-7">
              <Link href="/about-us" className="group inline-block">
                <motion.div
                  whileHover={{ scale: 1.03, y: -1.5 }}
                  whileTap={{ scale: 0.96, y: 1.5 }}
                  transition={{ type: "spring", stiffness: 380, damping: 24 }}
                  className="relative flex items-center gap-2 overflow-hidden rounded-full bg-[linear-gradient(105deg,#0055FF_0%,#2563EB_42%,#6D28D9_78%,#9333EA_100%)] px-7 py-3 text-[15px] font-semibold text-white shadow-[0_14px_28px_-8px_rgba(37,99,235,0.52),inset_0_2px_3px_rgba(255,255,255,0.6),inset_0_-4px_8px_rgba(22,8,78,0.45)]"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-4 top-[2px] h-[38%] rounded-full bg-gradient-to-b from-white/35 to-transparent"
                  />
                  <span
                    aria-hidden="true"
                    className="about-cta-sheen pointer-events-none absolute inset-y-0 left-0 w-1/2 -skew-x-20 bg-gradient-to-r from-transparent via-white/35 to-transparent"
                  />
                  <span className="relative z-10 whitespace-nowrap drop-shadow-[0_1px_2px_rgba(0,0,0,0.22)]">
                    Learn More
                  </span>
                  <ArrowRight className="relative z-10 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </motion.div>
              </Link>
            </div>
          </div>

          {/* Right: 3D Pedestal & Frosted Glass S3 Emblem */}
          <div className="lg:col-span-4">
            <AboutPedestal3D mouseX={smoothMouseX} mouseY={smoothMouseY} />
          </div>
        </div>

        {/* Bottom Row: 4 Horizontal 3D Metric Capsules */}
        <div className="about-stats-grid mx-auto mt-10 grid max-w-[1120px] grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4 lg:gap-5">
          {STATS.map((stat) => {
            const StatIcon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                whileHover={{ y: -4, scale: 1.015 }}
                transition={{ type: "spring", stiffness: 320, damping: 22 }}
                className="about-stat-card relative flex items-center gap-4 rounded-[22px] border border-white/95 bg-[linear-gradient(180deg,rgba(255,255,255,0.96)_0%,rgba(241,247,255,0.88)_60%,rgba(227,238,255,0.92)_100%)] px-5 py-4 backdrop-blur-2xl shadow-[0_16px_34px_-10px_rgba(15,48,125,0.18),0_4px_12px_-2px_rgba(255,255,255,0.5),inset_0_2px_4px_rgba(255,255,255,1),inset_0_-4px_8px_rgba(156,190,248,0.28)]"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-5 top-[2px] h-[1.5px] rounded-full bg-gradient-to-r from-transparent via-white to-transparent"
                />

                {/* 3D White Ceramic Circle Pod with Blue-Violet Icon */}
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-white bg-[linear-gradient(180deg,#FFFFFF_0%,#EEF4FF_70%,#DCE7FD_100%)] shadow-[0_10px_20px_-6px_rgba(37,99,235,0.28),inset_0_2px_4px_rgba(255,255,255,1),inset_0_-3px_6px_rgba(147,184,248,0.34)]">
                  <StatIcon className="h-6 w-6 stroke-[2.2] text-[#1D4ED8] drop-shadow-[0_2px_4px_rgba(37,99,235,0.28)]" />
                </div>

                {/* Stat Value & Label */}
                <div className="min-w-0">
                  <div className="text-[24px] font-extrabold leading-tight tracking-tight text-[#0B153D] sm:text-[26px]">
                    {stat.countTarget !== undefined ? (
                      <span
                        className="about-stat-count"
                        data-target={stat.countTarget}
                        data-suffix={stat.suffix ?? ""}
                      >
                        {stat.value}
                      </span>
                    ) : (
                      <span>{stat.value}</span>
                    )}
                  </div>
                  <div className="mt-0.5 text-[13px] font-medium text-[#475569] whitespace-nowrap">
                    {stat.label}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default AboutUsSection;
