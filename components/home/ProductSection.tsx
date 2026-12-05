"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowRight,
  Check,
  Headphones,
  LayoutGrid,
  Rocket,
  type LucideIcon,
} from "lucide-react";

interface FeatureHighlight {
  title: string;
  subtitle: string;
  icon: LucideIcon;
}

const PRODUCT_CHECKLIST: string[] = [
  "SaaS Platforms",
  "Business Tools",
  "Automation Solutions",
  "Custom Software",
];

const FEATURE_HIGHLIGHTS: FeatureHighlight[] = [
  {
    title: "Scalable",
    subtitle: "Architecture",
    icon: LayoutGrid,
  },
  {
    title: "Seamless",
    subtitle: "Integration",
    icon: Headphones,
  },
  {
    title: "Regular",
    subtitle: "Updates",
    icon: Rocket,
  },
];

/**
 * Interactive 3D product showcase using products-image.png with cursor-driven tilt & depth shadow.
 */
function ProductShowcase3D({
  mouseX,
  mouseY,
}: {
  mouseX: MotionValue<number>;
  mouseY: MotionValue<number>;
}) {
  const rotateY = useTransform(mouseX, [-0.5, 0.5], [-8, 8]);
  const rotateX = useTransform(mouseY, [-0.5, 0.5], [6, -6]);
  const shiftX = useTransform(mouseX, [-0.5, 0.5], [-10, 10]);
  const shiftY = useTransform(mouseY, [-0.5, 0.5], [-7, 7]);
  const shadowX = useTransform(mouseX, [-0.5, 0.5], [12, -12]);

  return (
    <div style={{ perspective: 1200 }} className="product-left-showcase relative">
      <motion.div
        style={{
          rotateX,
          rotateY,
          x: shiftX,
          y: shiftY,
          transformStyle: "preserve-3d",
        }}
        className="product-float relative"
      >
        {/* Ground pedestal ambient shadow */}
        <motion.div
          aria-hidden="true"
          style={{ x: shadowX, transform: "translateZ(-16px)" }}
          className="pointer-events-none absolute -bottom-3 left-[10%] right-[12%] h-10 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(15,48,125,0.26)_0%,rgba(59,130,246,0.14)_48%,transparent_75%)] blur-lg"
        />

        <div
          style={{ transform: "translateZ(20px)" }}
          className="relative aspect-[1774/887] w-full"
        >
          <Image
            src="/images/banner/products-image.png"
            alt="S3 Techify SaaS Dashboard and Mobile Product Suite"
            width={1774}
            height={887}
            priority
            className="h-full w-full select-none object-contain drop-shadow-[0_24px_38px_rgba(15,48,125,0.22)]"
          />
        </div>
      </motion.div>
    </div>
  );
}

/**
 * Right-side 3D frosted clay/acrylic card holding the 3 architecture & support highlights.
 */
