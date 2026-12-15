"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { FiArrowUpRight, FiHeart, FiCheck } from "react-icons/fi";
import AOS from "aos";
import "aos/dist/aos.css";

const Donation = () => {
  useEffect(() => {
    AOS.init({ duration: 900, once: true });
  }, []);

  return (
    <section className="relative bg-white pb-20 md:pb-28">
      {/* Top Signature Cobalt Backdrop Band */}
      <div className="relative overflow-hidden bg-[linear-gradient(135deg,#030e3d_0%,rgb(0_35_201/94%)_58%,#1658ff_100%)] pb-36 pt-16 text-white md:pb-44 md:pt-24">
        {/* Subtle Architectural Grid Texture */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255, 255, 255, 0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.04) 1px, transparent 1px)",
            backgroundSize: "56px 56px",
            maskImage:
              "radial-gradient(circle at 75% 30%, black 15%, transparent 75%)",
            WebkitMaskImage:
              "radial-gradient(circle at 75% 30%, black 15%, transparent 75%)",
          }}
        />

        {/* Ambient Glow Ring */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full border border-white/15 bg-white/[0.04]"
        />

        <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-7">
          <div
            className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end"
            data-aos="fade-up"
          >
            <div className="max-w-2xl">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.08em] text-blue-100 backdrop-blur-md">
                <FiHeart className="text-sm text-white" />
                <span>Social Responsibility &amp; CSR</span>
              </div>

              <h2 className="text-[clamp(2rem,3.4vw,2.9rem)] font-extrabold leading-[1.14] tracking-[-0.02em] text-white">
                Support Through{" "}
                <span className="bg-[linear-gradient(90deg,#ffffff_0%,#93c5fd_100%)] bg-clip-text text-transparent">
                  Every Purchase
                </span>
              </h2>

              <p className="mt-4 text-[15.5px] leading-[1.7] text-blue-100/90">
                Every product you source with STR contributes directly to
                grassroots farming communities and primary education
                initiatives across our supply chain.
              </p>
            </div>

            <Link
              href="/csr"
              className="group inline-flex shrink-0 items-center gap-3 rounded-full bg-white py-2.5 pl-6 pr-2.5 text-sm font-bold text-[#0023c9] no-underline shadow-[0_12px_30px_rgba(3,14,64,0.3)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-blue-50"
            >
              <span>Explore Our CSR Initiatives</span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[linear-gradient(135deg,rgb(0_35_201/94%)_0%,#1658ff_100%)] text-white transition-transform duration-300 group-hover:rotate-45">
                <FiArrowUpRight className="text-base" />
              </span>
            </Link>
          </div>
        </div>
      </div>

      {/* Overlapping High-Contrast Asymmetric Duo */}
      <div className="relative z-20 mx-auto -mt-24 max-w-[1440px] px-5 sm:px-7 md:-mt-32">
        <div className="relative grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
          {/* Central Floating Brand Connector Seal (Desktop lg+) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 z-30 hidden h-16 w-16 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border-4 border-white bg-[linear-gradient(135deg,rgb(0_35_201/94%)_0%,#1658ff_100%)] text-white shadow-[0_14px_30px_rgba(3,14,64,0.3)] lg:flex"
          >
            <FiHeart className="text-lg" />
            <span className="mt-0.5 text-[9px] font-black uppercase tracking-wider">
              CSR
            </span>
          </div>

          {/* CARD 01: Crisp White Editorial Card (Cotton & Jute Farmers) */}
          <article
            data-aos="fade-up"
            className="group relative flex flex-col justify-between overflow-hidden rounded-[30px] border border-[#1658ff]/15 bg-white p-8 shadow-[0_28px_64px_-16px_rgba(3,14,64,0.16)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#1658ff]/35 hover:shadow-[0_34px_72px_-14px_rgba(0,35,201,0.22)] sm:p-10 lg:pr-12"
          >
            {/* Subtle Ambient Corner Wash */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-[#1658ff]/[0.05] blur-2xl"
            />

            <div>
              {/* Top Metric & Icon Row */}
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-baseline gap-3">
                  <span className="bg-[linear-gradient(135deg,#030e3d_0%,rgb(0_35_201/94%)_60%,#1658ff_100%)] bg-clip-text text-5xl font-black tracking-tighter text-transparent sm:text-6xl">
                    1%
                  </span>
                  <div className="flex flex-col">
                    <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#1658ff]">
                      Direct Allocation
                    </span>
                    <span className="text-xs font-bold text-slate-500">
                      Of Every Order Value
                    </span>
                  </div>
                </div>

                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-[#1658ff]/15 bg-[linear-gradient(135deg,#f6f9ff_0%,#eef4ff_100%)] p-3.5 shadow-[0_10px_24px_-8px_rgba(0,35,201,0.18)] transition-transform duration-300 group-hover:scale-105">
                  <img
                    src="/img/icons/farmer.png"
                    alt="Farmer Fund"
                    className="h-9 w-9 object-contain"
                  />
                </div>
              </div>

              {/* Pill + Title + Copy */}
              <div className="mt-7">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#1658ff]/20 bg-[#f6f9ff] px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#0023c9]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[rgb(0_35_201/94%)]" />
                  <span>01 • Livelihood Support</span>
                </span>

                <h3 className="mt-3.5 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-[1.7rem]">
                  Fund for Cotton &amp; Jute Farmers
                </h3>

                <p className="mt-3.5 text-[15px] leading-[1.78] text-slate-600">
                  We have taken the initiative to establish a dedicated fund to
                  support cotton-jute farmers and their families across
                  cotton-jute growing regions.{" "}
                  <strong className="font-bold text-slate-900">
                    1% of the sales value
                  </strong>{" "}
                  of each product is contributed directly into this fund,
                  ensuring every purchase supports a meaningful cause.
                </p>
              </div>
            </div>

            {/* Bottom Deliverable Chips */}
            <div className="mt-8 flex flex-wrap gap-2.5 border-t border-slate-100 pt-6">
              {[
                "1% Direct Sales Allocation",
                "Farming Family Livelihood Support",
              ].map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center gap-2 rounded-full border border-[#1658ff]/15 bg-[#f8faff] px-3.5 py-1.5 text-xs font-bold text-slate-800 sm:text-[13px]"
                >
                  <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[linear-gradient(135deg,rgb(0_35_201/94%)_0%,#1658ff_100%)] text-[10px] text-white">
                    <FiCheck />
                  </span>
                  <span>{item}</span>
                </span>
              ))}
            </div>
          </article>

          {/* CARD 02: Deep Midnight-Cobalt Architectural Card (Fund for Children) */}
          <article
            data-aos="fade-up"
            data-aos-delay="120"
            className="group relative flex flex-col justify-between overflow-hidden rounded-[30px] border border-white/20 bg-[linear-gradient(145deg,#030e3d_0%,rgb(0_35_201/94%)_62%,#1658ff_100%)] p-8 text-white shadow-[0_28px_64px_-16px_rgba(0,35,201,0.38)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_34px_72px_-14px_rgba(0,35,201,0.48)] sm:p-10 lg:pl-12"
          >
            {/* Subtle Decorative Circle */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-16 -right-16 h-56 w-56 rounded-full border border-white/10 bg-white/[0.04]"
            />

            <div className="relative z-10">
              {/* Top Metric & Frosted Icon Row */}
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-baseline gap-3">
                  <span className="bg-[linear-gradient(135deg,#ffffff_0%,#93c5fd_100%)] bg-clip-text text-5xl font-black tracking-tighter text-transparent sm:text-6xl">
                    5–12
                  </span>
                  <div className="flex flex-col">
                    <span className="text-[11px] font-extrabold uppercase tracking-widest text-blue-200">
                      Years Age Group
                    </span>
                    <span className="text-xs font-bold text-blue-100/80">
                      Primary School Access
                    </span>
                  </div>
                </div>

                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-white/25 bg-white p-3.5 shadow-[0_12px_28px_rgba(3,14,64,0.28)] transition-transform duration-300 group-hover:scale-105">
                  <img
                    src="/img/icons/children.png"
                    alt="Children Education"
                    className="h-9 w-9 object-contain"
                  />
                </div>
              </div>

              {/* Frosted Pill + Title + Copy */}
              <div className="mt-7">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/15 px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-white backdrop-blur-sm">
                  <span className="h-1.5 w-1.5 rounded-full bg-blue-200" />
                  <span>02 • Primary Education</span>
                </span>

                <h3 className="mt-3.5 text-2xl font-extrabold tracking-tight text-white sm:text-[1.7rem]">
                  Fund for Children
                </h3>

                <p className="mt-3.5 text-[15px] leading-[1.78] text-blue-100/90">
                  This project aims to empower underserved children between the{" "}
                  <strong className="font-bold text-white">
                    ages of 5 and 12
                  </strong>{" "}
                  to achieve better education through local schools—funding the
                  construction or renovation of classrooms and providing
                  essential learning equipment.
                </p>
              </div>
            </div>

            {/* Bottom Frosted Deliverable Chips */}
            <div className="relative z-10 mt-8 flex flex-wrap gap-2.5 border-t border-white/15 pt-6">
              {[
                "School Renovation & Building",
                "Essential Learning Equipment",
              ].map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-bold text-white backdrop-blur-sm sm:text-[13px]"
                >
                  <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-white text-[10px] text-[#0023c9]">
                    <FiCheck />
                  </span>
                  <span>{item}</span>
                </span>
              ))}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
};

export default Donation;