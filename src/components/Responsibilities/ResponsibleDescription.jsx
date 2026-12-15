"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import {
  FiArrowUpRight,
  FiShield,
  FiCheckCircle,
  FiLayers,
  FiGlobe,
} from "react-icons/fi";
import AOS from "aos";
import "aos/dist/aos.css";

const ownershipPillars = [
  {
    icon: FiShield,
    title: "International Compliance",
    detail: "Audited factories meeting global safety & ethical codes",
  },
  {
    icon: FiCheckCircle,
    title: "Rigorous Quality Control",
    detail: "Inline & final AQL inspections across every production stage",
  },
  {
    icon: FiLayers,
    title: "Streamlined Merchandising",
    detail: "Single-point accountability from sampling to final shipment",
  },
];

const ResponsibleDescription = () => {
  useEffect(() => {
    AOS.init({ duration: 900, once: true });
  }, []);

  return (
    <section className="relative overflow-hidden bg-white py-16 md:py-24">
      {/* Subtle Ambient Soft-Blue Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-16 h-96 w-96 rounded-full bg-[rgb(0_35_201/5%)] blur-3xl"
      />

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-7">
        {/* Asymmetric 12-Column Architectural Split */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* LEFT 6 COLS: Editorial Ownership Narrative & CTA */}
          <div className="lg:col-span-6" data-aos="fade-up">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#1658ff]/20 bg-[#f6f9ff] px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.08em] text-[#0023c9]">
              <span className="h-1.5 w-1.5 rounded-full bg-[rgb(0_35_201/94%)]" />
              <span>End-to-End Accountability</span>
            </div>

            <h2 className="text-[clamp(2rem,3.3vw,2.85rem)] font-extrabold leading-[1.14] tracking-[-0.025em] text-slate-900">
              Our{" "}
              <span className="bg-[linear-gradient(95deg,rgb(0_35_201/94%)_0%,#1658ff_85%)] bg-clip-text text-transparent">
                Responsibility
              </span>
            </h2>

            <p className="mt-6 text-[16px] leading-[1.82] text-slate-600 sm:text-[16.5px]">
              At STR, we take full ownership of the{" "}
              <strong className="font-bold text-slate-900">
                end-to-end supply chain process
              </strong>{" "}
              — from identifying and sourcing the right manufacturing partners
              to ensuring compliance with international standards, rigorous
              quality control, and streamlined merchandising. Our dedicated team
              oversees every stage of production to ensure that our clients
              receive reliable, ethically made, and high-quality products. This
              allows our partners to focus on brand growth and customer
              engagement, while we manage the complexities of global
              manufacturing and delivery.
            </p>

            {/* 3 Micro Ownership Highlights */}
            <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {ownershipPillars.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-[#1658ff]/15 bg-[#f7faff] p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#1658ff]/35 hover:bg-white hover:shadow-[0_12px_26px_-10px_rgba(0,35,201,0.14)]"
                  >
                    <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[linear-gradient(135deg,rgb(0_35_201/94%)_0%,#1658ff_100%)] text-sm text-white shadow-2xs">
                      <Icon />
                    </span>
                    <h3 className="mt-3 text-xs font-extrabold text-slate-900 sm:text-[13px]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-[11.5px] leading-relaxed text-slate-500">
                      {item.detail}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Signature Cobalt Pill CTA */}
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                href="/contact-us"
                className="group inline-flex items-center gap-3 rounded-full bg-[linear-gradient(95deg,rgb(0_35_201/94%)_0%,#1658ff_85%)] py-2.5 pl-6 pr-2.5 text-sm font-bold text-white no-underline shadow-[0_14px_30px_-8px_rgba(0,35,201,0.42)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_36px_-8px_rgba(0,35,201,0.52)]"
              >
                <span>Contact Us</span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-base text-[#0023c9] transition-transform duration-300 group-hover:rotate-45">
                  <FiArrowUpRight />
                </span>
              </Link>

              <span className="text-xs font-semibold text-slate-500">
                Direct consultation with our sourcing &amp; QA leads
              </span>
            </div>
          </div>

          {/* RIGHT 6 COLS: Framed Visual Showcase */}
          <div
            className="lg:col-span-6"
            data-aos="fade-up"
            data-aos-delay="120"
          >
            <div className="relative rounded-[30px] border border-[#1658ff]/15 bg-[#f6f9ff] p-3.5 shadow-[0_24px_56px_-16px_rgba(3,14,64,0.14)] sm:p-4">
              <div className="group relative overflow-hidden rounded-[22px]">
                <img
                  src="/img/banner/responsiblity.png"
                  alt="STR Sourcing End-to-End Supply Chain Responsibility"
                  className="h-[340px] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] sm:h-[430px]"
                />

                {/* Subtle Bottom Scrim */}
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, transparent 55%, rgba(3, 14, 64, 0.78) 100%)",
                  }}
                />

                {/* Top Floating Global Tag */}
                <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#030e3d]/60 px-3.5 py-1.5 text-xs font-bold text-white backdrop-blur-md">
                  <FiGlobe className="text-blue-300" />
                  <span>Global Supply Chain Stewardship</span>
                </div>

                {/* Bottom Overlay Assurance Card */}
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3 rounded-2xl border border-white/20 bg-white/15 px-4 py-3 text-white backdrop-blur-md">
                  <div>
                    <p className="text-xs font-extrabold tracking-wide text-white">
                      Ethical Sourcing &amp; On-Time Execution
                    </p>
                    <p className="mt-0.5 text-[11px] text-blue-100/90">
                      Partnering with certified mills for zero-compromise output
                    </p>
                  </div>

                  <span className="shrink-0 rounded-full bg-white px-3 py-1 text-[10px] font-black uppercase tracking-wider text-[#0023c9]">
                    100% Ownership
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

export default ResponsibleDescription;