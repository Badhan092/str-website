"use client";

import React, { useState, useEffect } from "react";
import {
  FiLayers,
  FiSliders,
  FiHeadphones,
  FiShield,
  FiArrowUpRight,
  FiCheck,
} from "react-icons/fi";
import AOS from "aos";
import "aos/dist/aos.css";

const services = [
  {
    number: "01",
    tag: "R&D & Prototyping",
    title: "Research & Development",
    metric: "Custom Tech Packs",
    metricSub: "Tailored Fabric & Trim Sourcing",
    icon: FiLayers,
    image: "/img/banner/service-one.jpg",
    bullets: [
      "Material & Yarn Innovation",
      "Rapid Proto-Sampling",
      "Exact Spec Customization",
    ],
    text: "Our dedicated R&D team is committed to turning your vision into reality. With a strong focus on innovation and customization, we work closely with you to transform ideas into high-quality products that meet your exact specifications.",
  },
  {
    number: "02",
    tag: "Flexible Minimums",
    title: "Flexible MOQ & Competitive Pricing",
    metric: "500 Units",
    metricSub: "Accessible Starting Minimum",
    icon: FiSliders,
    image: "/img/banner/service-two.jpg",
    bullets: [
      "Low Entry MOQ (500 pcs)",
      "Direct Factory Costing",
      "Scalable Bulk Capacity",
    ],
    text: "We offer flexible minimum order quantities starting from just 500 units, ensuring you get the best value without compromising on quality. Our pricing is competitive, tailored to support your business needs—whether you're starting small or scaling up.",
  },
  {
    number: "03",
    tag: "Dedicated Merchandising",
    title: "Operation Support",
    metric: "24/7 Visibility",
    metricSub: "Sampling to Final Container",
    icon: FiHeadphones,
    image: "/img/banner/service-three.jpg",
    bullets: [
      "Dedicated Merchandising Leads",
      "Weekly Milestone & WIP Reports",
      "Seamless Export Logistics",
    ],
    text: "Our dedicated merchandising team supports you with all the necessary information and updates throughout the production process. From sampling to final shipment, we keep you informed and in control every step of the way.",
  },
  {
    number: "04",
    tag: "4-Stage AQL Protocol",
    title: "Quality Assurance",
    metric: "4-Stage AQL",
    metricSub: "Cutting, Sewing, Inline & Final",
    icon: FiShield,
    image: "/img/banner/service-four.jpg",
    bullets: [
      "Fabric & Cutting Audits",
      "In-Line Sewing Checks",
      "Pre-Final & Final AQL Inspection",
    ],
    text: "Our dedicated quality team is actively involved at every stage—from cutting and sewing to inline, pre-final, and final inspections—to ensure a consistently high-quality end product.",
  },
];

const OurService = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = services[activeIndex];
  const CurrentIcon = current.icon;

  useEffect(() => {
    AOS.init({ duration: 900, once: true });
  }, []);

  return (
    <section className="relative bg-white py-16 md:py-24">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-7">
        {/* Top Editorial Header */}
        <div
          className="mb-12 flex flex-col items-start justify-between gap-6 border-b border-slate-200/80 pb-10 lg:flex-row lg:items-end"
          data-aos="fade-up"
        >
          <div>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#1658ff]/20 bg-[#f6f9ff] px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.08em] text-[#0023c9]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#1658ff]" />
              <span>How We Deliver</span>
            </div>

            <h2 className="text-[clamp(2rem,3.3vw,2.85rem)] font-extrabold leading-[1.14] tracking-[-0.02em] text-slate-900">
              Our Operational{" "}
              <span className="bg-[linear-gradient(90deg,rgb(0_35_201/94%)_0%,#1658ff_85%)] bg-clip-text text-transparent">
                Focus
              </span>
            </h2>
          </div>

          <p className="max-w-[490px] text-[15.5px] leading-[1.68] text-slate-600">
            Select or hover any capability below to inspect how we take your
            apparel program from initial tech pack to compliant global shipment.
          </p>
        </div>

        {/* Split Editorial Index (Left) + Sticky Visual Stage (Right) */}
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Interactive Typographic Accordion List (6 Cols) */}
          <div className="divide-y divide-slate-200/80 border-b border-slate-200/80 lg:col-span-6">
            {services.map((item, idx) => {
              const isActive = idx === activeIndex;
              const ItemIcon = item.icon;

              return (
                <div
                  key={item.number}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => setActiveIndex(idx)}
                  className={`group relative cursor-pointer py-7 transition-all duration-300 sm:py-8 ${
                    isActive ? "pl-5 sm:pl-7" : "pl-0 hover:pl-3"
                  }`}
                >
                  {/* Active Left Cobalt Accent Bar */}
                  <div
                    aria-hidden="true"
                    className={`absolute bottom-6 left-0 top-6 w-1 rounded-full bg-[linear-gradient(180deg,rgb(0_35_201/94%)_0%,#1658ff_100%)] transition-all duration-300 ${
                      isActive ? "scale-y-100 opacity-100" : "scale-y-0 opacity-0"
                    }`}
                  />

                  {/* Top Row: Number + Title + Arrow */}
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-baseline gap-4 sm:gap-5">
                      <span
                        className={`text-sm font-black tracking-widest transition-colors duration-200 ${
                          isActive
                            ? "text-[#0023c9]"
                            : "text-slate-400 group-hover:text-[#1658ff]"
                        }`}
                      >
                        {item.number}
                      </span>

                      <div>
                        <span
                          className={`block text-[11px] font-bold uppercase tracking-wider transition-colors ${
                            isActive ? "text-[#1658ff]" : "text-slate-400"
                          }`}
                        >
                          {item.tag}
                        </span>
                        <h3
                          className={`mt-1 text-xl font-extrabold tracking-tight transition-colors duration-200 sm:text-2xl ${
                            isActive
                              ? "text-slate-900"
                              : "text-slate-600 group-hover:text-slate-900"
                          }`}
                        >
                          {item.title}
                        </h3>
                      </div>
                    </div>

                    {/* Circular Action Indicator */}
                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                        isActive
                          ? "rotate-45 border-transparent bg-[linear-gradient(135deg,rgb(0_35_201/94%)_0%,#1658ff_100%)] text-white shadow-[0_10px_22px_-6px_rgba(0,35,201,0.45)]"
                          : "border-slate-200 bg-slate-50 text-slate-500 group-hover:border-[#1658ff]/40 group-hover:text-[#0023c9]"
                      }`}
                    >
                      <FiArrowUpRight className="text-base" />
                    </span>
                  </div>

                  {/* Expandable Description & Checkpoints */}
                  <div
                    className={`grid transition-all duration-300 ease-out ${
                      isActive
                        ? "mt-4 grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="text-[14.5px] leading-[1.75] text-slate-600">
                        {item.text}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-2">
                        {item.bullets.map((bullet) => (
                          <span
                            key={bullet}
                            className="inline-flex items-center gap-1.5 rounded-full border border-[#1658ff]/20 bg-[#f6f9ff] px-3.5 py-1.5 text-xs font-bold text-[#030e3d]"
                          >
                            <FiCheck className="text-[#1658ff]" />
                            <span>{bullet}</span>
                          </span>
                        ))}
                      </div>

                      {/* Mobile-only compact preview strip */}
                      <div className="mt-5 flex items-center gap-3 rounded-2xl bg-[linear-gradient(95deg,rgb(0_35_201/94%)_0%,#1658ff_100%)] p-3.5 text-white lg:hidden">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/15 text-base">
                          <ItemIcon />
                        </span>
                        <div>
                          <p className="text-sm font-extrabold leading-tight">
                            {item.metric}
                          </p>
                          <p className="text-[11.5px] text-blue-100">
                            {item.metricSub}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Column: Sticky Full-Bleed Visual Showcase (Desktop lg+ - 6 Cols) */}
          <div className="hidden lg:sticky lg:top-28 lg:col-span-6 lg:block">
            <div className="relative h-[540px] w-full overflow-hidden rounded-[32px] border border-[#1658ff]/20 bg-[#030e3d] shadow-[0_28px_64px_-16px_rgba(3,14,64,0.28)]">
              {/* Crossfading Stage Imagery */}
              {services.map((item, idx) => (
                <img
                  key={item.number}
                  src={item.image}
                  alt={item.title}
                  className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ease-out ${
                    idx === activeIndex
                      ? "scale-100 opacity-100"
                      : "scale-105 opacity-0"
                  }`}
                />
              ))}

              {/* Refined Directional Cobalt & Midnight Scrim */}
              <div
                className="absolute inset-0 z-[2]"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(3, 14, 64, 0.25) 0%, rgba(3, 14, 64, 0.35) 45%, rgba(2, 11, 52, 0.92) 100%)",
                }}
              />

              {/* Top Row: Stage Pill + Oversized Numeral */}
              <div className="relative z-[3] flex items-start justify-between p-8">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#030e3d]/55 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-white backdrop-blur-md">
                  <span className="h-2 w-2 rounded-full bg-[#60a5fa]" />
                  <span>Capability {current.number} / 04</span>
                </span>

                <span className="select-none text-7xl font-black leading-none tracking-tighter text-white/25">
                  {current.number}
                </span>
              </div>

              {/* Bottom Floating Cobalt Credential Card */}
              <div className="absolute bottom-7 left-7 right-7 z-[3] rounded-[24px] border border-white/20 bg-[linear-gradient(135deg,rgb(0_35_201/94%)_0%,#030e3d_100%)] p-6 text-white shadow-[0_20px_44px_rgba(2,11,52,0.45)] backdrop-blur-md">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white text-xl text-[#0023c9] shadow-sm">
                      <CurrentIcon />
                    </div>
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-widest text-blue-200">
                        Key Benchmark
                      </span>
                      <h4 className="text-xl font-extrabold tracking-tight text-white">
                        {current.metric}
                      </h4>
                      <p className="text-xs text-blue-100/85">
                        {current.metricSub}
                      </p>
                    </div>
                  </div>

                  {/* Step Indicator Dots */}
                  <div className="flex items-center gap-1.5">
                    {services.map((s, idx) => (
                      <button
                        key={s.number}
                        type="button"
                        aria-label={`View ${s.title}`}
                        onClick={() => setActiveIndex(idx)}
                        className={`h-2 cursor-pointer rounded-full transition-all duration-300 ${
                          idx === activeIndex
                            ? "w-7 bg-white"
                            : "w-2 bg-white/35 hover:bg-white/60"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurService;