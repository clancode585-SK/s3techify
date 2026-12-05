"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Cpu,
  GraduationCap,
  HeartPulse,
  Home,
  Landmark,
  ShoppingCart,
  type LucideIcon,
} from "lucide-react";

interface IndustryItem {
  title: string;
  image: string;
  href: string;
  icon: LucideIcon;
}

const INDUSTRIES: IndustryItem[] = [
  {
    title: "Healthcare",
    image: "/images/industries/healthcare.png",
    href: "/industries#healthcare",
    icon: HeartPulse,
  },
  {
    title: "Finance",
    image: "/images/industries/finance.png",
    href: "/industries#finance",
    icon: Landmark,
  },
  {
    title: "Education",
    image: "/images/industries/education.png",
    href: "/industries#education",
    icon: GraduationCap,
  },
  {
    title: "Retail",
    image: "/images/industries/retail.png",
    href: "/industries#retail",
    icon: ShoppingCart,
  },
  {
    title: "Real Estate",
    image: "/images/industries/real-estate.png",
    href: "/industries#real-estate",
    icon: Home,
  },
  {
    title: "Technology",
    image: "/images/industries/technology.png",
    href: "/industries#technology",
    icon: Cpu,
  },
];

/**
 * 3D frosted-glass card where the background-free cutout smoothly pops out above the card on hover.
 */
