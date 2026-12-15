"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import {
  FiWind,
  FiAward,
  FiMapPin,
  FiArrowUpRight,
  FiLayers,
} from "react-icons/fi";
import AOS from "aos";
import "aos/dist/aos.css";

const muslinHighlights = [
  {
    icon: FiWind,
    label: "Poetic Legacy",
    value: "Celebrated Globally as “Woven Air”",
  },
  {
    icon: FiMapPin,
    label: "Royal Origin",
    value: "Dhaka & Bengal • Mughal Era",
  },
  {
    icon: FiAward,
    label: "Craft Mastery",
    value: "Ultra-Fine Handspun Cotton Weave",
  },
];

const MuslinHistory = () => {
  useEffect(() => {
    AOS.init({ duration: 900, once: true });
  }, []);

  return (
    <section
      id="muslin"
      className="relative overflow-hidden bg-[linear-gradient(180deg,#ffffff_0%,#f4f8ff_100%)] py-16 md:py-24"
    >
      {/* Subtle Ambient Soft-Blue Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-16 h-96 w-96 rounded-full bg-[rgb(0_35_201/5%)] blur-3xl"
      />

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-7">
        {/* Asymmetric 12-Column Editorial Chronicle (Narrative Left, Framed Visual Right) */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* LEFT 6 COLS: Narrative & Heritage Specs */}
          <div className="lg:col-span-6" data-aos="fade-up">
            {/* Chapter Eyebrow */}
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#1658ff]/20 bg-white px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.08em] text-[#0023c9] shadow-[0_2px_10px_rgba(0,35,201,0.05)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[rgb(0_35_201/94%)]" />
              <span>Chapter 03 • Timeless Heritage</span>
            </div>

            {/* Title + Subtitle */}
            <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <h2 className="text-[clamp(2.15rem,3.6vw,3.1rem)] font-extrabold leading-[1.12] tracking-[-0.025em] text-slate-900">
                <span className="bg-[linear-gradient(95deg,rgb(0_35_201/94%)_0%,#1658ff_85%)] bg-clip-text text-transparent">
                  Muslin
                </span>
              </h2>

              <span className="text-sm font-extrabold uppercase tracking-widest text-slate-400">
                / Woven Air of Bengal
              </span>
            </div>

            {/* Editorial Copy */}
            <p className="mt-6 text-[16px] leading-[1.85] text-slate-600 sm:text-[16.5px]">
              <strong className="font-bold text-slate-900">Muslin</strong> is a
              legendary fabric that once brought global fame to Bengal,
              especially during the Mughal period. Woven from the finest
              cotton, it was so light and delicate it was called{" "}
              <strong className="font-semibold text-slate-800">
                &ldquo;woven air.&rdquo;
              </strong>{" "}
              <strong className="font-semibold text-slate-800">
                Dhaka Muslin
              </strong>{" "}
              was treasured by royalty for its softness, transparency, and
              exquisite craftsmanship. Skilled weavers in Bengal, particularly in
              present-day Bangladesh, produced this fabric with great care and
              artistry. Though nearly lost to history, Muslin remains a proud
              symbol of our rich textile heritage. Our trading office is
              committed to honoring and reviving the timeless legacy of Muslin
              for the world to appreciate.
            </p>

            {/* 3 Architectural Heritage Fact Cards */}
            <div className="mt-8 grid grid-cols-1 gap-3.5 sm:grid-cols-3">
              {muslinHighlights.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="rounded-2xl border border-[#1658ff]/15 bg-white p-4 shadow-[0_8px_22px_-12px_rgba(0,35,201,0.1)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#1658ff]/35 hover:shadow-[0_14px_28px_-10px_rgba(0,35,201,0.16)]"
                  >
                    <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[linear-gradient(135deg,rgb(0_35_201/94%)_0%,#1658ff_100%)] text-sm text-white shadow-2xs">
                      <Icon />
                    </span>
                    <p className="mt-3 text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
                      {item.label}
                    </p>
                    <p className="mt-1 text-xs font-bold leading-snug text-slate-900 sm:text-[13px]">
                      {item.value}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* RIGHT 6 COLS: Framed Archival Photography Showcase */}
          <div
            className="lg:col-span-6"
            data-aos="fade-up"
            data-aos-delay="120"
          >
            <div className="relative rounded-[30px] border border-[#1658ff]/15 bg-white p-3.5 shadow-[0_24px_56px_-16px_rgba(3,14,64,0.14)] sm:p-4">
              {/* Oversized Background Chapter Watermark */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-7 right-6 select-none text-7xl font-black leading-none text-[#0023c9]/[0.06]"
              >
                03
              </span>

              <div className="group relative overflow-hidden rounded-[22px]">
                <img
                  src="/img/history/muslin.jpg"
                  alt="Legendary Dhaka Muslin Fine Cotton Fabric from Bengal"
                  className="h-[340px] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] sm:h-[430px]"
                />

                {/* Clean Bottom Gradient Scrim */}
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, transparent 55%, rgba(3, 14, 64, 0.78) 100%)",
                  }}
                />

                {/* Top Floating Royal Heritage Pill */}
                <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#030e3d]/60 px-3.5 py-1.5 text-xs font-bold text-white backdrop-blur-md">
                  <FiLayers className="text-blue-300" />
                  <span>Royal Bengal Textile Heritage</span>
                </div>

                {/* Bottom Archival Caption Bar */}
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3 rounded-2xl border border-white/20 bg-white/15 px-4 py-3 text-white backdrop-blur-md">
                  <div>
                    <p className="text-xs font-extrabold tracking-wide text-white">
                      Dhaka Muslin Revival
                    </p>
                    <p className="mt-0.5 text-[11px] text-blue-100/90">
                      Celebrated across history for featherlight transparency
                    </p>
                  </div>

                  <span className="shrink-0 rounded-full bg-white px-3 py-1 text-[10px] font-black uppercase tracking-wider text-[#0023c9]">
                    Bengal Icon
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Closing Heritage-to-Modern-Sourcing Bridge Banner */}
        <div
          data-aos="fade-up"
          data-aos-delay="140"
          className="mt-20 flex flex-col items-start justify-between gap-6 rounded-[28px] border border-[#1658ff]/15 bg-white p-7 shadow-[0_20px_50px_-18px_rgba(3,14,64,0.1)] sm:p-9 lg:flex-row lg:items-center"
        >
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.1em] text-[#0023c9]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#1658ff]" />
              <span>From Heritage Craft to Modern Global Supply</span>
            </span>

            <h3 className="mt-2 text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">
              Carrying Bengal’s Textile Legacy Forward Into Responsible
              Manufacturing
            </h3>

            <p className="mt-2 text-[14.5px] leading-relaxed text-slate-600">
              Explore how STR Sourcing blends centuries of textile engineering
              passion with audited, sustainable production for global brands.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/products"
              className="group inline-flex shrink-0 items-center gap-2.5 rounded-full bg-[linear-gradient(95deg,rgb(0_35_201/94%)_0%,#1658ff_85%)] py-2.5 pl-5 pr-2.5 text-xs font-bold uppercase tracking-wider text-white no-underline shadow-[0_12px_26px_-6px_rgba(0,35,201,0.36)] transition-all duration-300 hover:-translate-y-0.5"
            >
              <span>Explore Our Collections</span>
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-sm text-[#0023c9] transition-transform duration-300 group-hover:rotate-45">
                <FiArrowUpRight />
              </span>
            </Link>

            <Link
              href="/contact-us"
              className="inline-flex shrink-0 items-center gap-2 rounded-full border border-[#1658ff]/20 bg-[#f6f9ff] px-5 py-3 text-xs font-bold uppercase tracking-wider text-[#0023c9] no-underline transition-colors hover:bg-[#eef4ff]"
            >
              <span>Start a Conversation</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MuslinHistory;