function FeatureStackCard3D() {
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

  const spotlight = useMotionTemplate`radial-gradient(220px circle at ${glowX}% ${glowY}%, rgba(255,255,255,0.88), rgba(219,234,254,0.3) 45%, transparent 72%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    rawRotateY.set((px - 0.5) * 12);
    rawRotateX.set((0.5 - py) * 12);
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
    <div style={{ perspective: 1100 }} className="product-right-card">
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        className="relative rounded-[28px] border-2 border-white/95 bg-[linear-gradient(180deg,rgba(255,255,255,0.97)_0%,rgba(241,247,255,0.90)_62%,rgba(229,239,255,0.94)_100%)] p-5 backdrop-blur-2xl shadow-[0_20px_42px_-12px_rgba(15,48,125,0.20),0_6px_16px_-4px_rgba(37,99,235,0.10),inset_0_2px_4px_rgba(255,255,255,1),inset_0_-6px_12px_rgba(156,190,248,0.34)]"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-7 top-[2px] h-[1.5px] rounded-full bg-gradient-to-r from-transparent via-white to-transparent"
        />
        <motion.span
          aria-hidden="true"
          style={{ background: spotlight, opacity: smoothGlowOpacity }}
          className="pointer-events-none absolute inset-0 rounded-[26px]"
        />

        <div
          style={{ transform: "translateZ(16px)" }}
          className="relative z-10 flex flex-col gap-4"
        >
          {FEATURE_HIGHLIGHTS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className={`group flex items-center gap-3.5 ${idx !== FEATURE_HIGHLIGHTS.length - 1
                  ? "border-b border-blue-100/80 pb-4"
                  : ""
                  }`}
              >
                {/* Raised 3D Ceramic Circle Pod */}
                <div className="flex h-13 w-13 shrink-0 items-center justify-center rounded-full border border-white bg-[linear-gradient(180deg,#FFFFFF_0%,#EEF4FF_70%,#DCE7FD_100%)] shadow-[0_10px_20px_-6px_rgba(37,99,235,0.28),inset_0_2px_4px_rgba(255,255,255,1),inset_0_-3px_6px_rgba(147,184,248,0.34)] transition-transform duration-200 group-hover:scale-105">
                  <Icon className="h-5 w-5 stroke-[2.2] text-[#1D4ED8] drop-shadow-[0_2px_4px_rgba(37,99,235,0.26)]" />
                </div>
                <div>
                  <div className="text-[15.5px] font-bold leading-tight text-[#0B153D]">
                    {item.title}
                  </div>
                  <div className="mt-0.5 text-[13.5px] font-medium text-[#475569]">
                    {item.subtitle}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
}

const ProductSection = () => {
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
      gsap.from(".product-header-stagger", {
        y: 24,
        opacity: 0,
        duration: 0.75,
        stagger: 0.09,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: root,
          start: "top 82%",
          once: true,
        },
      });

      gsap.from(".product-left-showcase", {
        x: -36,
        opacity: 0,
        scale: 0.95,
        duration: 0.9,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: ".product-main-grid",
          start: "top 82%",
          once: true,
        },
      });

      gsap.from(".product-center-stagger", {
        y: 24,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: ".product-main-grid",
          start: "top 82%",
          once: true,
        },
      });

      gsap.from(".product-right-card", {
        x: 36,
        opacity: 0,
        scale: 0.95,
        duration: 0.85,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: ".product-main-grid",
          start: "top 82%",
          once: true,
        },
      });

      gsap.to(".product-float", {
        y: -7,
        duration: 3.2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      gsap.fromTo(
        ".product-cta-sheen",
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
      className="relative w-full overflow-hidden bg-[linear-gradient(90deg,#DCEBFF_0%,#F2F7FF_22%,#F8FBFF_50%,#F2F7FF_78%,#DCEBFF_100%)] py-8 md:py-16"
    >
      {/* Distinct yet Uniform Product Backdrop: Masked Tech Dot Matrix + Soft Aurora Glows + Horizon Curve */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        {/* Subtle feathered micro-dot pattern (faded at all edges so seam with ServiceSection is 100% invisible) */}
        <div
          style={{
            backgroundImage:
              "radial-gradient(rgba(37, 99, 235, 0.14) 1.25px, transparent 1.25px)",
            backgroundSize: "26px 26px",
            maskImage:
              "radial-gradient(ellipse 76% 68% at 50% 54%, #000 35%, transparent 100%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 76% 68% at 50% 54%, #000 35%, transparent 100%)",
          }}
          className="absolute inset-0"
        />

        {/* Soft ambient sky-blue & violet glows centered inside ProductSection (away from top seam) */}
        <div className="absolute left-[4%] top-[24%] h-[360px] w-[480px] rounded-full bg-[radial-gradient(circle,rgba(96,165,250,0.24)_0%,rgba(147,197,253,0.1)_55%,transparent_75%)] blur-2xl" />
        <div className="absolute right-[4%] top-[34%] h-[340px] w-[400px] rounded-full bg-[radial-gradient(circle,rgba(129,140,248,0.18)_0%,rgba(167,139,250,0.08)_55%,transparent_75%)] blur-2xl" />
      </div>

      {/* Continuous Bent-Beam Silk Pattern (Top Half: y = 0..540, joins WhyChooseUsSection seamlessly at y = 540) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 540"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <defs>
          <linearGradient
            id="beam-left-grad"
            gradientUnits="userSpaceOnUse"
            x1="0"
            y1="540"
            x2="560"
            y2="540"
          >
            <stop offset="0%" stopColor="#93C5FD" stopOpacity="0.34" />
            <stop offset="55%" stopColor="#BFDBFE" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#EFF6FF" stopOpacity="0.55" />
          </linearGradient>
          <linearGradient
            id="beam-right-outer"
            gradientUnits="userSpaceOnUse"
            x1="815"
            y1="540"
            x2="1440"
            y2="540"
          >
            <stop offset="0%" stopColor="#DBEAFE" stopOpacity="0.28" />
            <stop offset="55%" stopColor="#93C5FD" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#60A5FA" stopOpacity="0.42" />
          </linearGradient>
          <linearGradient
            id="beam-right-main"
            gradientUnits="userSpaceOnUse"
            x1="860"
            y1="540"
            x2="1440"
            y2="540"
          >
            <stop offset="0%" stopColor="#BFDBFE" stopOpacity="0.48" />
            <stop offset="55%" stopColor="#93C5FD" stopOpacity="0.44" />
            <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.48" />
          </linearGradient>
        </defs>

        {/* Left Smooth Bent Beam */}
        <path
          d="M 0 330 C 270 385, 560 450, 560 540 C 560 630, 270 695, 0 750 L 0 665 C 205 630, 415 595, 415 540 C 415 485, 205 450, 0 415 Z"
          fill="url(#beam-left-grad)"
        />
        <path
          d="M 0 330 C 270 385, 560 450, 560 540 C 560 630, 270 695, 0 750"
          fill="none"
          stroke="rgba(255,255,255,0.6)"
          strokeWidth="2"
        />

        {/* Right Smooth Bent Beam */}
        <path
          d="M 1440 250 C 1140 330, 815 425, 815 540 C 815 655, 1140 750, 1440 830 L 1440 765 C 1170 705, 875 630, 875 540 C 875 450, 1170 375, 1440 315 Z"
          fill="url(#beam-right-outer)"
        />
        <path
          d="M 1440 310 C 1160 370, 860 445, 860 540 C 860 635, 1160 710, 1440 770 L 1440 675 C 1225 635, 1015 595, 1015 540 C 1015 485, 1225 445, 1440 405 Z"
          fill="url(#beam-right-main)"
        />
        <path
          d="M 1440 310 C 1160 370, 860 445, 860 540 C 860 635, 1160 710, 1440 770"
          fill="none"
          stroke="rgba(255,255,255,0.62)"
          strokeWidth="2"
        />
      </svg>

      <div className="relative z-10 mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10">
        {/* Centered Section Header */}
        <div className="mx-auto max-w-2xl text-center">
          {/* Eyebrow 3D Pill: • Our Products • */}
          <div className="product-header-stagger inline-flex items-center gap-2 rounded-full border border-white/95 bg-[linear-gradient(180deg,rgba(255,255,255,0.96)_0%,rgba(238,245,255,0.9)_100%)] px-4 py-1.5 shadow-[0_10px_22px_-6px_rgba(37,99,235,0.2),inset_0_2px_3px_rgba(255,255,255,1),inset_0_-3px_6px_rgba(156,190,248,0.26)] backdrop-blur-xl">
            <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" />
            <span className="text-[13px] font-semibold tracking-[0.01em] text-[#1E3A8A]">
              Our Products
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" />
          </div>

          <h2 className="product-header-stagger mt-5 text-[36px] font-extrabold leading-[1.12] tracking-[-0.02em] text-[#0B153D] sm:text-[42px] lg:text-[46px]">
            Our{" "}
            <span className="bg-[linear-gradient(95deg,#0066FF_0%,#2563EB_65%,#4F46E5_100%)] bg-clip-text text-transparent">
              Products
            </span>
          </h2>

          <p className="product-header-stagger mt-3 text-[15.5px] font-medium text-[#1E293B] sm:text-[16.5px]">
            Powerful and innovative products to accelerate your business.
          </p>
        </div>

        {/* Main 3-Column Row */}
        <div className="product-main-grid mt-10 grid items-center gap-10 lg:mt-12 lg:grid-cols-12 lg:gap-7">
          {/* Left: 3D Products Showcase Image */}
          <div className="lg:col-span-6">
            <ProductShowcase3D mouseX={smoothMouseX} mouseY={smoothMouseY} />
          </div>

          {/* Center: Checklist + Explore Products CTA */}
          <div className="lg:col-span-3">
            <ul className="space-y-3.5">
              {PRODUCT_CHECKLIST.map((item) => (
                <li
                  key={item}
                  className="product-center-stagger flex items-center gap-3"
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[linear-gradient(135deg,#0066FF_0%,#2563EB_100%)] text-white shadow-[0_6px_14px_-3px_rgba(37,99,235,0.52),inset_0_1.5px_2px_rgba(255,255,255,0.65)]">
                    <Check className="h-3.5 w-3.5 stroke-[3]" />
                  </span>
                  <span className="text-[15.5px] font-semibold text-[#0B153D] whitespace-nowrap">
                    {item}
                  </span>
                </li>
              ))}
            </ul>

            <div className="product-center-stagger mt-7">
              <Link href="/products" className="group inline-block">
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
                    className="product-cta-sheen pointer-events-none absolute inset-y-0 left-0 w-1/2 -skew-x-20 bg-gradient-to-r from-transparent via-white/35 to-transparent"
                  />
                  <span className="relative z-10 whitespace-nowrap drop-shadow-[0_1px_2px_rgba(0,0,0,0.22)]">
                    Explore Products
                  </span>
                  <ArrowRight className="relative z-10 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </motion.div>
              </Link>
            </div>
          </div>

          {/* Right: 3D Feature Highlights Card */}
          <div className="lg:col-span-3">
            <FeatureStackCard3D />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductSection;
