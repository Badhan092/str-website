"use client";

import React, { useState, useEffect } from "react";
import { FiArrowUpRight, FiCheckCircle } from "react-icons/fi";
import AOS from "aos";
import "aos/dist/aos.css";

const pillars = [
  {
    id: "tab1",
    number: "01",
    letter: "S",
    title: "Sustainability",
    tagline: "Eco-Conscious Manufacturing",
    image: "/img/banner/sustainable.jpg",
    highlights: [
      "Low-impact dyes & sustainable raw materials",
      "Waste & energy conservation processes",
      "Continuous carbon footprint reduction",
    ],
    content:
      "We are committed to eco-friendly processes that reduce waste and conserve energy. " +
      "Our production prioritizes low-impact dyes and sustainable raw materials, continuously " +
      "innovating to lower our carbon footprint across daily operations.",
  },
  {
    id: "tab2",
    number: "02",
    letter: "T",
    title: "Trustworthy",
    tagline: "Transparent Global Partnerships",
    image: "/img/banner/trustworthy.jpg",
    highlights: [
      "End-to-end supply chain transparency",
      "Consistent, honest communication",
      "Dependable long-term commitment",
    ],
    content:
      "Trust is at the heart of every partnership we build. We maintain full transparency " +
      "across sourcing, production, and delivery—giving you a dependable partner you can " +
      "count on every step of the way.",
  },
  {
    id: "tab3",
    number: "03",
    letter: "R",
    title: "Responsibility",
    tagline: "Precision & Quality Assurance",
    image: "/img/banner/responsibility.jpg",
    highlights: [
      "Strict batch-level quality control",
      "Accurate, on-schedule global delivery",
      "Uncompromising product excellence",
    ],
    content:
      "Responsibility defines our operations—from timely delivery to product excellence. " +
      "We uphold strict quality control measures across every production batch so you're " +
      "assured of dependable results without compromise.",
  },
];

