"use client";

import React, { useEffect, useRef } from "react";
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

/* ==================================================
   INTERACTIVE PARTICLE "STR" WATERMARK (JSX)
================================================== */
const StrParticleWatermark = () => {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;

    let particles = [];
    let animationFrameId;
    const mouse = { x: -9999, y: -9999, radius: 75 };

    const buildParticles = () => {
      const rect = container.getBoundingClientRect();
      const width = Math.max(300, Math.floor(rect.width));
      const height = Math.max(110, Math.floor(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Render large bold "STR" text to sample its pixel coordinates
      ctx.clearRect(0, 0, width, height);
      const fontSize = Math.min(width * 0.16, height * 1.05);
      ctx.font = `900 ${fontSize}px system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillStyle = "#ffffff";
      ctx.fillText("STR", width / 2, height * 0.56);

      const imageData = ctx.getImageData(0, 0, width * dpr, height * dpr);
      ctx.clearRect(0, 0, width, height);

      const step = Math.max(4, Math.round(4 * dpr));
      particles = [];

      for (let y = 0; y < imageData.height; y += step) {
        for (let x = 0; x < imageData.width; x += step) {
          const index = (y * imageData.width + x) * 4;
          const alpha = imageData.data[index + 3];

          if (alpha > 128) {
            const px = x / dpr;
            const py = y / dpr;
            // Subtle vertical fade matching the original watermark look
            const verticalFade = Math.max(0.08, 1 - (py / height) * 0.65);

            particles.push({
              x: px,
              y: py,
              originX: px,
              originY: py,
              vx: 0,
              vy: 0,
              size: 1.6,
              baseAlpha: 0.50 * verticalFade,
              activeAlpha: 0.55,
              currentAlpha: 0.50 * verticalFade,
            });
          }
        }
      }
    };

    const animate = () => {
      const rect = container.getBoundingClientRect();
      ctx.clearRect(0, 0, rect.width, rect.height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        const dx = mouse.x - p.x;
        const dy = mouse.y - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        // Scatter & brighten particles near the mouse cursor
        if (dist < mouse.radius && dist > 0) {
          const force = (mouse.radius - dist) / mouse.radius;
          const angle = Math.atan2(dy, dx);
          const push = force * 6.5;
          p.vx -= Math.cos(angle) * push;
          p.vy -= Math.sin(angle) * push;
          p.currentAlpha += (p.activeAlpha - p.currentAlpha) * 0.15;
        } else {
          p.currentAlpha += (p.baseAlpha - p.currentAlpha) * 0.08;
        }

        // Spring pull back to original letter position
        p.vx += (p.originX - p.x) * 0.07;
        p.vy += (p.originY - p.y) * 0.07;

        // Smooth damping
        p.vx *= 0.84;
        p.vy *= 0.84;

        p.x += p.vx;
        p.y += p.vy;

        ctx.fillStyle = `rgba(219, 234, 254, ${p.currentAlpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size / 2, 0, Math.PI * 2);
        ctx.fill();
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    buildParticles();
    animate();

    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };

    const handleMouseLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };

    const handleResize = () => {
      buildParticles();
    };

    canvas.addEventListener("mousemove", handleMouseMove);
    canvas.addEventListener("mouseleave", handleMouseLeave);
    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      canvas.removeEventListener("mousemove", handleMouseMove);
      canvas.removeEventListener("mouseleave", handleMouseLeave);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="relative -mt-4 h-[115px] w-full select-none overflow-hidden sm:h-[145px] lg:h-[175px]"
    >
      <canvas
        ref={canvasRef}
        className="block h-full w-full cursor-crosshair"
      />
    </div>
  );
};

/* ==================================================
   MAIN FOOTER COMPONENT
================================================== */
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

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 pb-2 pt-16 sm:px-7 lg:pt-20">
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
        <div className="grid grid-cols-1 gap-12 border-b border-white/15 py-12 lg:grid-cols-12 lg:gap-10">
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
        <div className="mt-6 flex flex-col items-center justify-between gap-4 text-xs text-blue-100/80 sm:flex-row">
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

      {/* Interactive Particle Giant Watermark */}
      <StrParticleWatermark />
    </footer>
  );
};

export default Footer;