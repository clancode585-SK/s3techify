"use client";

import React, { useEffect, useId, useRef } from "react";
import Link from "next/link";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";

type ServiceIconKind = "web" | "mobile" | "cloud" | "consulting";

interface ServiceItem {
  title: string;
  description: string;
  href: string;
  iconKind: ServiceIconKind;
}

const SERVICES: ServiceItem[] = [
  {
    title: "Web Development",
    description: "Modern, scalable and high-performance web applications.",
    href: "/services#web-development",
    iconKind: "web",
  },
  {
    title: "Mobile App Development",
    description: "Powerful mobile apps for IOS & Android.",
    href: "/services#mobile-development",
    iconKind: "mobile",
  },
  {
    title: "Cloud Solutions",
    description: "Secure and scalable cloud infrastructure.",
    href: "/services#cloud-solutions",
    iconKind: "cloud",
  },
  {
    title: "IT Consulting",
    description: "Strategic technology consulting for your business.",
    href: "/services#it-consulting",
    iconKind: "consulting",
  },
];

/**
 * Volumetric 3D extruded </> code brackets icon.
 */
function WebIcon3D() {
  const uid = useId();
  return (
    <svg
      viewBox="0 0 120 96"
      className="h-[82px] w-[104px] overflow-visible drop-shadow-[0_12px_18px_rgba(37,99,235,0.28)]"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`${uid}-left`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#38BDF8" />
          <stop offset="55%" stopColor="#0055FF" />
          <stop offset="100%" stopColor="#1E40AF" />
        </linearGradient>
        <linearGradient id={`${uid}-mid`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#60A5FA" />
          <stop offset="50%" stopColor="#2563EB" />
          <stop offset="100%" stopColor="#4F46E5" />
        </linearGradient>
        <linearGradient id={`${uid}-right`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#38BDF8" />
          <stop offset="45%" stopColor="#4F46E5" />
          <stop offset="100%" stopColor="#9333EA" />
        </linearGradient>
      </defs>

      {/* Extruded 3D thickness back-layer */}
      <g transform="translate(4, 5)" opacity="0.9">
        <path
          d="M36 22 L12 46 L36 70"
          fill="none"
          stroke="#1E298B"
          strokeWidth="13"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M68 14 L50 78"
          fill="none"
          stroke="#2E1065"
          strokeWidth="12"
          strokeLinecap="round"
        />
        <path
          d="M84 22 L108 46 L84 70"
          fill="none"
          stroke="#4C1D95"
          strokeWidth="13"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>

      {/* Front glossy sculpted 3D faces */}
      <path
        d="M36 22 L12 46 L36 70"
        fill="none"
        stroke={`url(#${uid}-left)`}
        strokeWidth="13"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M68 14 L50 78"
        fill="none"
        stroke={`url(#${uid}-mid)`}
        strokeWidth="12"
        strokeLinecap="round"
      />
      <path
        d="M84 22 L108 46 L84 70"
        fill="none"
        stroke={`url(#${uid}-right)`}
        strokeWidth="13"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Specular rim highlights */}
      <path
        d="M34 21 L13 43"
        fill="none"
        stroke="rgba(255,255,255,0.6)"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M67 15 L58 46"
        fill="none"
        stroke="rgba(255,255,255,0.55)"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M85 21 L106 43"
        fill="none"
        stroke="rgba(255,255,255,0.55)"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Volumetric 3D tilted smartphone icon with glossy blue-violet screen.
 */
function MobileIcon3D() {
  const uid = useId();
  return (
    <svg
      viewBox="0 0 110 100"
      className="h-[86px] w-[96px] overflow-visible drop-shadow-[0_14px_20px_rgba(67,56,202,0.3)]"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`${uid}-frame`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#93C5FD" />
          <stop offset="50%" stopColor="#4F46E5" />
          <stop offset="100%" stopColor="#312E81" />
        </linearGradient>
        <linearGradient id={`${uid}-screen`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#38BDF8" />
          <stop offset="45%" stopColor="#2563EB" />
          <stop offset="100%" stopColor="#9333EA" />
        </linearGradient>
      </defs>

      <g transform="translate(55, 50) rotate(17) translate(-28, -44)">
        {/* 3D extruded phone side chassis */}
        <rect
          x="4"
          y="3"
          width="54"
          height="88"
          rx="12"
          fill="#1E1B4B"
          opacity="0.88"
        />
        {/* Metallic outer frame */}
        <rect
          x="0"
          y="0"
          width="54"
          height="88"
          rx="12"
          fill={`url(#${uid}-frame)`}
          stroke="rgba(255,255,255,0.8)"
          strokeWidth="1.5"
        />
        {/* Glossy gradient screen */}
        <rect
          x="4.5"
          y="5"
          width="45"
          height="78"
          rx="8.5"
          fill={`url(#${uid}-screen)`}
        />
        {/* Diagonal glass sheen */}
        <path
          d="M5 18 Q25 32 49.5 14 L49.5 48 Q26 58 5 42 Z"
          fill="rgba(255,255,255,0.18)"
        />
        {/* Speaker pill & bottom home bar */}
        <rect
          x="21"
          y="8.5"
          width="12"
          height="2.5"
          rx="1.25"
          fill="rgba(255,255,255,0.65)"
        />
        <circle cx="27" cy="79.5" r="2.3" fill="rgba(255,255,255,0.85)" />
      </g>
    </svg>
  );
}

/**
 * Volumetric 3D multi-lobe cloud infrastructure icon.
 */
function CloudIcon3D() {
  const uid = useId();
  return (
    <svg
      viewBox="0 0 128 96"
      className="h-[82px] w-[112px] overflow-visible drop-shadow-[0_14px_20px_rgba(37,99,235,0.28)]"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`${uid}-back`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1D4ED8" />
          <stop offset="100%" stopColor="#5B21B6" />
        </linearGradient>
        <linearGradient id={`${uid}-front`} x1="15%" y1="0%" x2="90%" y2="100%">
          <stop offset="0%" stopColor="#38BDF8" />
          <stop offset="48%" stopColor="#0055FF" />
          <stop offset="100%" stopColor="#4F46E5" />
        </linearGradient>
        <radialGradient id={`${uid}-lobe`} cx="35%" cy="25%" r="70%">
          <stop offset="0%" stopColor="#7DD3FC" stopOpacity="0.85" />
          <stop offset="55%" stopColor="#0284C7" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Rear extruded 3D cloud volume */}
      <path
        transform="translate(8, 3)"
        d="M34 74 H92 C106 74 116 64 116 51 C116 39 107 30 96 28 C92 15 80 8 66 10 C55 11 46 18 42 28 C27 29 16 40 16 53 C16 65 24 74 34 74 Z"
        fill={`url(#${uid}-back)`}
      />

      {/* Front sculpted 3D cloud body */}
      <path
        d="M32 76 H88 C101 76 111 66 111 53 C111 41 102 32 91 30 C87 17 75 10 61 12 C50 13 41 20 37 30 C22 31 12 42 12 55 C12 67 21 76 32 76 Z"
        fill={`url(#${uid}-front)`}
      />

      {/* Sculpted top-left lobe highlight */}
      <circle cx="62" cy="36" r="22" fill={`url(#${uid}-lobe)`} />
      <circle cx="34" cy="52" r="16" fill={`url(#${uid}-lobe)`} />

      {/* Crisp specular rim arc */}
      <path
        d="M44 24 C50 16 64 13 76 18"
        fill="none"
        stroke="rgba(255,255,255,0.62)"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Volumetric 3D rising bar chart & arrow icon for IT Consulting.
 */
function ConsultingIcon3D() {
  const uid = useId();
  return (
    <svg
      viewBox="0 0 124 96"
      className="h-[82px] w-[108px] overflow-visible drop-shadow-[0_14px_20px_rgba(67,56,202,0.28)]"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`${uid}-bar1`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#38BDF8" />
          <stop offset="100%" stopColor="#0055FF" />
        </linearGradient>
        <linearGradient id={`${uid}-bar2`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#3B82F6" />
          <stop offset="100%" stopColor="#4F46E5" />
        </linearGradient>
        <linearGradient id={`${uid}-bar3`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#6366F1" />
          <stop offset="100%" stopColor="#9333EA" />
        </linearGradient>
        <linearGradient id={`${uid}-arrow`} x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#0284C7" />
          <stop offset="55%" stopColor="#2563EB" />
          <stop offset="100%" stopColor="#7C3AED" />
        </linearGradient>
      </defs>

      {/* Bar 1 (Short 3D Prism) */}
      <g>
        <polygon points="34,54 41,50 41,80 34,84" fill="#1E3A8A" />
        <polygon points="18,54 25,50 41,50 34,54" fill="#7DD3FC" />
        <rect
          x="18"
          y="54"
          width="16"
          height="30"
          rx="2"
          fill={`url(#${uid}-bar1)`}
        />
      </g>

      {/* Bar 2 (Medium 3D Prism) */}
      <g>
        <polygon points="64,42 71,38 71,80 64,84" fill="#312E81" />
        <polygon points="48,42 55,38 71,38 64,42" fill="#93C5FD" />
        <rect
          x="48"
          y="42"
          width="16"
          height="42"
          rx="2"
          fill={`url(#${uid}-bar2)`}
        />
      </g>

      {/* Bar 3 (Tall 3D Prism) */}
      <g>
        <polygon points="94,28 101,24 101,80 94,84" fill="#4C1D95" />
        <polygon points="78,28 85,24 101,24 94,28" fill="#C4B5FD" />
        <rect
          x="78"
          y="28"
          width="16"
          height="56"
          rx="2"
          fill={`url(#${uid}-bar3)`}
        />
      </g>

      {/* 3D Upward Trend Arrow */}
      <g transform="translate(2, 3)" opacity="0.45">
        <path
          d="M22 42 L48 26 L63 33 L95 11"
          fill="none"
          stroke="#1E1B4B"
          strokeWidth="6.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      <path
        d="M22 42 L48 26 L63 33 L95 11"
        fill="none"
        stroke={`url(#${uid}-arrow)`}
        strokeWidth="6.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <polygon points="84,8 101,7 96,23" fill="#6D28D9" />
    </svg>
  );
}

function ServiceIcon3D({ kind }: { kind: ServiceIconKind }) {
  switch (kind) {
    case "web":
      return <WebIcon3D />;
    case "mobile":
      return <MobileIcon3D />;
    case "cloud":
      return <CloudIcon3D />;
    case "consulting":
      return <ConsultingIcon3D />;
  }
}

/**
 * Interactive 3D frosted clay/acrylic card with elevated floating 3D icon layer.
 */
function ServiceCard3D({ service }: { service: ServiceItem }) {
  const cardRef = useRef<HTMLDivElement>(null);

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const glowX = useMotionValue(50);
  const glowY = useMotionValue(25);
  const glowOpacity = useMotionValue(0);

  const springCfg = { stiffness: 260, damping: 22, mass: 0.65 };
  const rotateX = useSpring(rawRotateX, springCfg);
  const rotateY = useSpring(rawRotateY, springCfg);
  const smoothGlowOpacity = useSpring(glowOpacity, {
    stiffness: 210,
    damping: 26,
  });

  const shadowX = useTransform(rotateY, [-7, 7], [8, -8]);
  const spotlight = useMotionTemplate`radial-gradient(230px circle at ${glowX}% ${glowY}%, rgba(255,255,255,0.88), rgba(219,234,254,0.3) 45%, transparent 72%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    rawRotateY.set((px - 0.5) * 14);
    rawRotateX.set((0.5 - py) * 14);
    glowX.set(px * 100);
    glowY.set(py * 100);
    glowOpacity.set(1);
  };

  const handleMouseLeave = () => {
    rawRotateX.set(0);
    rawRotateY.set(0);
    glowOpacity.set(0);
  };

  return (
    <div style={{ perspective: 1100 }} className="service-card-enter h-full">
      <Link href={service.href} className="group block h-full">
        <motion.div
          ref={cardRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          whileHover={{ y: -6 }}
          transition={{ type: "spring", stiffness: 320, damping: 24 }}
          style={{
            rotateX,
            rotateY,
            transformStyle: "preserve-3d",
          }}
          className="relative flex h-full flex-col items-center rounded-[28px] border-2 border-white/95 bg-[linear-gradient(180deg,rgba(255,255,255,0.97)_0%,rgba(241,247,255,0.90)_62%,rgba(229,239,255,0.94)_100%)] px-6 pb-7 pt-6 text-center backdrop-blur-2xl shadow-[0_20px_42px_-12px_rgba(15,48,125,0.20),0_6px_16px_-4px_rgba(37,99,235,0.10),inset_0_2px_4px_rgba(255,255,255,1),inset_0_-6px_12px_rgba(156,190,248,0.34)] transition-shadow duration-300 group-hover:shadow-[0_26px_52px_-12px_rgba(37,99,235,0.28),0_8px_20px_-4px_rgba(99,102,241,0.16),inset_0_2px_4px_rgba(255,255,255,1),inset_0_-6px_12px_rgba(147,184,248,0.42)]"
        >
          {/* Top specular rim highlight */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-7 top-[2px] h-[1.5px] rounded-full bg-gradient-to-r from-transparent via-white to-transparent"
          />

          {/* Cursor-reactive glass sheen */}
          <motion.span
            aria-hidden="true"
            style={{ background: spotlight, opacity: smoothGlowOpacity }}
            className="pointer-events-none absolute inset-0 rounded-[26px]"
          />

          {/* Ground shadow beneath floating 3D icon */}
          <motion.div
            aria-hidden="true"
            style={{ x: shadowX, transform: "translateZ(6px)" }}
            className="pointer-events-none relative mt-1 flex h-24 w-full items-center justify-center"
          >
            <div className="absolute bottom-1 h-4 w-24 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(37,99,235,0.22)_0%,transparent_72%)] blur-[5px]" />
          </motion.div>

          {/* Elevated 3D Icon floating in Z-depth above the card */}
          <div
            style={{ transform: "translateZ(36px)" }}
            className="service-icon-float pointer-events-none absolute top-6 flex h-24 w-full items-center justify-center transition-transform duration-300 group-hover:scale-105"
          >
            <ServiceIcon3D kind={service.iconKind} />
          </div>

          {/* Title */}
          <h3
            style={{ transform: "translateZ(16px)" }}
            className="relative z-10 mt-3 text-[18px] font-bold tracking-[-0.01em] text-[#0B153D] transition-colors duration-200 group-hover:text-[#1D4ED8]"
          >
            {service.title}
          </h3>

          {/* Description */}
          <p
            style={{ transform: "translateZ(12px)" }}
            className="relative z-10 mt-2.5 flex-1 text-[13.5px] leading-[1.55] text-[#475569]"
          >
            {service.description}
          </p>

          {/* Learn More Link */}
          <span
            style={{ transform: "translateZ(18px)" }}
            className="relative z-10 mt-5 inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#1D4ED8] transition-colors duration-200 group-hover:text-[#2563EB]"
          >
            <span>Learn More</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </span>
        </motion.div>
      </Link>
    </div>
  );
}

const ServiceSection = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.from(".service-header-stagger", {
        y: 24,
        opacity: 0,
        duration: 0.75,
        stagger: 0.09,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: root,
          start: "top 80%",
          once: true,
        },
      });

      gsap.from(".service-card-enter", {
        y: 34,
        opacity: 0,
        scale: 0.95,
        duration: 0.75,
        stagger: 0.1,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: ".service-cards-grid",
          start: "top 82%",
          once: true,
        },
      });

      gsap.to(".service-icon-float", {
        y: -5,
        duration: 2.8,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        stagger: { each: 0.35, from: "start" },
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full overflow-hidden bg-[linear-gradient(90deg,#DCEBFF_0%,#F2F7FF_22%,#F8FBFF_50%,#F2F7FF_78%,#DCEBFF_100%)] pb-14 pt-6 sm:pb-16 sm:pt-8 lg:pb-20 lg:pt-10"
    >
      {/* Continuous SVG Silk Wave Backdrop (Top joins AboutUsSection at y = 500, bottom feathers smoothly into ProductSection) */}
      <svg
        aria-hidden="true"
        viewBox="0 500 1440 460"
        preserveAspectRatio="none"
        style={{
          maskImage:
            "linear-gradient(to bottom, #000 0%, #000 68%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, #000 0%, #000 68%, transparent 100%)",
        }}
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <defs>
          <linearGradient id="service-seam-left" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#93C5FD" stopOpacity="0.48" />
            <stop offset="50%" stopColor="#DBEAFE" stopOpacity="0.58" />
            <stop offset="100%" stopColor="#EFF6FF" stopOpacity="0.2" />
          </linearGradient>
          <linearGradient id="service-seam-left-deep" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#60A5FA" stopOpacity="0.34" />
            <stop offset="65%" stopColor="#93C5FD" stopOpacity="0.24" />
            <stop offset="100%" stopColor="#EFF6FF" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="service-seam-right" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#DBEAFE" stopOpacity="0.25" />
            <stop offset="48%" stopColor="#93C5FD" stopOpacity="0.48" />
            <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.62" />
          </linearGradient>
          <linearGradient id="service-seam-right-deep" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#60A5FA" stopOpacity="0.22" />
            <stop offset="60%" stopColor="#2563EB" stopOpacity="0.46" />
            <stop offset="100%" stopColor="#6366F1" stopOpacity="0.45" />
          </linearGradient>
        </defs>

        {/* Continuous right-side luminous waves continuing smoothly from y = 500 */}
        <path
          d="M 1440 160 C 1270 250 1180 370 1120 500 C 1060 630 1150 790 1320 960 L 1440 960 Z"
          fill="url(#service-seam-right)"
        />
        <path
          d="M 1440 270 C 1280 350 1140 425 1020 500 C 900 575 1050 760 1230 960 L 1440 960 Z"
          fill="url(#service-seam-right)"
        />
        <path
          d="M 1440 365 C 1320 420 1240 460 1185 500 C 1125 545 1210 735 1350 960 L 1440 960 Z"
          fill="url(#service-seam-right-deep)"
        />
        <path
          d="M 1440 270 C 1280 350 1140 425 1020 500 C 900 575 1050 760 1230 960"
          fill="none"
          stroke="rgba(255,255,255,0.7)"
          strokeWidth="2.5"
        />

        {/* Continuous left-side luminous waves continuing smoothly from y = 500 */}
        <path
          d="M 0 325 C 160 370 310 430 425 500 C 535 568 350 715 110 830 C 45 860 15 905 0 960 L 0 960 Z"
          fill="url(#service-seam-left)"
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

        {/* Bottom-left soft silk wave fold */}
        <path
          d="M 0 740 C 155 775 275 855 340 960 L 0 960 Z"
          fill="url(#service-seam-left-deep)"
        />
      </svg>

      <div className="relative z-10 mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10">
        {/* Centered Header */}
        <div className="mx-auto max-w-2xl text-center">
          {/* Eyebrow 3D Pill: • Our Services • */}
          <div className="service-header-stagger inline-flex items-center gap-2 rounded-full border border-white/95 bg-[linear-gradient(180deg,rgba(255,255,255,0.96)_0%,rgba(238,245,255,0.9)_100%)] px-4 py-1.5 shadow-[0_10px_22px_-6px_rgba(37,99,235,0.2),inset_0_2px_3px_rgba(255,255,255,1),inset_0_-3px_6px_rgba(156,190,248,0.26)] backdrop-blur-xl">
            <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" />
            <span className="text-[13px] font-semibold tracking-[0.01em] text-[#1E3A8A]">
              Our Services
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" />
          </div>

          <h2 className="service-header-stagger mt-5 text-[36px] font-extrabold leading-[1.12] tracking-[-0.02em] text-[#0B153D] sm:text-[42px] lg:text-[46px]">
            What{" "}
            <span className="bg-[linear-gradient(95deg,#0066FF_0%,#2563EB_65%,#4F46E5_100%)] bg-clip-text text-transparent">
              We Offer
            </span>
          </h2>

          <p className="service-header-stagger mt-3 text-[15.5px] font-medium text-[#1E293B] sm:text-[16.5px]">
            End-to-end digital solutions to help you stay ahead.
          </p>
        </div>

        {/* 4-Card 3D Services Grid */}
        <div className="service-cards-grid mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4 lg:gap-6">
          {SERVICES.map((service) => (
            <ServiceCard3D key={service.title} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServiceSection;
