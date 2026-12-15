"use client";

import React, { useEffect } from "react";
import { FiSun, FiGlobe, FiRefreshCw, FiUsers } from "react-icons/fi";
import AOS from "aos";
import "aos/dist/aos.css";

const juteHighlights = [
  {
    icon: FiSun,
    label: "Heritage Identity",
    value: "The Golden Fiber of Bengal",
  },
  {
    icon: FiRefreshCw,
    label: "Eco Advantage",
    value: "100% Biodegradable Plastic Alternative",
  },
  {
    icon: FiUsers,
    label: "Rural Impact",
    value: "Millions of Farmers & Mill Artisans",
  },
];

const JuteHistory = () => {
  useEffect(() => {
    AOS.init({ duration: 900, once: true });
  }, []);

  return (
    <section
      id="jute"
      className="relative overflow-hidden bg-[linear-gradient(180deg,#ffffff_0%,#f4f8ff_50%,#ffffff_100%)] py-16 md:py-24"
    >
      {/* Subtle Ambient Soft-Blue Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-16 h-96 w-96 rounded-full bg-[rgb(0_35_201/5%)] blur-3xl"
      />

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-7">
        {/* Alternating 12-Column Editorial Chronicle (Image Left, Narrative Right on Desktop) */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* LEFT 6 COLS: Framed Natural Fiber Photography Showcase */}
          <div
            className="order-2 lg:order-1 lg:col-span-6"
            data-aos="fade-up"
          >
            <div className="relative rounded-[30px] border border-[#1658ff]/15 bg-white p-3.5 shadow-[0_24px_56px_-16px_rgba(3,14,64,0.14)] sm:p-4">
              {/* Oversized Background Chapter Watermark */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-7 left-6 select-none text-7xl font-black leading-none text-[#0023c9]/[0.06]"
              >
                02
              </span>

              <div className="group relative overflow-hidden rounded-[22px]">
                <img
                  src="/img/history/jute.jpg"
                  alt="Golden Jute Fiber Cultivation and Craft in Bangladesh"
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

                {/* Top Floating Global Export Pill */}
                <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#030e3d]/60 px-3.5 py-1.5 text-xs font-bold text-white backdrop-blur-md">
                  <FiGlobe className="text-blue-300" />
                  <span>Global Sustainable Fiber Export</span>
                </div>

                {/* Bottom Archival Caption Bar */}
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3 rounded-2xl border border-white/20 bg-white/15 px-4 py-3 text-white backdrop-blur-md">
                  <div>
                    <p className="text-xs font-extrabold tracking-wide text-white">
                      Sonali Aash — The Golden Fiber
                    </p>
                    <p className="mt-0.5 text-[11px] text-blue-100/90">
                      Bags, ropes, carpets &amp; contemporary eco-textiles
                    </p>
                  </div>

                  <span className="shrink-0 rounded-full bg-white px-3 py-1 text-[10px] font-black uppercase tracking-wider text-[#0023c9]">
                    Eco-Certified
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT 6 COLS: Narrative & Heritage Specs */}
          <div
            className="order-1 lg:order-2 lg:col-span-6"
            data-aos="fade-up"
            data-aos-delay="120"
          >
            {/* Chapter Eyebrow */}
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#1658ff]/20 bg-white px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.08em] text-[#0023c9] shadow-[0_2px_10px_rgba(0,35,201,0.05)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[rgb(0_35_201/94%)]" />
              <span>Chapter 02 • Sustainable Legacy</span>
            </div>

            {/* Title + Subtitle */}
            <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <h2 className="text-[clamp(2.15rem,3.6vw,3.1rem)] font-extrabold leading-[1.12] tracking-[-0.025em] text-slate-900">
                <span className="bg-[linear-gradient(95deg,rgb(0_35_201/94%)_0%,#1658ff_85%)] bg-clip-text text-transparent">
                  Jute
                </span>
              </h2>

              <span className="text-sm font-extrabold uppercase tracking-widest text-slate-400">
                / The Golden Fiber
              </span>
            </div>

            {/* Editorial Copy */}
            <p className="mt-6 text-[16px] leading-[1.85] text-slate-600 sm:text-[16.5px]">
              <strong className="font-bold text-slate-900">Jute</strong>, known
              as the{" "}
              <strong className="font-semibold text-slate-800">
                &ldquo;Golden Fiber,&rdquo;
              </strong>{" "}
              is a vital crop in Bangladesh, playing a key role in the economy
              and rural livelihoods. The country is one of the largest
              producers and exporters of jute and jute products, including bags,
              ropes, and carpets. Millions of farmers grow jute, and many work
              in jute mills and factories. It contributes significantly to export
              earnings and offers an{" "}
              <strong className="font-semibold text-slate-800">
                eco-friendly alternative to plastic
              </strong>
              . With growing global demand for sustainable products,
              Bangladesh’s jute industry is gaining renewed importance.
              Historically and economically, jute remains a symbol of national
              pride and a pillar of rural development.
            </p>

            {/* 3 Architectural Heritage Fact Cards */}
            <div className="mt-8 grid grid-cols-1 gap-3.5 sm:grid-cols-3">
              {juteHighlights.map((item) => {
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
        </div>
      </div>
    </section>
  );
};

export default JuteHistory;