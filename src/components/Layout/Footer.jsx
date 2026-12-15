"use client";

import React from "react";
import Link from "next/link";
import { FaFacebookF, FaXTwitter, FaLinkedinIn } from "react-icons/fa6";
import {
  FiArrowUp,
  FiArrowUpRight,
  FiMail,
  FiMapPin,
  FiPhone,
  FiGlobe,
} from "react-icons/fi";

const socialLinks = [
  { href: "https://www.facebook.com", icon: FaFacebookF, label: "Facebook" },
  { href: "https://www.twitter.com", icon: FaXTwitter, label: "Twitter" },
  { href: "https://www.linkedin.com", icon: FaLinkedinIn, label: "LinkedIn" },
];

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/we", label: "About Us" },
  { href: "/story-history", label: "Story & History" },
  { href: "/responsibilities", label: "Responsibilities" },
  { href: "/products", label: "Products" },
  { href: "/csr", label: "CSR" },
  { href: "/news", label: "News & Events" },
  { href: "/contact-us", label: "Contact Us" },
];

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <footer className="relative overflow-hidden bg-[linear-gradient(160deg,rgb(0_35_201/94%)_0%,#00147a_100%)] text-white backdrop-blur-md">
      {/* Top Luminous Accent Hairline */}
      <div
        aria-hidden="true"
        className="h-[3px] w-full bg-[linear-gradient(90deg,transparent_0%,rgba(255,255,255,0.6)_50%,transparent_100%)]"
      />

      {/* Subtle Ambient Light & Deep Shadow Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/4 h-96 w-96 rounded-full bg-[#1658ff]/35 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-10 h-80 w-80 rounded-full bg-[#020b3b]/60 blur-[110px]"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 pb-10 pt-16 sm:px-7 lg:pt-20">
        {/* Top Editorial CTA Row */}
        <div className="flex flex-col items-start justify-between gap-8 border-b border-white/15 pb-14 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-blue-100 backdrop-blur-sm">
              <FiGlobe className="text-sm text-white" />
              <span>Global Apparel &amp; Textile Sourcing</span>
            </div>

            <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl lg:text-[2.65rem]">
              Let’s build your next{" "}
              <span className="bg-[linear-gradient(90deg,#ffffff_0%,#bfdbfe_100%)] bg-clip-text text-transparent">
                collection together.
              </span>
            </h2>

            <p className="mt-3 text-sm leading-relaxed text-blue-100/85 sm:text-base">
              Flexible MOQs starting from 500 units, internationally audited
              facilities, and end-to-end merchandising visibility.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="/contact-us"
              className="group inline-flex items-center gap-3 rounded-full bg-white py-2.5 pl-6 pr-2.5 text-sm font-bold text-[#0023c9] no-underline shadow-[0_12px_30px_-6px_rgba(2,11,59,0.45)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-blue-50"
            >
              <span>Start a Sourcing Inquiry</span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[linear-gradient(135deg,rgb(0_35_201/94%)_0%,#1658ff_100%)] text-white transition-transform duration-300 group-hover:rotate-45">
                <FiArrowUpRight className="text-base" />
              </span>
            </Link>

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Scroll back to top"
              className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-white hover:bg-white hover:text-[#0023c9]"
            >
              <FiArrowUp className="text-lg" />
            </button>
          </div>
        </div>

        {/* Main 3-Column Dark Grid */}
        <div className="grid grid-cols-1 gap-12 border-b border-white/15 py-14 lg:grid-cols-12 lg:gap-10">
          {/* Column 1: Brand Identity & S-T-R Values (5 Cols) */}
          <div className="lg:col-span-5">
            <Link
              href="/"
              aria-label="STR Sourcing Home"
              className="inline-block transition-opacity duration-200 hover:opacity-90"
            >
              <img
                src="/img/logo-white.png"
                alt="STR Logo"
                className="h-auto w-[124px] object-contain"
              />
            </Link>

            <p className="mt-5 max-w-md text-[14.5px] leading-[1.78] text-blue-100/85">
              At STR Sourcing, we are a global sourcing and export company built
              on three core values:{" "}
              <strong className="font-semibold text-white">Sustainability</strong>
              , <strong className="font-semibold text-white">Trustworthy</strong>
              , and{" "}
              <strong className="font-semibold text-white">Responsibility</strong>
              . Delivering world-class products with integrity, transparency, and
              long-term impact.
            </p>

            {/* Social Links */}
            <div className="mt-6 flex items-center gap-3">
              {socialLinks.map((link) => {
                const Icon = link.icon;
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={link.label}
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/25 bg-white/10 text-sm text-white transition-all duration-200 hover:-translate-y-0.5 hover:border-white hover:bg-white hover:text-[#0023c9] hover:shadow-[0_8px_20px_-4px_rgba(2,11,59,0.45)]"
                  >
                    <Icon />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Column 2: Quick Menu (3 Cols) */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-extrabold uppercase tracking-[0.14em] text-blue-200">
              Quick Menu
            </h4>

            <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3 lg:grid-cols-1">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="group inline-flex items-center gap-2.5 text-[14.5px] font-medium text-blue-100/90 no-underline transition-colors duration-200 hover:text-white"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-blue-300/60 transition-all duration-200 group-hover:w-3 group-hover:bg-white" />
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Head Office Frosted Glass Panel (4 Cols) */}
          <div className="lg:col-span-4">
            <h4 className="text-xs font-extrabold uppercase tracking-[0.14em] text-blue-200">
              Head Office
            </h4>

            <div className="mt-5 space-y-4 rounded-[22px] border border-white/20 bg-[#020c45]/45 p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-md">
              {/* Address */}
              <div className="flex items-start gap-3.5 text-sm leading-relaxed text-blue-50">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-white">
                  <FiMapPin className="text-base" />
                </span>
                <span>
                  House: 1/B, Road: 10, Nikunja 2, Khilket,
                  <br />
                  Dhaka-1229, Bangladesh
                </span>
              </div>

              {/* Phones */}
              <div className="flex items-start gap-3.5 text-sm leading-relaxed text-blue-50">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-white">
                  <FiPhone className="text-base" />
                </span>
                <div className="flex flex-col">
                  <a
                    href="tel:+8801672916863"
                    className="text-blue-50 no-underline transition-colors hover:text-white hover:underline"
                  >
                    +880 1672916863
                  </a>
                  <a
                    href="tel:+8801787794547"
                    className="text-blue-50 no-underline transition-colors hover:text-white hover:underline"
                  >
                    +880 1787794547
                  </a>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-center gap-3.5 text-sm text-blue-50">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-white">
                  <FiMail className="text-base" />
                </span>
                <a
                  href="mailto:info@strsourcing.com"
                  className="font-semibold text-white no-underline transition-colors hover:text-blue-200 hover:underline"
                >
                  info@strsourcing.com
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & S-T-R Strip */}
        <div className="mt-8 flex flex-col items-center justify-between gap-4 text-xs text-blue-100/80 sm:flex-row">
          <p>© {currentYear} STR Sourcing. All rights reserved.</p>

          <div className="flex flex-wrap items-center justify-center gap-2 font-semibold tracking-wide text-white">
            <span className="inline-flex h-5 w-5 items-center justify-center rounded bg-white text-[11px] font-extrabold text-[#0023c9]">
              S
            </span>
            <span>Sustainability</span>
            <span className="text-white/40">•</span>
            <span className="inline-flex h-5 w-5 items-center justify-center rounded bg-white text-[11px] font-extrabold text-[#0023c9]">
              T
            </span>
            <span>Trustworthy</span>
            <span className="text-white/40">•</span>
            <span className="inline-flex h-5 w-5 items-center justify-center rounded bg-white text-[11px] font-extrabold text-[#0023c9]">
              R
            </span>
            <span>Responsibility</span>
          </div>
        </div>
      </div>

      {/* Subtle Giant Watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none overflow-hidden text-center leading-none"
      >
        <span className="block translate-y-4 bg-gradient-to-b from-white/[0.08] to-transparent bg-clip-text text-[14vw] font-black tracking-tighter text-transparent">
          STR
        </span>
      </div>
    </footer>
  );
};

export default Footer;