"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Mail, MapPin, Phone } from "lucide-react";

const QUICK_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about-us" },
  { label: "Services", href: "/services" },
  { label: "Portfolio", href: "/products" },
];

const SERVICE_LINKS = [
  { label: "Web Development", href: "/services#web-development" },
  { label: "Mobile App Development", href: "/services#mobile-development" },
  { label: "Cloud Solutions", href: "/services#cloud-solutions" },
  { label: "IT Consulting", href: "/services#it-consulting" },
];

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
      <path d="M13.5 22v-8.8h2.95l.44-3.43H13.5V7.58c0-.99.27-1.67 1.7-1.67h1.81V2.84c-.31-.04-1.39-.14-2.65-.14-2.62 0-4.42 1.6-4.42 4.54v2.53H7v3.43h2.94V22h3.56Z" />
    </svg>
  );
}

function TwitterIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
      <path d="M21.5 6.6a7.7 7.7 0 0 1-2.22.61 3.88 3.88 0 0 0 1.7-2.14 7.74 7.74 0 0 1-2.46.94 3.87 3.87 0 0 0-6.59 3.53 10.98 10.98 0 0 1-7.97-4.04 3.87 3.87 0 0 0 1.2 5.16 3.84 3.84 0 0 1-1.75-.48v.05a3.87 3.87 0 0 0 3.1 3.79 3.9 3.9 0 0 1-1.75.07 3.87 3.87 0 0 0 3.61 2.68A7.76 7.76 0 0 1 2.5 18.1a10.95 10.95 0 0 0 5.93 1.74c7.12 0 11.01-5.9 11.01-11.01 0-.17 0-.34-.01-.5A7.86 7.86 0 0 0 21.5 6.6Z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
      <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.21 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.61V19.5H20.44V13.02Z" />
    </svg>
  );
}

function YouTubeIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
      <path d="M21.58 7.19a2.75 2.75 0 0 0-1.94-1.95C17.93 4.78 12 4.78 12 4.78s-5.93 0-7.64.46A2.75 2.75 0 0 0 2.42 7.2 28.8 28.8 0 0 0 1.96 12a28.8 28.8 0 0 0 .46 4.81 2.75 2.75 0 0 0 1.94 1.95c1.71.46 7.64.46 7.64.46s5.93 0 7.64-.46a2.75 2.75 0 0 0 1.94-1.95A28.8 28.8 0 0 0 22.04 12a28.8 28.8 0 0 0-.46-4.81ZM9.96 15.04V8.96L15.24 12l-5.28 3.04Z" />
    </svg>
  );
}

const SOCIAL_LINKS = [
  { label: "Facebook", href: "https://facebook.com", Icon: FacebookIcon },
  { label: "Twitter", href: "https://twitter.com", Icon: TwitterIcon },
  { label: "LinkedIn", href: "https://linkedin.com", Icon: LinkedInIcon },
  { label: "YouTube", href: "https://youtube.com", Icon: YouTubeIcon },
];

