"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  FiCpu,
  FiGlobe,
  FiPenTool,
  FiSettings,
  FiActivity,
  FiFeather,
  FiShield,
  FiHeadphones,
  FiArrowUpRight,
  FiCheckCircle,
} from "react-icons/fi";
import AOS from "aos";
import "aos/dist/aos.css";

const whyChooseUsData = [
  {
    id: 1,
    number: "01",
    phase: "Discovery",
    icon: FiCpu,
    title: "Research & Development",
    highlight: "Material & Process Innovation",
    description:
      "We explore innovative materials, sustainable practices, and advanced manufacturing techniques to keep your collections ahead.",
  },
  {
    id: 2,
    number: "02",
    phase: "Network",
    icon: FiGlobe,
    title: "Global Sourcing",
    highlight: "Cost-Optimized Audited Tier-1 Mills",
    description:
      "Focused on reducing costs without compromising performance—connecting you with top-tier, audited manufacturers worldwide.",
  },
  {
    id: 3,
    number: "03",
    phase: "Creation",
    icon: FiPenTool,
    title: "Product Design",
    highlight: "Concept-to-Tech-Pack Translation",
    description:
      "Our design specialists translate concepts and tech packs into innovative, production-ready textile solutions.",
  },
  {
    id: 4,
    number: "04",
    phase: "Execution",
    icon: FiSettings,
    title: "Production",
    highlight: "Dedicated Floor-Level Oversight",
    description:
      "We oversee every stage of bulk manufacturing on the factory floor to ensure timely and consistent output.",
  },
  {
    id: 5,
    number: "05",
    phase: "Visibility",
    icon: FiActivity,
    title: "Operations Support",
    highlight: "Real-Time Milestone Tracking",
    description:
      "Receive real-time production milestones and proactive supply chain coordination throughout the entire lifecycle.",
  },
  {
    id: 6,
    number: "06",
    phase: "Impact",
    icon: FiFeather,
    title: "Sustainability",
    highlight: "Ethical Labor & Eco-Stewardship",
    description:
      "We align with certified partners committed to ethical labor standards, water conservation, and reduced emissions.",
  },
  {
    id: 7,
    number: "07",
    phase: "Assurance",
    icon: FiShield,
    title: "Quality Control",
    highlight: "Cutting-to-Final-AQL Inspection",
    description:
      "Our dedicated QA engineers inspect every stage—from fabric cutting to final AQL audit—to ensure top-notch products.",
  },
  {
    id: 8,
    number: "08",
    phase: "Partnership",
    icon: FiHeadphones,
    title: "Customer Support",
    highlight: "24/7 Multi-Timezone Account Care",
    description:
      "Our regional teams across Dhaka, Frankfurt, and Indiana provide responsive, round-the-clock communication.",
  },
];