function IndustryCard3D({ item }: { item: IndustryItem }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  const rawRotateY = useMotionValue(0);
  const rawPointerX = useMotionValue(50);
  const rawPointerY = useMotionValue(35);
  const glowOpacity = useMotionValue(0);

  const springCfg = { stiffness: 240, damping: 24, mass: 0.7 };
  const rotateY = useSpring(rawRotateY, springCfg);
  const smoothGlowOpacity = useSpring(glowOpacity, {
    stiffness: 200,
    damping: 26,
  });

  const spotlight = useMotionTemplate`radial-gradient(190px circle at ${rawPointerX}% ${rawPointerY}%, rgba(255,255,255,0.65), rgba(147,197,253,0.28) 48%, transparent 74%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    rawRotateY.set((px - 0.5) * 14);
    rawPointerX.set(px * 100);
    rawPointerY.set(py * 100);
    glowOpacity.set(1);
  };

  const handleMouseEnter = () => setIsHovered(true);

  const handleMouseLeave = () => {
    setIsHovered(false);
    rawRotateY.set(0);
    glowOpacity.set(0);
  };

  const Icon = item.icon;

  return (
    <div
      style={{ perspective: 1100 }}
      className="industry-card-enter relative z-10 hover:z-30"
    >
      <Link href={item.href} className="group block">
        <div
          ref={cardRef}
          onMouseEnter={handleMouseEnter}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          style={{ transformStyle: "preserve-3d" }}
          className="relative aspect-square w-full"
        >
          {/* Tilted Frosted-Glass Base Card (leans backward in 3D on hover) */}
          <motion.div
            animate={{
              rotateX: isHovered ? 18 : 0,
              y: isHovered ? 4 : 0,
              scale: isHovered ? 0.985 : 1,
            }}
            style={{
              rotateY,
              transformOrigin: "center bottom",
              transformStyle: "preserve-3d",
            }}
            transition={{ type: "spring", stiffness: 250, damping: 24 }}
            className="relative h-full w-full overflow-hidden rounded-[24px] border-2 border-white/95 bg-[linear-gradient(160deg,rgba(219,234,254,0.88)_0%,rgba(191,219,254,0.74)_52%,rgba(147,197,253,0.82)_100%)] p-[3px] shadow-[0_18px_36px_-10px_rgba(15,48,125,0.22),0_6px_14px_-4px_rgba(37,99,235,0.12),inset_0_2px_4px_rgba(255,255,255,1)] transition-shadow duration-300 group-hover:shadow-[0_28px_52px_-12px_rgba(15,48,125,0.34),0_10px_22px_-4px_rgba(37,99,235,0.18),inset_0_2px_4px_rgba(255,255,255,1)]"
          >
            <div className="relative h-full w-full overflow-hidden rounded-[20px] bg-[radial-gradient(circle_at_50%_38%,rgba(255,255,255,0.92)_0%,rgba(219,234,254,0.78)_48%,rgba(147,197,253,0.72)_100%)]">
              {/* Soft inner floor glow when object lifts out */}
              <motion.div
                aria-hidden="true"
                animate={{
                  opacity: isHovered ? 0.9 : 0.45,
                  scale: isHovered ? 0.86 : 1,
                }}
                transition={{ duration: 0.35, ease: "easeOut" }}
                className="pointer-events-none absolute bottom-[26%] left-[18%] right-[18%] h-7 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(15,48,125,0.28)_0%,transparent_72%)] blur-md"
              />

              {/* Frosted 3D glass inner rim & top sheen */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-[20px] shadow-[inset_0_2px_8px_rgba(255,255,255,0.88),inset_0_-10px_20px_rgba(10,24,72,0.4)] ring-1 ring-inset ring-white/60"
              />

              {/* Bottom contrast scrim for icon + title */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-[44%] bg-[linear-gradient(180deg,transparent_0%,rgba(12,28,82,0.52)_55%,rgba(8,19,58,0.88)_100%)]"
              />

              {/* Cursor-reactive glass sheen */}
              <motion.span
                aria-hidden="true"
                style={{ background: spotlight, opacity: smoothGlowOpacity }}
                className="pointer-events-none absolute inset-0"
              />

              {/* Bottom Icon Badge & Label */}
              <div className="relative z-10 flex h-full items-end p-3 sm:p-3.5">
                <div className="flex items-center gap-2">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-white/85 bg-[linear-gradient(135deg,#FFFFFF_0%,#DBEAFE_100%)] text-[#1D4ED8] shadow-[0_4px_10px_rgba(0,0,0,0.28),inset_0_1px_2px_rgba(255,255,255,1)] transition-transform duration-200 group-hover:scale-110">
                    <Icon className="h-4 w-4 stroke-[2.25]" />
                  </span>
                  <span className="text-[14px] font-bold tracking-[-0.01em] text-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.45)] sm:text-[14.5px]">
                    {item.title}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Foreground 3D Pop-Out Cutout Layer (unclipped, rises & scales smoothly out of card on hover) */}
          <motion.div
            animate={{
              y: isHovered ? -28 : 0,
              scale: isHovered ? 1.24 : 1,
              rotateX: isHovered ? -4 : 0,
            }}
            style={{
              rotateY,
              transformOrigin: "center bottom",
            }}
            transition={{
              type: "spring",
              stiffness: 240,
              damping: 20,
              mass: 0.72,
            }}
            className="pointer-events-none absolute inset-x-[9%] bottom-[26%] top-[6%] z-20 flex items-center justify-center"
          >
            <Image
              src={item.image}
              alt={`${item.title} 3D illustration`}
              fill
              sizes="(max-width: 640px) 42vw, (max-width: 1024px) 26vw, 180px"
              className={`select-none object-contain transition-[filter] duration-300 ${
                isHovered
                  ? "drop-shadow-[0_22px_22px_rgba(10,24,72,0.38)]"
                  : "drop-shadow-[0_10px_14px_rgba(15,48,125,0.2)]"
              }`}
            />
          </motion.div>
        </div>
      </Link>
    </div>
  );
}

const IndustriesSection = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.from(".industries-header-stagger", {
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

      gsap.from(".industry-card-enter", {
        y: 30,
        opacity: 0,
        scale: 0.94,
        duration: 0.7,
        stagger: 0.075,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: ".industries-grid",
          start: "top 84%",
          once: true,
        },
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full overflow-hidden bg-[linear-gradient(90deg,#DCEBFF_0%,#F2F7FF_22%,#F8FBFF_50%,#F2F7FF_78%,#DCEBFF_100%)] pb-16 pt-6 sm:pb-20 sm:pt-8 lg:pb-24 lg:pt-10"
    >
      {/* Seamless Continuation from WhyChooseUsSection (viewBox y = 1100..1560 joins at y = 1100) */}
      <svg
        aria-hidden="true"
        viewBox="0 1100 1440 460"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <defs>
          <linearGradient
            id="ind-right-silk"
            gradientUnits="userSpaceOnUse"
            x1="1080"
            y1="800"
            x2="1440"
            y2="1100"
          >
            <stop offset="0%" stopColor="#DBEAFE" stopOpacity="0.12" />
            <stop offset="50%" stopColor="#93C5FD" stopOpacity="0.36" />
            <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.48" />
          </linearGradient>
          <linearGradient
            id="ind-bottom-left"
            gradientUnits="userSpaceOnUse"
            x1="0"
            y1="1380"
            x2="480"
            y2="1560"
          >
            <stop offset="0%" stopColor="#93C5FD" stopOpacity="0.28" />
            <stop offset="65%" stopColor="#DBEAFE" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#EFF6FF" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Continuous top-right silk ribbon continuing C1-smoothly from WhyChooseUsSection at y = 1100 */}
        <path
          d="M 1085 1100 L 1440 1100 L 1440 1245 C 1225 1228, 1045 1165, 1085 1100 Z"
          fill="url(#ind-right-silk)"
        />
        <path
          d="M 1190 1100 L 1440 1100 L 1440 1195 C 1290 1185, 1165 1140, 1190 1100 Z"
          fill="rgba(255,255,255,0.44)"
        />

        {/* Subtle bottom-left horizon glow */}
        <path
          d="M 0 1390 C 165 1445, 325 1495, 520 1560 L 0 1560 Z"
          fill="url(#ind-bottom-left)"
        />
      </svg>

      {/* Subtle feathered ambient glow behind center cards */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-[15%] top-[36%] h-64 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(147,197,253,0.18)_0%,transparent_72%)] blur-2xl"
      />

      <div className="relative z-10 mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10">
        {/* Centered Header */}
        <div className="mx-auto max-w-2xl text-center">
          {/* Eyebrow 3D Pill: • Industries • */}
          <div className="industries-header-stagger inline-flex items-center gap-2 rounded-full border border-white/95 bg-[linear-gradient(180deg,rgba(255,255,255,0.94)_0%,rgba(238,245,255,0.82)_100%)] px-4 py-1.5 shadow-[0_10px_22px_-6px_rgba(37,99,235,0.18),inset_0_2px_3px_rgba(255,255,255,1),inset_0_-3px_6px_rgba(156,190,248,0.24)] backdrop-blur-xl">
            <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" />
            <span className="text-[13px] font-semibold tracking-[0.01em] text-[#1E3A8A]">
              Industries
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" />
          </div>

          <h2 className="industries-header-stagger mt-5 text-[36px] font-extrabold leading-[1.12] tracking-[-0.02em] text-[#0B153D] sm:text-[42px] lg:text-[46px]">
            Industries We{" "}
            <span className="bg-[linear-gradient(95deg,#0066FF_0%,#2563EB_65%,#4F46E5_100%)] bg-clip-text text-transparent">
              Serve
            </span>
          </h2>

          <p className="industries-header-stagger mt-3 text-[15.5px] font-medium text-[#1E293B] sm:text-[16.5px]">
            Delivering innovative solutions across diverse industries.
          </p>
        </div>

        {/* 6-Card 3D Industries Grid */}
        <div className="industries-grid mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:mt-14 lg:grid-cols-6 xl:gap-5">
          {INDUSTRIES.map((item) => (
            <IndustryCard3D key={item.title} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default IndustriesSection;