const Footer = () => {
  const footerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = footerRef.current;
    if (!root) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.from(".footer-col-stagger", {
        y: 22,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: root,
          start: "top 88%",
          once: true,
        },
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <footer
      ref={footerRef}
      className="relative w-full overflow-hidden bg-[linear-gradient(90deg,#DCEBFF_0%,#F2F7FF_22%,#F8FBFF_50%,#F2F7FF_78%,#DCEBFF_100%)]"
    >
      {/* Main Footer Content + Bottom Silk Wave Band */}
      <div className="relative py-8 sm:py-16 lg:py-16">
        {/* Flowing Blue-to-Violet Bottom Silk Waves matching reference */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 220"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[140px] w-full sm:h-[175px]"
        >
          <defs>
            <linearGradient
              id="footer-wave-left"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#93C5FD" stopOpacity="0.42" />
              <stop offset="55%" stopColor="#BFDBFE" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#EFF6FF" stopOpacity="0.06" />
            </linearGradient>
            <linearGradient
              id="footer-wave-right"
              x1="0%"
              y1="100%"
              x2="100%"
              y2="0%"
            >
              <stop offset="0%" stopColor="#60A5FA" stopOpacity="0.18" />
              <stop offset="52%" stopColor="#4F46E5" stopOpacity="0.46" />
              <stop offset="100%" stopColor="#9333EA" stopOpacity="0.62" />
            </linearGradient>
            <linearGradient
              id="footer-wave-right-deep"
              x1="0%"
              y1="100%"
              x2="100%"
              y2="0%"
            >
              <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.24" />
              <stop offset="58%" stopColor="#6D28D9" stopOpacity="0.56" />
              <stop offset="100%" stopColor="#A855F7" stopOpacity="0.7" />
            </linearGradient>
          </defs>

          {/* Soft translucent left-to-center silk curve */}
          <path
            d="M 0 95 C 240 130, 560 175, 920 182 C 1140 186, 1310 155, 1440 105 L 1440 220 L 0 220 Z"
            fill="url(#footer-wave-left)"
          />
          <path
            d="M 0 128 C 210 158, 430 198, 760 220 L 0 220 Z"
            fill="rgba(147, 197, 253, 0.34)"
          />

          {/* Right glowing electric-blue to violet wave folds */}
          <path
            d="M 880 220 C 1100 185, 1280 120, 1440 48 L 1440 220 Z"
            fill="url(#footer-wave-right)"
          />
          <path
            d="M 1030 220 C 1200 188, 1330 135, 1440 76 L 1440 220 Z"
            fill="url(#footer-wave-right-deep)"
          />
          <path
            d="M 1180 220 C 1295 198, 1375 162, 1440 124 L 1440 220 Z"
            fill="rgba(255, 255, 255, 0.2)"
          />

          {/* Crisp white specular wave edge */}
          <path
            d="M 0 140 C 320 186, 680 202, 1015 184 C 1190 174, 1335 128, 1440 72"
            fill="none"
            stroke="rgba(255, 255, 255, 0.65)"
            strokeWidth="2"
          />
        </svg>

        <div className="relative z-10 mx-auto max-w-[1280px] ">
          <div className="grid grid-cols-1 gap-9 sm:grid-cols-2 lg:flex lg:items-start lg:justify-between lg:gap-8">
            {/* Brand Column */}
            <div className="footer-col-stagger shrink-0">
              <Link
                href="/"
                aria-label="S3 Techify Home"
                className="group inline-block focus:outline-none"
              >
                <Image
                  src="/images/logo/s3-techify-logo.png"
                  alt="S3 Techify Logo"
                  width={1519}
                  height={1036}
                  className="h-[88px] w-auto select-none object-contain drop-shadow-[0_6px_14px_rgba(37,99,235,0.22)] transition-transform duration-200 group-hover:scale-[1.03] sm:h-[96px]"
                />
              </Link>
            </div>

            {/* Quick Links */}
            <div className="footer-col-stagger">
              <h3 className="text-[14.5px] font-bold text-[#0B153D]">
                Quick Links
              </h3>
              <ul className="mt-3 space-y-2">
                {QUICK_LINKS.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-[15px] font-medium text-[#334155] transition-colors duration-200 hover:text-[#1D4ED8]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div className="footer-col-stagger">
              <h3 className="text-[14.5px] font-bold text-[#0B153D]">
                Services
              </h3>
              <ul className="mt-3 space-y-2">
                {SERVICE_LINKS.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-[15px] font-medium text-[#334155] transition-colors duration-200 hover:text-[#1D4ED8]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Us */}
            <div className="footer-col-stagger">
              <h3 className="text-[14.5px] font-bold text-[#0B153D]">
                Contact Us
              </h3>
              <ul className="mt-3.5 space-y-3 text-[13.5px] font-medium text-[#334155]">
                <li>
                  <a
                    href="mailto:info@S3techify.com"
                    className="group inline-flex items-center gap-2.5 transition-colors duration-200 hover:text-[#1D4ED8]"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-[#1D4ED8] transition-transform duration-200 group-hover:scale-110" />
                    <span className="whitespace-nowrap">info@S3techify.com</span>
                  </a>
                </li>
                <li>
                  <a
                    href="tel:+919876543210"
                    className="group inline-flex items-center gap-2.5 transition-colors duration-200 hover:text-[#1D4ED8]"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-[#1D4ED8] transition-transform duration-200 group-hover:scale-110" />
                    <span className="whitespace-nowrap">+91 98765 43210</span>
                  </a>
                </li>
                <li className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#1D4ED8]" />
                  <span>123 Tech Park, New Delhi, India</span>
                </li>
              </ul>
            </div>

            {/* Social Media 3D Buttons */}
            <div className="footer-col-stagger flex shrink-0 items-start lg:justify-end">
              <div className="flex items-center gap-3">
                {SOCIAL_LINKS.map(({ label, href, Icon }) => (
                  <motion.a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    whileHover={{ y: -3, scale: 1.08 }}
                    whileTap={{ scale: 0.94 }}
                    transition={{ type: "spring", stiffness: 380, damping: 20 }}
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-[linear-gradient(135deg,#0066FF_0%,#1D4ED8_100%)] text-white shadow-[0_10px_20px_-6px_rgba(37,99,235,0.55),inset_0_1.5px_2px_rgba(255,255,255,0.55),inset_0_-3px_6px_rgba(15,23,80,0.35)]"
                  >
                    <Icon />
                  </motion.a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Copyright & Legal Bar */}
      <div className="relative z-10 border-t border-blue-100/80 bg-[#F8FBFF]/92 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1280px] flex-col items-center justify-between gap-2 px-4 py-4 text-[13px] font-medium text-[#334155] sm:flex-row sm:px-6 lg:px-10">
          <p>© 2026 S3Techify. All rights reserved.</p>
          <div className="flex items-center gap-2.5">
            <Link
              href="/privacy-policy"
              className="transition-colors duration-200 hover:text-[#1D4ED8]"
            >
              Privacy Policy
            </Link>
            <span className="text-slate-400">|</span>
            <Link
              href="/terms-of-service"
              className="transition-colors duration-200 hover:text-[#1D4ED8]"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