const WhyChooseUs = () => {
  const [activeId, setActiveId] = useState(1);

  useEffect(() => {
    AOS.init({ duration: 900, once: true });
  }, []);

  const activeItem =
    whyChooseUsData.find((item) => item.id === activeId) || whyChooseUsData[0];
  const ActiveIcon = activeItem.icon;

  return (
    <section className="relative bg-white py-16 md:py-24">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-7">
        {/* Asymmetric 12-Column Architectural Layout */}
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
          {/* LEFT 5 COLS: Sticky Editorial Narrative & Live Capability Spotlight */}
          <div
            className="lg:sticky lg:top-28 lg:col-span-5"
            data-aos="fade-up"
          >
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#1658ff]/20 bg-[#f6f9ff] px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.08em] text-[#0023c9]">
              <span className="h-1.5 w-1.5 rounded-full bg-[rgb(0_35_201/94%)]" />
              <span>The STR Advantage</span>
            </div>

            <h2 className="text-[clamp(2rem,3.3vw,2.85rem)] font-extrabold leading-[1.13] tracking-[-0.025em] text-slate-900">
              Why{" "}
              <span className="text-[rgb(0_35_201/94%)]">Choose Us?</span>
            </h2>

            <p className="mt-4 text-[15.5px] leading-[1.75] text-slate-600">
              Eight integrated capabilities connecting concept, compliance, and
              factory-floor execution under one accountable global sourcing
              partner.
            </p>

            {/* Signature Cobalt Live Capability Spotlight Card */}
            <div className="relative mt-8 overflow-hidden rounded-[28px] bg-[linear-gradient(145deg,#030e3d_0%,rgb(0_35_201/94%)_58%,#1658ff_100%)] p-7 text-white shadow-[0_24px_54px_-14px_rgba(0,35,201,0.34)] sm:p-8">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full border border-white/15 bg-white/[0.04]"
              />

              <div className="relative z-10 flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/15 px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-blue-100 backdrop-blur-sm">
                  <span>Pillar {activeItem.number} / 08</span>
                  <span className="text-white/40">•</span>
                  <span>{activeItem.phase}</span>
                </span>

                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-lg text-[#0023c9] shadow-sm">
                  <ActiveIcon />
                </span>
              </div>

              <div className="relative z-10 mt-6">
                <h3 className="text-2xl font-extrabold tracking-tight text-white">
                  {activeItem.title}
                </h3>

                <p className="mt-3 text-[14.5px] leading-[1.75] text-blue-100/90">
                  {activeItem.description}
                </p>
              </div>

              <div className="relative z-10 mt-6 flex items-center justify-between gap-3 border-t border-white/15 pt-5">
                <div className="flex items-center gap-2 text-xs font-bold text-blue-100">
                  <FiCheckCircle className="shrink-0 text-sm text-emerald-300" />
                  <span>{activeItem.highlight}</span>
                </div>

                <Link
                  href="/contact-us"
                  aria-label="Inquire about STR sourcing capabilities"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-sm text-[#0023c9] transition-transform duration-200 hover:scale-105"
                >
                  <FiArrowUpRight />
                </Link>
              </div>
            </div>
          </div>

          {/* RIGHT 7 COLS: Architectural 2-Column Precision Matrix */}
          <div
            className="lg:col-span-7"
            data-aos="fade-up"
            data-aos-delay="120"
          >
            <div className="overflow-hidden rounded-[30px] border border-slate-200/90 bg-white shadow-[0_22px_54px_-20px_rgba(3,14,64,0.1)]">
              <div className="grid grid-cols-1 divide-y divide-slate-200/80 sm:grid-cols-2 sm:divide-x sm:divide-y-0">
                {whyChooseUsData.map((item, idx) => {
                  const Icon = item.icon;
                  const isActive = activeId === item.id;
                  const hasBottomBorder = idx < whyChooseUsData.length - 2;

                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveId(item.id)}
                      onMouseEnter={() => setActiveId(item.id)}
                      className={`group relative flex cursor-pointer flex-col justify-between p-7 text-left transition-all duration-200 sm:p-8 ${
                        hasBottomBorder ? "sm:border-b sm:border-slate-200/80" : ""
                      } ${
                        isActive
                          ? "bg-[#f4f8ff]"
                          : "bg-white hover:bg-[#fafcff]"
                      }`}
                    >
                      {/* Active Left Vertical Cobalt Indicator */}
                      <span
                        aria-hidden="true"
                        className={`absolute bottom-0 left-0 top-0 w-1 bg-[rgb(0_35_201/94%)] transition-opacity duration-200 ${
                          isActive ? "opacity-100" : "opacity-0"
                        }`}
                      />

                      <div>
                        {/* Top Row: Icon + Number */}
                        <div className="flex items-center justify-between gap-3">
                          <span
                            className={`flex h-11 w-11 items-center justify-center rounded-2xl text-base transition-all duration-200 ${
                              isActive
                                ? "bg-[rgb(0_35_201/94%)] text-white shadow-[0_10px_20px_-6px_rgba(0,35,201,0.4)]"
                                : "border border-slate-200 bg-slate-50 text-slate-700 group-hover:border-[#1658ff]/35 group-hover:text-[#0023c9]"
                            }`}
                          >
                            <Icon />
                          </span>

                          <span
                            className={`text-xs font-black tracking-widest transition-colors ${
                              isActive
                                ? "text-[rgb(0_35_201/94%)]"
                                : "text-slate-300 group-hover:text-slate-500"
                            }`}
                          >
                            {item.number}
                          </span>
                        </div>

                        {/* Title & Copy */}
                        <h3
                          className={`mt-5 text-[17px] font-extrabold tracking-tight transition-colors ${
                            isActive
                              ? "text-[rgb(0_35_201/94%)]"
                              : "text-slate-900 group-hover:text-[rgb(0_35_201/94%)]"
                          }`}
                        >
                          {item.title}
                        </h3>

                        <p className="mt-2 text-[13.5px] leading-[1.7] text-slate-600">
                          {item.description}
                        </p>
                      </div>

                      {/* Bottom Phase Tag */}
                      <div className="mt-5 flex items-center justify-between pt-2 text-[11px] font-bold uppercase tracking-wider">
                        <span
                          className={
                            isActive ? "text-[#0023c9]" : "text-slate-400"
                          }
                        >
                          {item.phase}
                        </span>

                        <FiArrowUpRight
                          className={`text-sm transition-transform duration-200 ${
                            isActive
                              ? "translate-x-0.5 -translate-y-0.5 text-[#0023c9]"
                              : "text-slate-300 group-hover:text-slate-500"
                          }`}
                        />
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;