const STRTab = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    AOS.init({ duration: 900, once: true });
  }, []);

  return (
    <section className="relative overflow-hidden border-t border-[#1658ff]/10 bg-[linear-gradient(180deg,#f6f9ff_0%,#ffffff_100%)] py-16 md:py-24">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-7">
        {/* Centered Editorial Header */}
        <div
          className="mx-auto mb-12 max-w-2xl text-center md:mb-14"
          data-aos="fade-up"
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#1658ff]/20 bg-white px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-[#0023c9] shadow-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-[rgb(0_35_201/94%)]" />
            <span>What STR Stands For</span>
          </div>

          <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-[2.75rem]">
            Driven by{" "}
            <span className="bg-[linear-gradient(90deg,rgb(0_35_201/94%)_0%,#1658ff_85%)] bg-clip-text text-transparent">
              Core Principles
            </span>
          </h2>

          <p className="mt-3.5 text-[15.5px] leading-relaxed text-slate-600">
            Explore how Sustainability, Trust, and Responsibility anchor every
            stage of our global sourcing process.
          </p>
        </div>

        {/* Interactive Horizontal Expanding Panels */}
        <div
          role="tablist"
          aria-label="STR Core Principles"
          data-aos="fade-up"
          data-aos-delay="120"
          className="flex flex-col gap-4 lg:h-[510px] lg:flex-row lg:items-stretch"
        >
          {pillars.map((pillar, index) => {
            const isActive = activeIndex === index;

            return (
              <div
                key={pillar.id}
                role="tab"
                tabIndex={0}
                aria-selected={isActive}
                onClick={() => setActiveIndex(index)}
                onMouseEnter={() => setActiveIndex(index)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActiveIndex(index);
                  }
                }}
                className={`group relative cursor-pointer select-none overflow-hidden rounded-[28px] transition-all duration-500 ease-out ${
                  isActive
                    ? "min-h-[440px]  border-[#1658ff]/35 bg-[#090d1a] shadow-[0_30px_64px_-15px_rgba(0,35,201,0.32)] lg:min-h-0 lg:flex-[3.4]"
                    : "min-h-[96px] border border-white/25 bg-[linear-gradient(155deg,#030e3d_0%,rgb(0_35_201/94%)_58%,#1658ff_100%)] shadow-[0_18px_40px_-14px_rgba(0,35,201,0.32)] hover:border-white/50 lg:min-h-0 lg:flex-1 lg:hover:flex-[1.12]"
                }`}
              >
                {/* Background Image: Full Natural Clarity on Active, Subtle Texture on Collapsed */}
                <img
                  src={pillar.image}
                  alt={pillar.title}
                  className={`absolute inset-0 z-[1] h-full w-full object-cover transition-all duration-700 ease-out ${
                    isActive
                      ? "scale-[1.03] opacity-100"
                      : "scale-100 opacity-20 mix-blend-luminosity group-hover:scale-105 group-hover:opacity-30"
                  }`}
                />

                {/* Active Panel: Clean Neutral Obsidian Vignette (Preserves Natural Photo Colors) */}
                {isActive && (
                  <div
                    className="absolute inset-0 z-[2] transition-opacity duration-500"
                    style={{
                      background:
                        "linear-gradient(180deg, rgba(9, 13, 26, 0.18) 0%, rgba(9, 13, 26, 0.36) 42%, rgba(7, 11, 24, 0.93) 100%)",
                    }}
                  />
                )}

                {/* Active Bottom Signature Cobalt-to-Ice Accent Bar */}
                {isActive && (
                  <div
                    aria-hidden="true"
                    className="absolute bottom-0 left-0 right-0 z-[5] h-1.5 bg-[linear-gradient(90deg,rgb(0_35_201/94%)_0%,#1658ff_55%,#93c5fd_100%)]"
                  />
                )}

                {/* COLLAPSED PANEL VIEW (Signature Cobalt Brand Pillars) */}
                <div
                  className={`relative z-[3] flex h-full w-full items-center justify-between px-6 py-5 text-white transition-opacity duration-200 lg:flex-col lg:px-5 lg:py-7 ${
                    isActive
                      ? "pointer-events-none hidden opacity-0"
                      : "opacity-100"
                  }`}
                >
                  {/* Top Bar (Desktop) / Right Arrow (Mobile) */}
                  <div className="order-3 flex items-center justify-between lg:order-1 lg:w-full">
                    <span className="hidden rounded-full border border-white/25 bg-white/10 px-3 py-1 text-xs font-extrabold tracking-wider text-white backdrop-blur-md lg:inline-flex">
                      {pillar.number}
                    </span>

                    <span
                      aria-hidden="true"
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-white/30 bg-white/10 text-base text-white backdrop-blur-md transition-all duration-300 group-hover:rotate-45 group-hover:bg-white group-hover:text-[#0023c9]"
                    >
                      <FiArrowUpRight />
                    </span>
                  </div>

                  {/* Center Monogram & Vertical/Horizontal Title */}
                  <div className="order-1 flex items-center gap-3.5 lg:order-2 lg:flex-col lg:gap-3.5 lg:text-center">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-xl font-black text-[#0023c9] shadow-[0_12px_26px_rgba(3,14,64,0.35)] transition-transform duration-300 group-hover:scale-105 lg:h-14 lg:w-14 lg:text-2xl">
                      {pillar.letter}
                    </div>
                    <span className="text-base font-extrabold tracking-tight text-white lg:text-[17px]">
                      {pillar.title}
                    </span>
                  </div>

                  {/* Bottom Hint */}
                  <span className="order-2 hidden text-[11px] font-bold uppercase tracking-widest text-blue-200/90 lg:order-3 lg:inline-block">
                    Explore
                  </span>
                </div>

                {/* EXPANDED ACTIVE PANEL VIEW */}
                <div
                  className={`relative z-[4] flex h-full w-full flex-col justify-between p-6 text-white transition-all duration-500 sm:p-8 lg:p-10 ${
                    isActive
                      ? "translate-y-0 opacity-100"
                      : "pointer-events-none hidden translate-y-3 opacity-0"
                  }`}
                >
                  {/* Top Row: Frosted Cobalt Tagline Pill + Number */}
                  <div className="flex items-center justify-between gap-4">
                    <div className="inline-flex items-center gap-2.5 rounded-full border border-white/25 bg-black/40 py-1.5 pl-2 pr-4 text-xs font-semibold text-white backdrop-blur-md">
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[linear-gradient(135deg,rgb(0_35_201/94%)_0%,#1658ff_100%)] text-xs font-black text-white shadow-xs">
                        {pillar.letter}
                      </span>
                      <span>{pillar.tagline}</span>
                    </div>

                    <span className="rounded-full border border-white/25 bg-black/40 px-4 py-1.5 text-sm font-extrabold tracking-wider text-white backdrop-blur-md">
                      {pillar.number}
                    </span>
                  </div>

                  {/* Bottom Editorial Content */}
                  <div className="mt-10 max-w-2xl lg:mt-0">
                    <div className="mb-2 flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-[#60a5fa] shadow-[0_0_8px_#60a5fa]" />
                      <span className="text-xs font-bold uppercase tracking-widest text-[#93c5fd]">
                        Core Pillar {pillar.number}
                      </span>
                    </div>

                    <h3 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                      {pillar.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-slate-200 sm:text-[15.5px] sm:leading-[1.72]">
                      {pillar.content}
                    </p>

                    {/* Unified Frosted Highlight Chips */}
                    <div className="mt-6 flex flex-wrap gap-2.5">
                      {pillar.highlights.map((item) => (
                        <div
                          key={item}
                          className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/12 px-3.5 py-1.5 text-xs font-semibold text-white backdrop-blur-md"
                        >
                          <FiCheckCircle className="shrink-0 text-sm text-[#93c5fd]" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default STRTab;