"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import {
  FiChevronRight,
  FiShield,
  FiHeart,
  FiClock,
  FiCheckCircle,
} from "react-icons/fi";
import AOS from "aos";
import "aos/dist/aos.css";

const responsibilityPillars = [
  {
    number: "01",
    icon: FiCheckCircle,
    title: "Quality Sourcing",
    subtitle: "Strict inline & final AQL inspection across audited mills",
  },
  {
    number: "02",
    icon: FiHeart,
    title: "Ethical Practices",
    subtitle: "Worker safety, fair labor standards & eco-conscious production",
  },
  {
    number: "03",
    icon: FiClock,
    title: "Timely Client Support",
    subtitle: "Transparent milestone tracking & on-schedule global delivery",
  },
];

const ResponsiblitiesBanner = () => {
  useEffect(() => {
    AOS.init({ duration: 900, once: true });
  }, []);

  return (
    <section className="relative overflow-hidden bg-[linear-gradient(180deg,#eaf1ff_0%,#f7faff_56%,#ffffff_100%)] pb-16 pt-28 md:pb-24 md:pt-36">
      {/* Soft Ambient Pastel Cobalt & Sky Washes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-8 h-[440px] w-[680px] -translate-x-1/2 rounded-full bg-[rgb(0_35_201/7%)] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-24 h-80 w-80 rounded-full bg-[#38bdf8]/12 blur-3xl"
      />

      {/* Delicate Architectural Hairline Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-55"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0, 35, 201, 0.038) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 35, 201, 0.038) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage:
            "radial-gradient(circle at 50% 30%, black 20%, transparent 80%)",
          WebkitMaskImage:
            "radial-gradient(circle at 50% 30%, black 20%, transparent 80%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-7">
        {/* Centered Editorial Monument */}
        <div className="mx-auto max-w-3xl text-center" data-aos="fade-up">
          {/* Breadcrumb Pill */}
          <nav
            aria-label="Breadcrumb"
            className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#1658ff]/15 bg-white/85 px-4 py-1.5 text-xs font-semibold text-slate-500 shadow-[0_4px_14px_-4px_rgba(0,35,201,0.08)] backdrop-blur-md"
          >
            <Link
              href="/"
              className="text-slate-500 no-underline transition-colors hover:text-[#0023c9]"
            >
              Home
            </Link>
            <FiChevronRight className="text-slate-400" />
            <span className="font-bold text-[#0023c9]">Responsibilities</span>
          </nav>

          {/* Main Title */}
          <h1 className="text-[clamp(2.45rem,4.7vw,4rem)] font-extrabold leading-[1.08] tracking-[-0.03em] text-slate-900">
            Our{" "}
            <span className="bg-[linear-gradient(95deg,rgb(0_35_201/94%)_0%,#1658ff_85%)] bg-clip-text text-transparent">
              Responsibilities
            </span>
          </h1>

          {/* Core Tagline */}
          <p className="mt-5 text-xl font-semibold leading-[1.48] text-slate-800 sm:text-2xl">
            We ensure quality sourcing, ethical practices, and timely client
            support.
          </p>

          {/* Supporting Narrative */}
          <p className="mx-auto mt-3.5 max-w-2xl text-[15.5px] leading-[1.75] text-slate-600">
            Accountability is embedded into every order we manage—from factory
            compliance audits and worker welfare to sustainable raw materials
            and dependable global logistics.
          </p>

          {/* Subtle Metadata Chips */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3 text-xs font-bold text-slate-600">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#1658ff]/15 bg-white/80 px-3.5 py-1.5 backdrop-blur-sm">
              <FiShield className="text-sm text-[#0023c9]" />
              <span>Audited Factory Compliance</span>
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#1658ff]/15 bg-white/80 px-3.5 py-1.5 backdrop-blur-sm">
              <FiHeart className="text-sm text-[#1658ff]" />
              <span>Human &amp; Environmental Care</span>
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#1658ff]/15 bg-white/80 px-3.5 py-1.5 backdrop-blur-sm">
              <FiClock className="text-sm text-[#0023c9]" />
              <span>End-to-End Accountability</span>
            </span>
          </div>
        </div>

        {/* Full-Width Horizontal 3-Chamber Commitment Dock */}
        <div
          data-aos="fade-up"
          data-aos-delay="140"
          className="mx-auto mt-12 max-w-5xl overflow-hidden rounded-[28px] border border-[#1658ff]/15 bg-white/85 shadow-[0_24px_54px_-18px_rgba(0,35,201,0.12)] backdrop-blur-xl md:mt-14"
        >
          <div className="grid grid-cols-1 divide-y divide-[#1658ff]/10 md:grid-cols-3 md:divide-x md:divide-y-0">
            {responsibilityPillars.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.number}
                  className="group flex items-start gap-4 p-6 transition-colors duration-300 hover:bg-[#f6f9ff]/80 sm:p-7"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,rgb(0_35_201/94%)_0%,#1658ff_100%)] text-base text-white shadow-[0_10px_22px_-6px_rgba(0,35,201,0.38)] transition-transform duration-300 group-hover:scale-105">
                    <Icon />
                  </span>

                  <div>
                    <h2 className="text-base font-extrabold tracking-tight text-slate-900">
                      {item.title}
                    </h2>
                    <p className="mt-1 text-[13.5px] leading-relaxed text-slate-600">
                      {item.subtitle}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ResponsiblitiesBanner;