"use client";

import React, { useEffect } from "react";
import { FiAward, FiFeather, FiMapPin, FiClock } from "react-icons/fi";
import AOS from "aos";
import "aos/dist/aos.css";

const jamdaniHighlights = [
  {
    icon: FiAward,
    label: "Global Recognition",
    value: "UNESCO Intangible Cultural Heritage",
  },
  {
    icon: FiMapPin,
    label: "Historic Origin",
    value: "Dhaka Region • Mughal Era",
  },
  {
    icon: FiClock,
    label: "Artisanal Craft",
    value: "Weeks of Handloom Weaving",
  },
];

const JamdaniHistory = () => {
  useEffect(() => {
    AOS.init({ duration: 900, once: true });
  }, []);

  return (
    <section
      id="jamdani"
      className="relative overflow-hidden bg-white py-16 md:py-24"
    >
      {/* Subtle Ambient Soft-Blue Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-16 h-96 w-96 rounded-full bg-[rgb(0_35_201/5%)] blur-3xl"
      />

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-7">
        {/* Asymmetric 12-Column Editorial Chronicle */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* LEFT 6 COLS: Narrative & Heritage Specs */}
          <div className="lg:col-span-6" data-aos="fade-up">
            {/* Chapter Eyebrow */}
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#1658ff]/20 bg-[#f6f9ff] px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.08em] text-[#0023c9]">
              <span className="h-1.5 w-1.5 rounded-full bg-[rgb(0_35_201/94%)]" />
              <span>Chapter 01 • Living Heritage</span>
            </div>

            {/* Title + Oversized Index */}
            <div className="flex items-baseline gap-4">
              <h2 className="text-[clamp(2.15rem,3.6vw,3.1rem)] font-extrabold leading-[1.12] tracking-[-0.025em] text-slate-900">
                <span className="bg-[linear-gradient(95deg,rgb(0_35_201/94%)_0%,#1658ff_85%)] bg-clip-text text-transparent">
                  Jamdani
                </span>
              </h2>

              <span className="text-sm font-extrabold uppercase tracking-widest text-slate-400">
                / Handloom Artistry
              </span>
            </div>

            {/* Editorial Copy */}
            <p className="mt-6 text-[16px] leading-[1.85] text-slate-600 sm:text-[16.5px]">
              <strong className="font-bold text-slate-900">Jamdani</strong> is a
              traditional handwoven fabric that reflects the rich heritage of
              Bangladesh. Originating in the Mughal era, Jamdani is renowned for
              its intricate motifs and delicate craftsmanship, especially in the{" "}
              <strong className="font-semibold text-slate-800">
                Dhaka region
              </strong>
              . Made from fine cotton, each piece is a work of art, taking weeks
              to weave by skilled artisans. Recognized by{" "}
              <strong className="font-semibold text-slate-800">
                UNESCO as an Intangible Cultural Heritage
              </strong>
              , Jamdani symbolizes elegance, cultural pride, and the enduring
              legacy of Bangladeshi textile artistry. At our trading office, we
              celebrate this timeless tradition and aim to share its beauty with
              the world.
            </p>

            {/* 3 Architectural Heritage Fact Cards */}
            <div className="mt-8 grid grid-cols-1 gap-3.5 sm:grid-cols-3">
              {jamdaniHighlights.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="rounded-2xl border border-[#1658ff]/15 bg-[#f7faff] p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#1658ff]/35 hover:bg-white hover:shadow-[0_12px_26px_-10px_rgba(0,35,201,0.14)]"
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
            <div className="relative rounded-[30px] border border-[#1658ff]/15 bg-[#f6f9ff] p-3.5 shadow-[0_24px_56px_-16px_rgba(3,14,64,0.14)] sm:p-4">
              {/* Oversized Background Chapter Watermark */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-7 right-6 select-none text-7xl font-black leading-none text-[#0023c9]/[0.06]"
              >
                01
              </span>

              <div className="group relative overflow-hidden rounded-[22px]">
                <img
                  src="/img/history/jamdani.jpg"
                  alt="Traditional Handwoven Jamdani Fabric from Dhaka, Bangladesh"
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

                {/* Top Floating UNESCO Pill */}
                <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#030e3d]/60 px-3.5 py-1.5 text-xs font-bold text-white backdrop-blur-md">
                  <FiFeather className="text-blue-300" />
                  <span>Fine Cotton Handloom Weave</span>
                </div>

                {/* Bottom Archival Caption Bar */}
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3 rounded-2xl border border-white/20 bg-white/15 px-4 py-3 text-white backdrop-blur-md">
                  <div>
                    <p className="text-xs font-extrabold tracking-wide text-white">
                      Dhaka Muslin &amp; Jamdani Tradition
                    </p>
                    <p className="mt-0.5 text-[11px] text-blue-100/90">
                      Intricate geometric &amp; floral loom motifs woven by hand
                    </p>
                  </div>

                  <span className="shrink-0 rounded-full bg-white px-3 py-1 text-[10px] font-black uppercase tracking-wider text-[#0023c9]">
                    UNESCO Listed
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default JamdaniHistory;