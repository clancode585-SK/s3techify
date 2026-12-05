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
import { ArrowRight, Headphones } from "lucide-react";

interface HeroLaptop3DProps {
  mouseX: MotionValue<number>;
  mouseY: MotionValue<number>;
  scrollProgress: MotionValue<number>;
}

/**
 * Multi-layered 3D laptop centerpiece with independent scroll choreography,
 * cursor-driven 3D gimbal rotation, dynamic specular reflection, and parallax orbit depth.
 */
function HeroLaptop3D({
  mouseX,
  mouseY,
  scrollProgress,
}: HeroLaptop3DProps) {
  // Smooth cursor-driven 3D gimbal rotation & parallax translation
  const cursorRotateY = useTransform(mouseX, [-0.5, 0.5], [-18, 18]);
  const cursorRotateX = useTransform(mouseY, [-0.5, 0.5], [13, -13]);
  const cursorRotateZ = useTransform(mouseX, [-0.5, 0.5], [-2.5, 2.5]);
  const cursorShiftX = useTransform(mouseX, [-0.5, 0.5], [-14, 14]);
  const cursorShiftY = useTransform(mouseY, [-0.5, 0.5], [-10, 10]);

  // Counter-parallax depth for orbital halo & foreground light motes
  const haloShiftX = useTransform(mouseX, [-0.5, 0.5], [16, -16]);
  const haloShiftY = useTransform(mouseY, [-0.5, 0.5], [12, -12]);
  const moteShiftX = useTransform(mouseX, [-0.5, 0.5], [-24, 24]);
  const moteShiftY = useTransform(mouseY, [-0.5, 0.5], [-18, 18]);

  // Dynamic cursor-tracked specular sheen across the laptop
  const sheenX = useTransform(mouseX, [-0.5, 0.5], [15, 85]);
  const sheenY = useTransform(mouseY, [-0.5, 0.5], [15, 85]);
  const dynamicGlare = useMotionTemplate`radial-gradient(240px circle at ${sheenX}% ${sheenY}%, rgba(186,230,253,0.34), rgba(167,139,250,0.14) 42%, transparent 72%)`;

  // Ground contact shadow moves subtly opposite to laptop tilt
  const shadowShiftX = useTransform(mouseX, [-0.5, 0.5], [12, -12]);
  const shadowScaleScroll = useTransform(scrollProgress, [0, 1], [1, 0.72]);
  const shadowOpacityScroll = useTransform(scrollProgress, [0, 0.85], [1, 0.25]);

  // Scroll-driven 3D orbital fly-up & angle reveal
  const scrollY = useTransform(scrollProgress, [0, 1], [0, -76]);
  const scrollRotateX = useTransform(scrollProgress, [0, 0.5, 1], [0, 7, 15]);
  const scrollRotateY = useTransform(
    scrollProgress,
    [0, 0.5, 1],
    [0, -10, -22]
  );
  const scrollRotateZ = useTransform(scrollProgress, [0, 1], [0, -3.5]);
  const scrollScale = useTransform(
    scrollProgress,
    [0, 0.35, 1],
    [1, 1.06, 0.92]
  );

  return (
    <div style={{ perspective: 1400 }} className="relative h-full w-full">
      {/* Layer 1: Scroll-driven 3D transform container */}
      <motion.div
        style={{
          y: scrollY,
          rotateX: scrollRotateX,
          rotateY: scrollRotateY,
          rotateZ: scrollRotateZ,
          scale: scrollScale,
          transformStyle: "preserve-3d",
        }}
        className="relative h-full w-full will-change-transform"
      >
        {/* Layer 2: Cursor-driven 3D gimbal rotation */}
        <motion.div
          style={{
            rotateX: cursorRotateX,
            rotateY: cursorRotateY,
            rotateZ: cursorRotateZ,
            x: cursorShiftX,
            y: cursorShiftY,
            transformStyle: "preserve-3d",
          }}
          className="relative h-full w-full will-change-transform"
        >
          {/* Back Depth Plane: 3D Holographic Orbital Ring behind laptop */}
          <motion.div
            aria-hidden="true"
            style={{
              x: haloShiftX,
              y: haloShiftY,
              transform: "translateZ(-36px) rotateX(68deg)",
            }}
            className="pointer-events-none absolute left-[10%] top-[24%] h-[58%] w-[80%] rounded-full border border-cyan-300/45 bg-[radial-gradient(ellipse_at_center,rgba(37,99,235,0.14)_0%,rgba(124,58,237,0.08)_48%,transparent_72%)] shadow-[0_0_32px_rgba(56,189,248,0.28)]"
          />

          {/* Ground contact glow on the pedestal */}
          <motion.div
            aria-hidden="true"
            style={{
              x: shadowShiftX,
              scale: shadowScaleScroll,
              opacity: shadowOpacityScroll,
              transform: "translateZ(-20px)",
            }}
            className="hero-pedestal-shadow pointer-events-none absolute bottom-[5%] left-[12%] right-[12%] h-[13%] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(0,95,255,0.48)_0%,rgba(99,102,241,0.22)_48%,transparent_75%)] blur-md"
          />

          {/* Layer 3: GSAP continuous ambient levitation */}
          <div
            style={{ transform: "translateZ(18px)" }}
            className="hero-laptop-float relative h-full w-full"
          >
            <Image
              src="/images/banner/laptop.png"
              alt="S3 Techify 3D Digital Platform Showcase"
              width={1536}
              height={1024}
              priority
              className="h-full w-full select-none object-contain drop-shadow-[0_28px_42px_rgba(10,36,110,0.36)]"
            />

            {/* Dynamic cursor-reactive specular light sweep */}
            <motion.div
              aria-hidden="true"
              style={{ background: dynamicGlare }}
              className="pointer-events-none absolute inset-[8%] rounded-[36px] mix-blend-screen"
            />
          </div>

          {/* Front Depth Plane: Floating 3D micro-energy motes */}
          <motion.div
            aria-hidden="true"
            style={{
              x: moteShiftX,
              y: moteShiftY,
              transform: "translateZ(46px)",
            }}
            className="pointer-events-none absolute inset-0"
          >
            <span className="absolute left-[14%] top-[24%] h-2 w-2 rounded-full bg-cyan-300/80 shadow-[0_0_12px_rgba(56,189,248,0.9)]" />
            <span className="absolute right-[10%] top-[18%] h-2.5 w-2.5 rounded-full bg-violet-400/75 shadow-[0_0_14px_rgba(167,139,250,0.9)]" />
            <span className="absolute bottom-[22%] right-[14%] h-1.5 w-1.5 rounded-full bg-blue-300/85 shadow-[0_0_10px_rgba(96,165,250,0.95)]" />
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
}

const HeroSection = () => {
  const sectionRef = useRef<HTMLElement>(null);

  const rawMouseX = useMotionValue(0);
  const rawMouseY = useMotionValue(0);
  const smoothMouseX = useSpring(rawMouseX, {
    stiffness: 110,
    damping: 20,
    mass: 0.65,
  });
  const smoothMouseY = useSpring(rawMouseY, {
    stiffness: 110,
    damping: 20,
    mass: 0.65,
  });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 95,
    damping: 24,
    mass: 0.5,
  });

  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      gsap.from(".hero-stagger", {
        y: 26,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "power3.out",
        clearProps: "transform",
      });

      gsap.from(".hero-laptop-enter", {
        y: 36,
        scale: 0.93,
        opacity: 0,
        duration: 0.95,
        delay: 0.15,
        ease: "power3.out",
        clearProps: "transform",
      });

      gsap.to(".hero-laptop-float", {
        y: -9,
        duration: 3.1,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      gsap.to(".hero-pedestal-shadow", {
        scaleX: 0.92,
        opacity: 0.72,
        duration: 3.1,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      gsap.fromTo(
        ".hero-cta-sheen",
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
      className="relative w-full overflow-hidden bg-[#E8F2FF] min-h-[700px] lg:h-[clamp(700px,52.75vw,911px)] flex items-center"
    >
      {/* Mobile / Tablet Background Layer */}
      <div className="pointer-events-none absolute inset-0 lg:hidden">
        <Image
          src="/images/banner/hero-banner.png"
          alt="S3 Techify Hero Background"
          fill
          priority
          className="object-cover object-[76%_bottom] opacity-85"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(180deg,rgba(244,249,255,0.92)_0%,rgba(235,245,255,0.78)_48%,rgba(226,240,255,0.4)_100%)]"
        />
      </div>

      {/* Desktop Aspect-Locked Banner + Pedestal-Mounted 3D Laptop Stage */}
      <div className="pointer-events-none absolute inset-y-0 right-0 hidden aspect-[1727/911] min-h-full min-w-full lg:block">
        <Image
          src="/images/banner/hero-banner.png"
          alt="S3 Techify 3D Digital Ecosystem Background"
          fill
          priority
          sizes="100vw"
          className="select-none object-fill"
        />

        {/* Subtle left atmospheric blend for crystal-clear headline contrast */}
        <div
          aria-hidden="true"
          className="absolute inset-y-0 left-0 w-[44%] bg-gradient-to-r from-[#EFF6FF]/45 via-[#EFF6FF]/15 to-transparent"
        />

        {/* Laptop positioned precisely on the 3D pedestal in hero-banner.png */}
        <div className="hero-laptop-enter absolute left-[46.5%] top-[19.5%] w-[39.5%] aspect-[1536/1024]">
          <HeroLaptop3D
            mouseX={smoothMouseX}
            mouseY={smoothMouseY}
            scrollProgress={smoothScroll}
          />
        </div>
      </div>

      {/* Seamless Bottom Transition matching AboutUsSection's top backdrop */}
      <div
        aria-hidden="true"
        style={{
          maskImage:
            "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.45) 55%, #000 100%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.45) 55%, #000 100%)",
        }}
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[5] h-24 bg-[linear-gradient(90deg,#DCEBFF_0%,#F2F7FF_22%,#F8FBFF_50%,#F2F7FF_78%,#DCEBFF_100%)] sm:h-28"
      />

      {/* Foreground Content Container */}
      <div className="relative z-10 mx-auto w-full max-w-[1280px] px-4 pb-16 pt-32 sm:px-6 sm:pt-36 lg:px-10 lg:pb-12 lg:pt-28">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          {/* Left Text & 3D Actions Column */}
          <div className="lg:col-span-6 xl:col-span-6">
            {/* Eyebrow 3D Pill: Innovate • Build • Grow */}
            <div className="hero-stagger inline-flex items-center gap-2.5 rounded-full border border-white/95 bg-[linear-gradient(180deg,rgba(255,255,255,0.96)_0%,rgba(238,245,255,0.9)_100%)] px-4 py-1.5 shadow-[0_10px_24px_-6px_rgba(37,99,235,0.22),inset_0_2px_3px_rgba(255,255,255,1),inset_0_-3px_6px_rgba(156,190,248,0.28)] backdrop-blur-xl">
              <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[linear-gradient(135deg,#0066FF_0%,#2563EB_100%)] shadow-[0_2px_8px_rgba(37,99,235,0.55),inset_0_1px_1.5px_rgba(255,255,255,0.75)]">
                <span className="h-1.5 w-1.5 rounded-full bg-white" />
              </span>
              <span className="text-[13px] sm:text-[13.5px] font-semibold tracking-[0.01em] text-[#1E3A8A]">
                Innovate <span className="mx-1 text-[#2563EB]">•</span> Build{" "}
                <span className="mx-1 text-[#2563EB]">•</span> Grow
              </span>
            </div>

            {/* Main Hero Headline */}
            <h1 className="hero-stagger mt-6 text-[38px] font-extrabold leading-[1.08] tracking-[-0.025em] text-[#0B153D] sm:text-[50px] lg:text-[52px] xl:text-[58px]">
              Transform Your
              <br />
              Ideas into Digital
              <br />
              <span className="bg-[linear-gradient(95deg,#0055FF_0%,#2563EB_38%,#6D28D9_72%,#9333EA_100%)] bg-clip-text text-transparent drop-shadow-[0_2px_10px_rgba(37,99,235,0.12)]">
                Excellence
              </span>
            </h1>

            {/* Subtitle */}
            <p className="hero-stagger mt-5 max-w-[445px] text-[15.5px] leading-[1.6] text-[#1E293B]/90 sm:text-[17px]">
              At S3 Techify, we craft innovative solutions, build cutting-edge
              technologies, and help your business grow in the digital world.
            </p>

            {/* 3D CTA Action Buttons */}
            <div className="hero-stagger mt-8 flex flex-wrap items-center gap-4">
              {/* Primary 3D Glossy Blue-Violet CTA */}
              <Link href="/services" className="group inline-block">
                <motion.div
                  whileHover={{ scale: 1.03, y: -1.5 }}
                  whileTap={{ scale: 0.96, y: 1.5 }}
                  transition={{ type: "spring", stiffness: 380, damping: 24 }}
                  className="rounded-full border border-white/95 bg-[linear-gradient(180deg,rgba(255,255,255,0.95)_0%,rgba(232,242,255,0.9)_100%)] p-[5px] shadow-[0_16px_34px_-8px_rgba(37,99,235,0.34),inset_0_2px_4px_rgba(255,255,255,1)]"
                >
                  <span className="relative flex items-center gap-2 overflow-hidden rounded-full bg-[linear-gradient(105deg,#0055FF_0%,#2563EB_40%,#6D28D9_78%,#9333EA_100%)] px-6 py-3 text-[15px] font-semibold text-white shadow-[0_8px_18px_-4px_rgba(67,56,202,0.55),inset_0_2px_3px_rgba(255,255,255,0.6),inset_0_-4px_8px_rgba(22,8,78,0.48)]">
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-4 top-[2px] h-[38%] rounded-full bg-gradient-to-b from-white/35 to-transparent"
                    />
                    <span
                      aria-hidden="true"
                      className="hero-cta-sheen pointer-events-none absolute inset-y-0 left-0 w-1/2 -skew-x-20 bg-gradient-to-r from-transparent via-white/35 to-transparent"
                    />
                    <span className="relative z-10 whitespace-nowrap drop-shadow-[0_1px_2px_rgba(0,0,0,0.22)]">
                      Explore Our Services
                    </span>
                    <ArrowRight className="relative z-10 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </motion.div>
              </Link>

              {/* Secondary 3D Frosted White Clay Contact Button */}
              <Link href="/contact-us" className="group inline-block">
                <motion.div
                  whileHover={{ scale: 1.03, y: -1.5 }}
                  whileTap={{ scale: 0.96, y: 1.5 }}
                  transition={{ type: "spring", stiffness: 380, damping: 24 }}
                  className="relative flex items-center gap-2.5 rounded-full border border-white/95 bg-[linear-gradient(180deg,rgba(255,255,255,0.97)_0%,rgba(241,247,255,0.9)_62%,rgba(226,238,255,0.94)_100%)] px-6 py-3.5 text-[15px] font-semibold text-[#0B153D] shadow-[0_14px_30px_-8px_rgba(15,48,125,0.22),0_4px_10px_-2px_rgba(255,255,255,0.5),inset_0_2px_4px_rgba(255,255,255,1),inset_0_-4px_9px_rgba(156,190,248,0.36)] backdrop-blur-2xl transition-colors duration-200 group-hover:text-[#1D4ED8]"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-5 top-[2px] h-[1.5px] rounded-full bg-gradient-to-r from-transparent via-white to-transparent"
                  />
                  <Headphones className="h-[18px] w-[18px] text-[#1D4ED8] transition-transform duration-200 group-hover:scale-110" />
                  <span className="whitespace-nowrap">Contact Us</span>
                </motion.div>
              </Link>
            </div>
          </div>

          {/* Mobile / Tablet 3D Laptop Showcase */}
          <div className="hero-laptop-enter mx-auto w-full max-w-[480px] aspect-[1536/1024] lg:hidden">
            <HeroLaptop3D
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

export default HeroSection;
