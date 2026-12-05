"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowRight,
  Headphones,
  Lightbulb,
  Rocket,
  Trophy,
  type LucideIcon,
} from "lucide-react";

interface ReasonCard {
  title: string;
  icon: LucideIcon;
}

const REASONS: ReasonCard[] = [
  { title: "Experienced Team", icon: Rocket },
  { title: "Innovative Solutions", icon: Lightbulb },
  { title: "On-Time Delivery", icon: Trophy },
  { title: "24/7 Support", icon: Headphones },
];

/**
 * Translucent frosted-glass 3D pillar card with cursor-reactive tilt and specular refraction.
 */
function WhyCard3D({ item }: { item: ReasonCard }) {
  const cardRef = useRef<HTMLDivElement>(null);

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const glowX = useMotionValue(50);
  const glowY = useMotionValue(50);
  const glowOpacity = useMotionValue(0);

  const springCfg = { stiffness: 280, damping: 22, mass: 0.6 };
  const rotateX = useSpring(rawRotateX, springCfg);
  const rotateY = useSpring(rawRotateY, springCfg);
  const smoothGlowOpacity = useSpring(glowOpacity, {
    stiffness: 210,
    damping: 26,
  });

  const spotlight = useMotionTemplate`radial-gradient(210px circle at ${glowX}% ${glowY}%, rgba(255,255,255,0.85), rgba(191,219,254,0.34) 45%, transparent 72%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    rawRotateY.set((px - 0.5) * 10);
    rawRotateX.set((0.5 - py) * 10);
    glowX.set(px * 100);
    glowY.set(py * 100);
    glowOpacity.set(1);
  };

  const handleMouseLeave = () => {
    rawRotateX.set(0);
    rawRotateY.set(0);
    glowOpacity.set(0);
  };

  const Icon = item.icon;

  return (
    <div style={{ perspective: 1000 }} className="why-card-enter">
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        whileHover={{ y: -4, scale: 1.015 }}
        transition={{ type: "spring", stiffness: 320, damping: 22 }}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        className="group relative flex items-center gap-3.5 overflow-hidden rounded-[22px] border border-white/85 bg-[linear-gradient(135deg,rgba(255,255,255,0.72)_0%,rgba(236,244,255,0.46)_55%,rgba(255,255,255,0.62)_100%)] px-4 py-3.5 backdrop-blur-2xl shadow-[0_14px_30px_-10px_rgba(15,48,125,0.14),0_4px_12px_-2px_rgba(255,255,255,0.45),inset_0_1.5px_2px_rgba(255,255,255,0.95),inset_0_-3px_8px_rgba(147,197,253,0.26)] transition-shadow duration-300 hover:shadow-[0_20px_42px_-10px_rgba(37,99,235,0.22),0_6px_16px_-4px_rgba(255,255,255,0.55),inset_0_1.5px_2.5px_rgba(255,255,255,1),inset_0_-3px_10px_rgba(147,197,253,0.36)]"
      >
        {/* Top glass edge reflection */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-5 top-[1px] h-[1.5px] rounded-full bg-gradient-to-r from-transparent via-white to-transparent opacity-90"
        />
        {/* Subtle diagonal glass glint */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -left-8 -top-10 h-28 w-20 rotate-25 bg-gradient-to-r from-transparent via-white/35 to-transparent opacity-60 transition-transform duration-500 group-hover:translate-x-56"
        />
        {/* Cursor-reactive glass sheen */}
        <motion.span
          aria-hidden="true"
          style={{ background: spotlight, opacity: smoothGlowOpacity }}
          className="pointer-events-none absolute inset-0 rounded-[22px]"
        />

        {/* Raised 3D Frosted Glass Icon Lens */}
        <div
          style={{ transform: "translateZ(18px)" }}
          className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/95 bg-[linear-gradient(180deg,rgba(255,255,255,0.92)_0%,rgba(226,238,255,0.75)_100%)] shadow-[0_8px_18px_-5px_rgba(37,99,235,0.26),inset_0_2px_3px_rgba(255,255,255,1),inset_0_-3px_6px_rgba(147,184,248,0.32)] backdrop-blur-md transition-transform duration-200 group-hover:scale-108"
        >
          <Icon className="h-5 w-5 stroke-[2.2] text-[#1D4ED8] drop-shadow-[0_2px_5px_rgba(37,99,235,0.28)]" />
        </div>

        <span
          style={{ transform: "translateZ(12px)" }}
          className="relative z-10 text-[15px] font-bold tracking-[-0.01em] text-[#0B153D] transition-colors duration-200 group-hover:text-[#1D4ED8]"
        >
          {item.title}
        </span>
      </motion.div>
    </div>
  );
}

/**
 * Interactive 3D Shield Showcase using whychooseus-image.png with cursor tilt, scroll depth & levitation.
 */
function WhyShowcase3D({
  mouseX,
  mouseY,
  scrollProgress,
}: {
  mouseX: MotionValue<number>;
  mouseY: MotionValue<number>;
  scrollProgress: MotionValue<number>;
}) {
  const rotateY = useTransform(mouseX, [-0.5, 0.5], [-6, 6]);
  const rotateX = useTransform(mouseY, [-0.5, 0.5], [5, -5]);
  const shiftX = useTransform(mouseX, [-0.5, 0.5], [-8, 8]);
  const shiftY = useTransform(mouseY, [-0.5, 0.5], [-6, 6]);
  const scrollLift = useTransform(scrollProgress, [0, 1], [14, -18]);
  const shadowX = useTransform(mouseX, [-0.5, 0.5], [12, -12]);

  return (
    <div style={{ perspective: 1600 }} className="why-right-shield relative">
      {/* Soft ambient cyan-violet glow behind the 3D shield */}
      <div
        aria-hidden="true"
        className="why-shield-pulse pointer-events-none absolute inset-[14%] rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.22)_0%,rgba(124,58,237,0.1)_52%,transparent_76%)] blur-2xl"
      />

      <motion.div
        style={{ y: scrollLift }}
        className="relative"
      >
        <motion.div
          style={{
            rotateX,
            rotateY,
            x: shiftX,
            y: shiftY,
          }}
          className="why-shield-float relative"
        >
          {/* Pedestal ground shadow */}
          <motion.div
            aria-hidden="true"
            style={{ x: shadowX }}
            className="pointer-events-none absolute -bottom-2 left-[16%] right-[14%] h-7 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(15,48,125,0.24)_0%,rgba(59,130,246,0.12)_48%,transparent_75%)] blur-md"
          />

          {/* Tightly framed, razor-sharp transparent whychooseus-image.png */}
          <div className="relative mx-auto aspect-[1068/840] w-full max-w-[430px] overflow-visible">
            <Image
              src="/images/banner/whychooseus-image.png"
              alt="S3 Techify 3D Trust Shield & Cloud Ecosystem"
              width={1536}
              height={1024}
              quality={100}
              sizes="(max-width: 1024px) 90vw, 620px"
              priority
              className="pointer-events-none -ml-[34%] -mt-[9%] h-auto w-[138%] max-w-none select-none object-contain drop-shadow-[0_20px_32px_rgba(15,48,125,0.2)]"
            />
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}

const WhyChooseUsSection = () => {
  const sectionRef = useRef<HTMLElement>(null);

  const rawMouseX = useMotionValue(0);
  const rawMouseY = useMotionValue(0);
  const smoothMouseX = useSpring(rawMouseX, {
    stiffness: 115,
    damping: 22,
    mass: 0.65,
  });
  const smoothMouseY = useSpring(rawMouseY, {
    stiffness: 115,
    damping: 22,
    mass: 0.65,
  });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 24,
    mass: 0.5,
  });

  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.from(".why-left-stagger", {
        y: 26,
        opacity: 0,
        duration: 0.78,
        stagger: 0.09,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: root,
          start: "top 82%",
          once: true,
        },
      });

      gsap.from(".why-card-enter", {
        y: 24,
        opacity: 0,
        scale: 0.94,
        duration: 0.68,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: ".why-cards-grid",
          start: "top 86%",
          once: true,
        },
      });

      gsap.from(".why-right-shield", {
        x: 36,
        opacity: 0,
        scale: 0.94,
        duration: 0.9,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: root,
          start: "top 80%",
          once: true,
        },
      });

      gsap.to(".why-shield-float", {
        y: -8,
        duration: 3.1,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      gsap.to(".why-shield-pulse", {
        scale: 1.07,
        opacity: 0.9,
        duration: 2.8,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      gsap.fromTo(
        ".why-cta-sheen",
        { xPercent: -160 },
        {
          xPercent: 260,
          duration: 1.35,
          repeat: -1,
          repeatDelay: 3.2,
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
      className="relative w-full overflow-hidden bg-[linear-gradient(90deg,#DCEBFF_0%,#F2F7FF_22%,#F8FBFF_50%,#F2F7FF_78%,#DCEBFF_100%)] pb-16 pt-6 sm:pb-20 sm:pt-8 lg:pb-24 lg:pt-10"
    >
      {/* Seamless ProductSection Top Continuation + Subtle Theme Variation */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        {/* Soft feathered light-ray diagonal sheen (distinct from ProductSection dots, invisible at top edge) */}
        <div
          style={{
            backgroundImage:
              "repeating-linear-gradient(125deg, rgba(255,255,255,0.28) 0px, rgba(255,255,255,0.28) 1px, transparent 1px, transparent 42px)",
            maskImage:
              "radial-gradient(ellipse 82% 72% at 52% 54%, #000 32%, transparent 100%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 82% 72% at 52% 54%, #000 32%, transparent 100%)",
          }}
          className="absolute inset-0"
        />

        {/* Ambient theme glows positioned cleanly inside the section body */}
        <div className="absolute -left-16 top-[32%] h-[340px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(96,165,250,0.2)_0%,rgba(147,197,253,0.08)_55%,transparent_75%)] blur-2xl" />
        <div className="absolute right-[2%] top-[24%] h-[420px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(59,130,246,0.22)_0%,rgba(124,58,237,0.12)_52%,transparent_76%)] blur-2xl" />
      </div>

      {/* Continuous Bent-Beam Silk Pattern (Bottom Half: y = 540..1100, seamlessly joins ProductSection at y = 540) */}
      <svg
        aria-hidden="true"
        viewBox="0 540 1440 560"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <defs>
          <linearGradient
            id="why-beam-left-grad"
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
            id="why-beam-right-outer"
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
            id="why-beam-right-main"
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
          <linearGradient
            id="why-right-silk"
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
        </defs>

        {/* Left Smooth Bent Beam Continuation */}
        <path
          d="M 0 330 C 270 385, 560 450, 560 540 C 560 630, 270 695, 0 750 L 0 665 C 205 630, 415 595, 415 540 C 415 485, 205 450, 0 415 Z"
          fill="url(#why-beam-left-grad)"
        />
        <path
          d="M 0 330 C 270 385, 560 450, 560 540 C 560 630, 270 695, 0 750"
          fill="none"
          stroke="rgba(255,255,255,0.6)"
          strokeWidth="2"
        />

        {/* Right Smooth Bent Beam Continuation */}
        <path
          d="M 1440 250 C 1140 330, 815 425, 815 540 C 815 655, 1140 750, 1440 830 L 1440 765 C 1170 705, 875 630, 875 540 C 875 450, 1170 375, 1440 315 Z"
          fill="url(#why-beam-right-outer)"
        />
        <path
          d="M 1440 310 C 1160 370, 860 445, 860 540 C 860 635, 1160 710, 1440 770 L 1440 675 C 1225 635, 1015 595, 1015 540 C 1015 485, 1225 445, 1440 405 Z"
          fill="url(#why-beam-right-main)"
        />
        <path
          d="M 1440 310 C 1160 370, 860 445, 860 540 C 860 635, 1160 710, 1440 770"
          fill="none"
          stroke="rgba(255,255,255,0.62)"
          strokeWidth="2"
        />

        {/* Lower-right translucent silk ribbon behind the shield pedestal */}
        <path
          d="M 1440 720 C 1260 815, 1175 955, 1085 1100 L 1440 1100 Z"
          fill="url(#why-right-silk)"
        />
        <path
          d="M 1440 870 C 1320 940, 1245 1015, 1190 1100 L 1440 1100 Z"
          fill="rgba(255,255,255,0.44)"
        />
      </svg>

      <div className="relative z-10 mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10">
        {/* Centered Top Eyebrow Pill */}
        <div className="text-center">
          <div className="why-left-stagger inline-flex items-center gap-2 rounded-full border border-white/95 bg-[linear-gradient(180deg,rgba(255,255,255,0.88)_0%,rgba(238,245,255,0.72)_100%)] px-4 py-1.5 shadow-[0_10px_22px_-6px_rgba(37,99,235,0.18),inset_0_2px_3px_rgba(255,255,255,1),inset_0_-3px_6px_rgba(156,190,248,0.24)] backdrop-blur-xl">
            <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" />
            <span className="text-[13px] font-semibold tracking-[0.01em] text-[#1E3A8A]">
              Why Choose S3 Techify
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" />
          </div>
        </div>

        {/* Main 2-Column Content */}
        <div className="mt-8 grid items-center gap-10 lg:mt-10 lg:grid-cols-12 lg:gap-8">
          {/* Left Column: Heading, Copy, 2x2 Glassy Cards, CTA */}
          <div className="lg:col-span-6">
            <h2 className="why-left-stagger text-[36px] font-extrabold leading-[1.12] tracking-[-0.02em] text-[#0B153D] sm:text-[42px] lg:text-[46px]">
              Why Choose{" "}
              <span className="bg-[linear-gradient(95deg,#0055FF_0%,#2563EB_65%,#4F46E5_100%)] bg-clip-text text-transparent">
                Us?
              </span>
            </h2>

            <p className="why-left-stagger mt-3.5 max-w-[490px] text-[15.5px] font-medium leading-[1.6] text-[#334155] sm:text-[16.5px]">
              We combine innovation, expertise, and dedication to deliver
              exceptional digital solutions.
            </p>

            {/* 2x2 Translucent Glassy 3D Cards Grid */}
            <div className="why-cards-grid mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {REASONS.map((item) => (
                <WhyCard3D key={item.title} item={item} />
              ))}
            </div>

            {/* Bottom 3D CTA Button: Learn More -> */}
            <div className="why-left-stagger mt-8">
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
                    className="why-cta-sheen pointer-events-none absolute inset-y-0 left-0 w-1/2 -skew-x-20 bg-gradient-to-r from-transparent via-white/35 to-transparent"
                  />
                  <span className="relative z-10 whitespace-nowrap drop-shadow-[0_1px_2px_rgba(0,0,0,0.22)]">
                    Learn More
                  </span>
                  <ArrowRight className="relative z-10 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </motion.div>
              </Link>
            </div>
          </div>

          {/* Right Column: Interactive 3D Shield Showcase */}
          <div className="lg:col-span-6">
            <WhyShowcase3D
              mouseX={smoothMouseX}
              mouseY={smoothMouseY}
              scrollProgress={smoothScroll}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUsSection;
