"use client";

import React, { useState, useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { FiShield, FiCheckCircle, FiAward } from "react-icons/fi";

const partnerLogos = [
  {
    id: 1,
    src: "/img/partner/partner1.png",
    name: "OEKO-TEX® Standard 100",
    category: "eco",
    scope: "Human-Ecological Textile Safety",
    summary:
      "Certifies every thread, button, and fabric component is tested free from harmful substances.",
  },
  {
    id: 2,
    src: "/img/partner/partner3.png",
    name: "Organic Content Standard (OCS)",
    category: "eco",
    scope: "Verified Organic Raw Material Chain",
    summary:
      "Tracks and verifies the exact percentage of organically grown fibers from farm to finished garment.",
  },
  {
    id: 3,
    src: "/img/partner/partner6.png",
    name: "Higg Index (Cascale)",
    category: "eco",
    scope: "Facility Environmental & Social Scoring",
    summary:
      "Standardized supply-chain measurement for water usage, energy efficiency, and carbon impact.",
  },
  {
    id: 4,
    src: "/img/partner/partner2.png",
    name: "GOTS Certified",
    category: "eco",
    scope: "Global Organic Textile Standard",
    summary:
      "The worldwide benchmark for organic fibers, combining strict ecological and social manufacturing criteria.",
  },
  {
    id: 5,
    src: "/img/partner/partner4.png",
    name: "ISO Quality & Environmental",
    category: "quality",
    scope: "International Management Systems",
    summary:
      "Ensures consistent quality management systems, operational repeatability, and environmental stewardship.",
  },
  {
    id: 6,
    src: "/img/partner/partner5.png",
    name: "amfori BSCI",
    category: "social",
    scope: "Social Compliance & Fair Labor",
    summary:
      "Audits workplace safety, fair remuneration, reasonable working hours, and ethical labor rights.",
  },
  {
    id: 7,
    src: "/img/partner/partner7.png",
    name: "WRAP Certified",
    category: "social",
    scope: "Worldwide Responsible Accredited Production",
    summary:
      "Independent facility-level certification verifying lawful, humane, and ethical apparel manufacturing.",
  },
  {
    id: 8,
    src: "/img/partner/partner8.png",
    name: "Sedex SMETA Member",
    category: "social",
    scope: "Ethical Trade & Supply Chain Audits",
    summary:
      "Transparent 4-pillar social auditing covering labor standards, health & safety, environment, and business ethics.",
  },
  {
    id: 9,
    src: "/img/partner/partner9.png",
    name: "Global Compliance Verified",
    category: "quality",
    scope: "International Buyer Code of Conduct",
    summary:
      "Full adherence to North American and European retailer technical, structural, and fire-safety protocols.",
  },
];

const categories = [
  { id: "all", label: "All (09)" },
  { id: "eco", label: "Eco & Organic" },
  { id: "social", label: "Social & Ethical" },
  { id: "quality", label: "Quality & ISO" },
];

const OurPartner = () => {
  const [activeCategory, setActiveCategory] = useState("all");
  const [selectedId, setSelectedId] = useState(1);

  useEffect(() => {
    AOS.init({ duration: 900, once: true });
  }, []);

  const selectedStandard =
    partnerLogos.find((item) => item.id === selectedId) || partnerLogos[0];

  return (
    <section className="relative overflow-hidden bg-[linear-gradient(180deg,#f6f9ff_0%,#ffffff_100%)] py-16 md:py-24">
      {/* Subtle Top-Right Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-10 h-96 w-96 rounded-full bg-[rgb(0_35_201/6%)] blur-3xl"
      />

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-7">
        {/* Split 12-Column Architectural Layout */}
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          {/* LEFT 5 COLS: Editorial Narrative + Signature Cobalt Inspector Card */}
          <div
            className="flex flex-col justify-between lg:col-span-5"
            data-aos="fade-up"
          >
            <div>
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#1658ff]/20 bg-[#f6f9ff] px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.08em] text-[#0023c9]">
                <FiShield className="text-sm text-[#1658ff]" />
                <span>Certifications &amp; Compliance</span>
              </div>

              <h2 className="text-[clamp(2rem,3.1vw,2.75rem)] font-extrabold leading-[1.15] tracking-[-0.02em] text-slate-900">
                Compliant With{" "}
                <span className="bg-[linear-gradient(90deg,rgb(0_35_201/94%)_0%,#1658ff_85%)] bg-clip-text text-transparent">
                  International Standards
                </span>
              </h2>

              <p className="mt-4 text-[15.5px] leading-[1.7] text-slate-600">
                Every partner factory in our network undergoes rigorous third-party
                auditing across social welfare, chemical safety, and sustainable
                production.
              </p>

              {/* Category Filter Pills */}
              <div
                role="tablist"
                aria-label="Filter Compliance Standards"
                className="mt-6 flex flex-wrap gap-2"
              >
                {categories.map((cat) => {
                  const isActive = activeCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveCategory(cat.id)}
                      className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-bold transition-all duration-200 ${
                        isActive
                          ? "bg-[linear-gradient(95deg,rgb(0_35_201/94%)_0%,#1658ff_85%)] text-white shadow-[0_8px_18px_-4px_rgba(0,35,201,0.4)]"
                          : "border border-slate-200 bg-[#f8faff] text-slate-700 hover:border-[#1658ff]/35 hover:text-[#0023c9]"
                      }`}
                    >
                      {cat.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Active Standard Live Inspector Card */}
            <div className="relative mt-8 overflow-hidden rounded-[26px] bg-[linear-gradient(145deg,#030e3d_0%,rgb(0_35_201/94%)_60%,#1658ff_100%)] p-6 text-white shadow-[0_22px_48px_-14px_rgba(0,35,201,0.38)] sm:p-7">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full border border-white/15 bg-white/5"
              />

              <div className="relative z-10 flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/15 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-blue-100 backdrop-blur-sm">
                  <FiAward className="text-xs text-white" />
                  <span>{selectedStandard.scope}</span>
                </span>

                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-300">
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  <span>Verified</span>
                </span>
              </div>

              <h3 className="relative z-10 mt-4 text-xl font-extrabold tracking-tight text-white">
                {selectedStandard.name}
              </h3>

              <p className="relative z-10 mt-2 text-[14px] leading-relaxed text-blue-100/90">
                {selectedStandard.summary}
              </p>

              <div className="relative z-10 mt-5 flex items-center gap-2 border-t border-white/15 pt-4 text-xs font-semibold text-blue-200">
                <FiCheckCircle className="shrink-0 text-sm text-white" />
                <span>Click or hover any seal on the right to inspect audit scope</span>
              </div>
            </div>
          </div>

          {/* RIGHT 7 COLS: Static 3×3 Architectural Certification Vault */}
          <div
            className="flex flex-col justify-between rounded-[30px] border border-[#1658ff]/15 bg-[#f6f9ff]/75 p-5 shadow-[0_22px_52px_-18px_rgba(0,35,201,0.1)] sm:p-7 lg:col-span-7"
            data-aos="fade-up"
            data-aos-delay="140"
          >
            <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 sm:gap-4">
              {partnerLogos.map((logo) => {
                const isSelected = selectedId === logo.id;
                const matchesCategory =
                  activeCategory === "all" || logo.category === activeCategory;

                return (
                  <button
                    key={logo.id}
                    type="button"
                    onClick={() => setSelectedId(logo.id)}
                    onMouseEnter={() => setSelectedId(logo.id)}
                    className={`group relative flex h-[126px] cursor-pointer flex-col items-center justify-center rounded-2xl border p-4 text-center transition-all duration-300 sm:h-[138px] ${
                      isSelected
                        ? "-translate-y-1 border-[rgb(0_35_201/94%)] bg-white shadow-[0_18px_36px_-10px_rgba(0,35,201,0.22)] ring-2 ring-[rgb(0_35_201/25%)]"
                        : matchesCategory
                        ? "border-slate-200/90 bg-white/95 hover:-translate-y-0.5 hover:border-[#1658ff]/40 hover:bg-white hover:shadow-[0_12px_28px_-10px_rgba(0,35,201,0.14)]"
                        : "border-slate-200/50 bg-white/45 opacity-40 hover:opacity-85"
                    }`}
                  >
                    {/* Active Top-Right Check Indicator */}
                    <span
                      className={`absolute right-2.5 top-2.5 flex h-5 w-5 items-center justify-center rounded-full text-[10px] transition-all duration-200 ${
                        isSelected
                          ? "bg-[linear-gradient(135deg,rgb(0_35_201/94%)_0%,#1658ff_100%)] text-white opacity-100"
                          : "bg-slate-100 text-slate-400 opacity-0 group-hover:opacity-100"
                      }`}
                    >
                      <FiCheckCircle />
                    </span>

                    <img
                      src={logo.src}
                      alt={logo.name}
                      loading="lazy"
                      className={`max-h-14 w-auto max-w-[125px] object-contain transition-all duration-300 sm:max-h-16 ${
                        isSelected
                          ? "scale-105 opacity-100 grayscale-0"
                          : "opacity-85 grayscale-[20%] group-hover:scale-105 group-hover:opacity-100 group-hover:grayscale-0"
                      }`}
                    />

                    <span
                      className={`mt-2.5 line-clamp-1 text-[11px] font-bold tracking-tight transition-colors ${
                        isSelected
                          ? "text-[#0023c9]"
                          : "text-slate-500 group-hover:text-slate-800"
                      }`}
                    >
                      {logo.name}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Bottom Compliance Summary Bar */}
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#1658ff]/15 bg-white px-5 py-3.5 text-xs">
              <div className="flex items-center gap-2.5 font-bold text-slate-800">
                <span className="relative flex h-2.5 w-2.5 shrink-0">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
                </span>
                <span>100% Audited Tier-1 &amp; Tier-2 Partner Network</span>
              </div>

              <span className="font-semibold text-[#0023c9]">
                Social • Safety • Eco Verified
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurPartner;