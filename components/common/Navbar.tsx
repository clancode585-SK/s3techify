"use client";

import React, {
  Suspense,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from "framer-motion";
import gsap from "gsap";
import {
  ArrowRight,
  BookOpen,
  Bot,
  Building2,
  ChevronDown,
  Cloud,
  Code2,
  Cpu,
  Globe,
  Home,
  Layers,
  Menu,
  Package,
  PhoneCall,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Stethoscope,
  Users,
  Wrench,
  X,
  type LucideIcon,
} from "lucide-react";

interface DropdownItem {
  label: string;
  description: string;
  href: string;
  icon: LucideIcon;
}

interface NavItem {
  label: string;
  href: string;
  icon: LucideIcon;
  dropdown?: DropdownItem[];
}

const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/", icon: Home },
  { label: "About Us", href: "/about-us", icon: Users },
  {
    label: "Services",
    href: "/services",
    icon: Wrench,
    dropdown: [
      {
        label: "Custom Software & Web",
        description: "Scalable Next.js, web & enterprise platforms",
        href: "/services#software",
        icon: Code2,
      },
      {
        label: "AI & Automation",
        description: "Intelligent agents, workflows & LLM systems",
        href: "/services#ai",
        icon: Bot,
      },
      {
        label: "Cloud & DevOps",
        description: "Resilient cloud architecture & CI/CD pipelines",
        href: "/services#cloud",
        icon: Cloud,
      },
      {
        label: "Product & UI/UX Design",
        description: "High-craft interfaces built for conversion",
        href: "/services#design",
        icon: Sparkles,
      },
    ],
  },
  {
    label: "Products",
    href: "/products",
    icon: Package,
    dropdown: [
      {
        label: "S3 Core Platform",
        description: "Unified business operations & analytics suite",
        href: "/products#core",
        icon: Layers,
      },
      {
        label: "S3 AI Studio",
        description: "Deploy custom copilots across your teams",
        href: "/products#ai-studio",
        icon: Cpu,
      },
      {
        label: "S3 Shield",
        description: "Automated security monitoring & compliance",
        href: "/products#shield",
        icon: ShieldCheck,
      },
    ],
  },
  {
    label: "Industries",
    href: "/industries",
    icon: Building2,
    dropdown: [
      {
        label: "FinTech & Banking",
        description: "Compliant, real-time financial infrastructure",
        href: "/industries#fintech",
        icon: Building2,
      },
      {
        label: "Healthcare & MedTech",
        description: "Connected patient & clinical data systems",
        href: "/industries#healthcare",
        icon: Stethoscope,
      },
      {
        label: "E-Commerce & Retail",
        description: "High-velocity storefronts & omnichannel tech",
        href: "/industries#retail",
        icon: ShoppingBag,
      },
      {
        label: "Global SaaS Enterprises",
        description: "Multi-tenant cloud platforms at global scale",
        href: "/industries#saas",
        icon: Globe,
      },
    ],
  },
  { label: "Blog", href: "/blog", icon: BookOpen },
  { label: "Contact Us", href: "/contact-us", icon: PhoneCall },
];

interface Pill3DProps {
  children: React.ReactNode;
  className?: string;
  tiltStrength?: number;
  scrolled?: boolean;
}

/**
 * Tactile 3D frosted-acrylic pill capsule with cursor-reactive tilt and specular highlight.
 */
function Pill3D({
  children,
  className = "",
  tiltStrength = 4,
  scrolled = false,
}: Pill3DProps) {
  const ref = useRef<HTMLDivElement>(null);
  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const glowX = useMotionValue(50);
  const glowY = useMotionValue(20);
  const glowOpacity = useMotionValue(0);

  const springConfig = { stiffness: 260, damping: 22, mass: 0.6 };
  const rotateX = useSpring(rawRotateX, springConfig);
  const rotateY = useSpring(rawRotateY, springConfig);
  const smoothGlowOpacity = useSpring(glowOpacity, {
    stiffness: 220,
    damping: 26,
  });

  const spotlight = useMotionTemplate`radial-gradient(180px circle at ${glowX}% ${glowY}%, rgba(255,255,255,0.85), rgba(219,234,254,0.28) 45%, transparent 72%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    rawRotateY.set((px - 0.5) * 2 * tiltStrength);
    rawRotateX.set((0.5 - py) * 2 * tiltStrength);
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
    <div style={{ perspective: 1100 }} className="nav-island">
      <motion.div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        className={`relative rounded-full backdrop-blur-2xl transition-shadow duration-300 border border-white/90 bg-[linear-gradient(180deg,rgba(255,255,255,0.96)_0%,rgba(242,247,255,0.88)_58%,rgba(226,238,255,0.92)_100%)] ${
          scrolled
            ? "shadow-[0_18px_38px_-10px_rgba(12,42,115,0.28),0_6px_16px_-4px_rgba(37,99,235,0.16),inset_0_2px_4px_rgba(255,255,255,1),inset_0_-5px_10px_rgba(147,184,248,0.42)]"
            : "shadow-[0_14px_32px_-8px_rgba(15,48,125,0.22),0_4px_12px_-2px_rgba(255,255,255,0.45),inset_0_2px_4px_rgba(255,255,255,1),inset_0_-5px_10px_rgba(156,190,248,0.36)]"
        } ${className}`}
      >
        {/* Top curved 3D glass specular highlight */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-5 top-[2px] h-[1.5px] rounded-full bg-gradient-to-r from-transparent via-white to-transparent opacity-95"
        />
        {/* Outer soft 3D rim reflection */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -inset-[3px] -z-10 rounded-full bg-gradient-to-b from-white/55 via-blue-100/25 to-blue-200/35 blur-[2px]"
        />
        {/* Cursor-reactive 3D glass spotlight */}
        <motion.span
          aria-hidden="true"
          style={{ background: spotlight, opacity: smoothGlowOpacity }}
          className="pointer-events-none absolute inset-0 rounded-full"
        />
        <div
          style={{ transform: "translateZ(10px)" }}
          className="relative z-10"
        >
          {children}
        </div>
      </motion.div>
    </div>
  );
}

/**
 * Renders the exact brand logo from public/images/logo/s3-techify-logo.png inside the 3D brand capsule.
 */
function BrandLogo() {
  return (
    <Link
      href="/"
      aria-label="S3 Techify Home"
      className="group flex items-center justify-center px-5 py-1 focus:outline-none"
    >
      <motion.div
        whileHover={{ scale: 1.06, rotateZ: -1.5 }}
        transition={{ type: "spring", stiffness: 360, damping: 18 }}
        className="flex items-center justify-center drop-shadow-[0_3px_8px_rgba(37,99,235,0.22)]"
      >
        <Image
          src="/images/logo/s3-techify-logo.png"
          alt="S3 Techify Logo"
          width={1519}
          height={1036}
          priority
          className="h-[40px] w-auto select-none object-contain sm:h-[65px]"
        />
      </motion.div>
    </Link>
  );
}

interface DropdownMenuProps {
  items: DropdownItem[];
  onClose: () => void;
}

/**
 * Floating 3D glass dropdown panel for Services, Products, and Industries.
 */
function DropdownPanel({ items, onClose }: DropdownMenuProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12, rotateX: -12, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
      exit={{ opacity: 0, y: 8, rotateX: -8, scale: 0.96 }}
      transition={{ type: "spring", stiffness: 340, damping: 26 }}
      style={{ transformOrigin: "top center", transformStyle: "preserve-3d" }}
      className="absolute left-1/2 top-full z-50 mt-4 w-[310px] -translate-x-1/2 rounded-[26px] border border-white/90 bg-[linear-gradient(180deg,rgba(255,255,255,0.97)_0%,rgba(240,246,255,0.93)_100%)] p-2.5 backdrop-blur-2xl shadow-[0_24px_48px_-12px_rgba(12,42,115,0.26),0_8px_18px_-4px_rgba(37,99,235,0.12),inset_0_2px_4px_rgba(255,255,255,1),inset_0_-6px_12px_rgba(156,190,248,0.32)]"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-6 top-[2px] h-[1.5px] rounded-full bg-gradient-to-r from-transparent via-white to-transparent"
      />
      <div className="flex flex-col gap-1">
        {items.map((subItem) => {
          const Icon = subItem.icon;
          return (
            <Link
              key={subItem.label}
              href={subItem.href}
              onClick={onClose}
              className="group/item flex items-start gap-3 rounded-2xl p-2.5 transition-all duration-200 hover:bg-white/85 hover:shadow-[0_6px_16px_-6px_rgba(37,99,235,0.22),inset_0_1px_2px_rgba(255,255,255,1)]"
            >
              <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[linear-gradient(135deg,#0055FF_0%,#2563EB_48%,#7C3AED_100%)] text-white shadow-[0_6px_14px_-4px_rgba(37,99,235,0.5),inset_0_1.5px_2px_rgba(255,255,255,0.55)] transition-transform duration-200 group-hover/item:-translate-y-0.5 group-hover/item:scale-105">
                <Icon className="h-4 w-4" />
              </span>
              <span className="flex flex-col">
                <span className="text-[13.5px] font-semibold text-[#0B153D] transition-colors group-hover/item:text-[#2563EB]">
                  {subItem.label}
                </span>
                <span className="text-[11.5px] leading-snug text-slate-500">
                  {subItem.description}
                </span>
              </span>
            </Link>
          );
        })}
      </div>
    </motion.div>
  );
}

interface GetStartedButtonProps {
  compact?: boolean;
  onClick?: () => void;
}

/**
 * Signature 3D blue-to-violet glossy CTA pill nested inside a white frosted 3D rim.
 */
function GetStartedButton({ compact = false, onClick }: GetStartedButtonProps) {
  return (
    <Link
      href="/contact-us"
      onClick={onClick}
      className={`group block ${compact ? "w-full" : ""}`}
    >
      <motion.div
        whileHover={{ scale: 1.03, y: -1 }}
        whileTap={{ scale: 0.96, y: 1.5 }}
        transition={{ type: "spring", stiffness: 400, damping: 24 }}
        className={`relative flex items-center justify-center gap-2 overflow-hidden rounded-full bg-[linear-gradient(105deg,#0055FF_0%,#2563EB_40%,#6D28D9_78%,#9333EA_100%)] px-5 py-2.5 text-[14px] font-semibold tracking-[0.01em] text-white shadow-[0_10px_22px_-5px_rgba(67,56,202,0.58),0_2px_6px_rgba(0,85,255,0.3),inset_0_2px_3px_rgba(255,255,255,0.6),inset_0_-4px_8px_rgba(22,8,78,0.48)] ${
          compact ? "w-full py-3" : ""
        }`}
      >
        {/* Top glossy 3D glass arc */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-4 top-[2px] h-[38%] rounded-full bg-gradient-to-b from-white/35 to-transparent"
        />
        {/* GSAP animated specular sweep */}
        <span
          aria-hidden="true"
          className="cta-sheen pointer-events-none absolute inset-y-0 left-0 w-1/2 -skew-x-20 bg-gradient-to-r from-transparent via-white/35 to-transparent"
        />
        <span className="relative z-10 whitespace-nowrap drop-shadow-[0_1px_2px_rgba(0,0,0,0.25)]">
          Get Started
        </span>
        <ArrowRight className="relative z-10 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
      </motion.div>
    </Link>
  );
}

function NavbarView({ activePath }: { activePath: string }) {
  const navContainerRef = useRef<HTMLElement>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);

  const isRouteActive = useCallback(
    (href: string) => {
      if (href === "/") return activePath === "/";
      return activePath === href || activePath.startsWith(`${href}/`);
    },
    [activePath]
  );

  // GSAP 3D entrance choreography and CTA light sweep
  useEffect(() => {
    const root = navContainerRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      gsap.from(".nav-island", {
        y: -26,
        rotationX: 20,
        opacity: 0,
        scale: 0.94,
        duration: 0.78,
        stagger: 0.09,
        ease: "power3.out",
        clearProps: "transform",
      });

      gsap.fromTo(
        ".cta-sheen",
        { xPercent: -160 },
        {
          xPercent: 260,
          duration: 1.35,
          repeat: -1,
          repeatDelay: 3.4,
          ease: "power2.inOut",
        }
      );
    }, root);

    return () => ctx.revert();
  }, []);

  // Scroll listener for subtle 3D depth compression
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus on Escape or outside click
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    };
    const onPointerDown = (e: PointerEvent) => {
      if (
        navContainerRef.current &&
        !navContainerRef.current.contains(e.target as Node)
      ) {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("pointerdown", onPointerDown);
    };
  }, []);

  const handleDropdownEnter = (label: string) => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setOpenDropdown(label);
  };

  const handleDropdownLeave = () => {
    closeTimerRef.current = setTimeout(() => {
      setOpenDropdown(null);
    }, 140);
  };

  return (
    <header
      ref={navContainerRef}
      className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-5 sm:px-6 sm:pt-7 lg:px-8"
    >
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex max-w-[1280px] items-center justify-between gap-2.5 lg:justify-center lg:gap-3.5"
      >
        {/* Left Island: 3D Brand Capsule */}
        <div className="pointer-events-auto shrink-0">
          <Pill3D tiltStrength={5} scrolled={scrolled}>
            <BrandLogo />
          </Pill3D>
        </div>

        {/* Center Island: 3D Navigation Links Capsule (Desktop) */}
        <div className="pointer-events-auto hidden lg:block">
          <Pill3D tiltStrength={2} scrolled={scrolled} className="px-4 py-1.5">
            <ul className="flex items-center gap-1 xl:gap-2">
              {NAV_ITEMS.map((item) => {
                const active = isRouteActive(item.href);
                const hasDropdown = Boolean(item.dropdown?.length);
                const isOpen = openDropdown === item.label;
                const NavIcon = item.icon;

                return (
                  <li
                    key={item.label}
                    className="relative"
                    onMouseEnter={() => {
                      if (hasDropdown) handleDropdownEnter(item.label);
                      else setOpenDropdown(null);
                    }}
                    onMouseLeave={() => {
                      if (hasDropdown) handleDropdownLeave();
                    }}
                  >
                    <div className="relative flex items-center">
                      {/* Popped-out 3D ceramic orb + glossy squircle gem for the active item */}
                      {active && (
                        <motion.div
                          layoutId="navbar-active-3d-orb"
                          transition={{
                            type: "spring",
                            stiffness: 360,
                            damping: 25,
                            mass: 0.75,
                          }}
                          style={{ transformStyle: "preserve-3d" }}
                          className="pointer-events-none absolute -top-[27px] left-1/2 z-20 flex h-[50px] w-[50px] -translate-x-1/2 items-center justify-center rounded-full border border-white bg-[linear-gradient(180deg,#FFFFFF_0%,#F3F6FC_62%,#DCE5F2_100%)] shadow-[0_12px_24px_-6px_rgba(12,42,115,0.28),0_3px_8px_rgba(0,0,0,0.08),inset_0_2px_4px_rgba(255,255,255,1),inset_0_-4px_8px_rgba(148,163,184,0.38)]"
                        >
                          <span
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-x-2.5 top-[2px] h-[30%] rounded-full bg-gradient-to-b from-white via-white/40 to-transparent"
                          />
                          <motion.div
                            key={item.label}
                            initial={{ scale: 0.65, rotateY: -35 }}
                            animate={{ scale: 1, rotateY: 0 }}
                            transition={{
                              type: "spring",
                              stiffness: 420,
                              damping: 22,
                            }}
                            className="relative flex h-[34px] w-[34px] items-center justify-center rounded-[12px] bg-[linear-gradient(135deg,#0055FF_0%,#2563EB_45%,#6D28D9_82%,#9333EA_100%)] text-white shadow-[0_6px_14px_-3px_rgba(37,99,235,0.58),inset_0_2px_3px_rgba(255,255,255,0.65),inset_0_-4px_7px_rgba(20,8,76,0.48)]"
                          >
                            <span
                              aria-hidden="true"
                              className="pointer-events-none absolute inset-x-1.5 top-[2px] h-[35%] rounded-full bg-gradient-to-b from-white/40 to-transparent"
                            />
                            <NavIcon className="relative z-10 h-[17px] w-[17px] stroke-[2.2] drop-shadow-[0_1px_2px_rgba(0,0,0,0.28)]" />
                          </motion.div>
                        </motion.div>
                      )}

                      <Link
                        href={item.href}
                        onClick={(e) => {
                          if (hasDropdown && !isOpen) {
                            e.preventDefault();
                            setOpenDropdown(item.label);
                          } else {
                            setOpenDropdown(null);
                          }
                        }}
                        aria-expanded={hasDropdown ? isOpen : undefined}
                        className="group/nav relative z-10 flex h-[48px] min-w-[66px] xl:min-w-[76px] flex-col items-center justify-end gap-1 rounded-full px-2.5 pb-1 pt-1.5 whitespace-nowrap focus:outline-none"
                      >
                        <span
                          className={`flex h-[20px] items-center justify-center transition-all duration-200 ${
                            active
                              ? "opacity-0 scale-75"
                              : "text-[#5B6B82] group-hover/nav:-translate-y-0.5 group-hover/nav:scale-110 group-hover/nav:text-[#2563EB]"
                          }`}
                        >
                          <NavIcon className="h-[18px] w-[18px] stroke-[1.85]" />
                        </span>

                        <span
                          className={`inline-flex items-center gap-0.5 text-[12px] xl:text-[12.5px] leading-none transition-colors duration-200 ${
                            active
                              ? "font-bold text-[#0B153D]"
                              : "font-medium text-[#5B6B82] group-hover/nav:text-[#0B153D]"
                          }`}
                        >
                          <span>{item.label}</span>
                          {hasDropdown && (
                            <ChevronDown
                              className={`h-3 w-3 stroke-[2.2] transition-transform duration-200 ${
                                isOpen ? "rotate-180 text-[#2563EB]" : ""
                              }`}
                            />
                          )}
                        </span>
                      </Link>
                    </div>

                    <AnimatePresence>
                      {hasDropdown && isOpen && item.dropdown && (
                        <DropdownPanel
                          items={item.dropdown}
                          onClose={() => setOpenDropdown(null)}
                        />
                      )}
                    </AnimatePresence>
                  </li>
                );
              })}
            </ul>
          </Pill3D>
        </div>

        {/* Right Island: 3D Frosted Outer Shell + 3D Glossy Gradient CTA */}
        <div className="pointer-events-auto hidden shrink-0 lg:block">
          <Pill3D
            tiltStrength={5.5}
            scrolled={scrolled}
            className="p-[5px]"
          >
            <GetStartedButton />
          </Pill3D>
        </div>

        {/* Mobile / Tablet 3D Menu Trigger Capsule */}
        <div className="pointer-events-auto lg:hidden">
          <Pill3D tiltStrength={5} scrolled={scrolled} className="p-1.5">
            <motion.button
              type="button"
              whileTap={{ scale: 0.92 }}
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white/75 text-[#0B153D] shadow-[inset_0_1px_2px_rgba(255,255,255,1),0_4px_10px_-4px_rgba(15,48,125,0.2)] transition-colors hover:text-[#2563EB]"
            >
              <AnimatePresence mode="wait" initial={false}>
                {mobileOpen ? (
                  <motion.span
                    key="close"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.16 }}
                  >
                    <X className="h-5 w-5" />
                  </motion.span>
                ) : (
                  <motion.span
                    key="menu"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.16 }}
                  >
                    <Menu className="h-5 w-5" />
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>
          </Pill3D>
        </div>
      </nav>

      {/* Mobile / Tablet 3D Floating Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -14, rotateX: -10, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, rotateX: -8, scale: 0.97 }}
            transition={{ type: "spring", stiffness: 320, damping: 26 }}
            style={{ perspective: 1000, transformOrigin: "top center" }}
            className="pointer-events-auto mx-auto mt-3 max-w-md rounded-[28px] border border-white/90 bg-[linear-gradient(180deg,rgba(255,255,255,0.97)_0%,rgba(239,246,255,0.94)_100%)] p-4 backdrop-blur-2xl shadow-[0_24px_48px_-12px_rgba(12,42,115,0.28),inset_0_2px_4px_rgba(255,255,255,1),inset_0_-6px_12px_rgba(156,190,248,0.34)] lg:hidden"
          >
            <div className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const active = isRouteActive(item.href);
                const hasDropdown = Boolean(item.dropdown?.length);
                const expanded = mobileExpanded === item.label;
                const NavIcon = item.icon;

                return (
                  <div key={item.label} className="flex flex-col">
                    <div className="flex items-center justify-between rounded-2xl px-3 py-2.5 transition-colors hover:bg-white/75">
                      <Link
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className={`flex items-center gap-3 text-[15px] ${
                          active
                            ? "font-bold text-[#0B153D]"
                            : "font-medium text-[#0B153D]"
                        }`}
                      >
                        <span
                          className={`flex h-8 w-8 items-center justify-center rounded-[10px] ${
                            active
                              ? "bg-[linear-gradient(135deg,#0055FF_0%,#2563EB_45%,#6D28D9_82%,#9333EA_100%)] text-white shadow-[0_6px_14px_-3px_rgba(37,99,235,0.5),inset_0_1.5px_2px_rgba(255,255,255,0.6)]"
                              : "bg-blue-50/90 text-[#5B6B82]"
                          }`}
                        >
                          <NavIcon className="h-4 w-4" />
                        </span>
                        <span>{item.label}</span>
                      </Link>
                      {hasDropdown && (
                        <button
                          type="button"
                          onClick={() =>
                            setMobileExpanded(expanded ? null : item.label)
                          }
                          aria-label={`Toggle ${item.label} submenu`}
                          className="flex h-7 w-7 items-center justify-center rounded-full bg-blue-50/80 text-[#0B153D]"
                        >
                          <ChevronDown
                            className={`h-4 w-4 transition-transform duration-200 ${
                              expanded ? "rotate-180 text-[#2563EB]" : ""
                            }`}
                          />
                        </button>
                      )}
                    </div>

                    <AnimatePresence initial={false}>
                      {hasDropdown && expanded && item.dropdown && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.22 }}
                          className="overflow-hidden pl-3"
                        >
                          <div className="my-1 flex flex-col gap-1 border-l-2 border-blue-200/80 pl-3">
                            {item.dropdown.map((sub) => {
                              const Icon = sub.icon;
                              return (
                                <Link
                                  key={sub.label}
                                  href={sub.href}
                                  onClick={() => setMobileOpen(false)}
                                  className="flex items-center gap-2.5 rounded-xl px-2.5 py-2 text-[13.5px] font-medium text-slate-700 hover:bg-white/80 hover:text-[#2563EB]"
                                >
                                  <Icon className="h-4 w-4 text-[#2563EB]" />
                                  <span>{sub.label}</span>
                                </Link>
                              );
                            })}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>

            <div className="mt-4 rounded-full border border-white/90 bg-white/70 p-1.5 shadow-[inset_0_2px_4px_rgba(255,255,255,1),0_8px_20px_-6px_rgba(15,48,125,0.18)]">
              <GetStartedButton compact onClick={() => setMobileOpen(false)} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function NavbarWithRoute() {
  const pathname = usePathname() || "/";
  return <NavbarView activePath={pathname} />;
}

const Navbar = () => {
  return (
    <Suspense fallback={<NavbarView activePath="/" />}>
      <NavbarWithRoute />
    </Suspense>
  );
};

export default Navbar;
