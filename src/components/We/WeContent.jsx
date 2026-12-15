"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import {
  FiGlobe,
  FiLayers,
  FiArrowUpRight,
  FiSliders,
  FiShield,
} from "react-icons/fi";
import AOS from "aos";
import "aos/dist/aos.css";

const productCategories = [
  {
    number: "01",
    title: "Fashionwear",
    tag: "Woven & Jersey",
    description:
      "Woven and jersey tops, bottoms, dresses, and tailoring for men, women, and children.",
  },
  {
    number: "02",
    title: "Denim",
    tag: "All Genders",
    description:
      "High-quality jeans, jackets, and casualwear for Men’s, Ladies & Kids.",
  },
  {
    number: "03",
    title: "Knitwear & Sweater",
    tag: "Circular & Flat Knit",
    description:
      "T-shirts, polo shirts, sweatshirts, sportswear, swimwear, sweaters, and undergarments.",
  },
  {
    number: "04",
    title: "Workwear",
    tag: "Industrial & Safety",
    description:
      "Functional and durable clothing for various industries, including uniforms, safety gear, and specialized apparel.",
  },
  {
    number: "05",
    title: "Home Textiles",
    tag: "Living & Bedding",
    description:
      "Soft furnishings, bedding, towels, and lifestyle products designed to enhance comfort, style, and functionality.",
  },
  {
    number: "06",
    title: "Footwear & Bag",
    tag: "Accessories & Leather",
    description:
      "Diverse high-quality footwear and bags for every lifestyle—from casual and performance shoes to elegant leather handbags.",
  },
  {
    number: "07",
    title: "Jute & Craft",
    tag: "Eco-Artisanal",
    description:
      "Eco-conscious jute and handcrafted products showcasing sustainable materials and traditional artistry with contemporary appeal.",
  },
];

const coreStrengths = [
  {
    icon: FiShield,
    title: "Audited & Green Certified",
    detail: "Compliance-verified manufacturing network across Bangladesh",
  },
  {
    icon: FiSliders,
    title: "Flexible Low-MOQ Model",
    detail: "Versatile prints, designs, and colorways without added complexity",
  },
  {
    icon: FiLayers,
    title: "End-to-End Execution",
    detail: "Design, material sourcing, inline QC, and on-time global delivery",
  },
];

const WeContent = () => {
  useEffect(() => {
    AOS.init({ duration: 900, once: true });
  }, []);

  return (
    <section className="relative overflow-hidden bg-[linear-gradient(180deg,#ffffff_0%,#f5f9ff_45%,#e9f1ff_100%)] py-16 md:py-24">
      {/* Soft Ambient Pastel Cobalt Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-28 top-12 h-[420px] w-[420px] rounded-full bg-[rgb(0_35_201/5%)] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-24 h-96 w-96 rounded-full bg-[#38bdf8]/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-7">
        {/* TOP STAGE: Asymmetric Editorial Narrative & Framed Visual */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left 6 Cols: Clean Editorial Story */}
          <div className="lg:col-span-6" data-aos="fade-up">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#1658ff]/20 bg-white/85 px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.08em] text-[#0023c9] shadow-[0_2px_10px_rgba(0,35,201,0.05)] backdrop-blur-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-[rgb(0_35_201/94%)]" />
              <span>Who We Are • STR Sourcing</span>
            </div>

            <h2 className="text-[clamp(2rem,3.2vw,2.85rem)] font-extrabold leading-[1.14] tracking-[-0.025em] text-slate-900">
              Delivering World-Class Products With{" "}
              <span className="bg-[linear-gradient(95deg,rgb(0_35_201/94%)_0%,#1658ff_85%)] bg-clip-text text-transparent">
                Integrity &amp; Transparency
              </span>
            </h2>

            <div className="mt-6 space-y-4 text-[15.5px] leading-[1.8] text-slate-600">
              <p>
                At STR Sourcing, we are a global sourcing and export company
                built on three core values:{" "}
                <strong className="font-bold text-slate-900">
                  Sustainability
                </strong>
                ,{" "}
                <strong className="font-bold text-slate-900">
                  Trustworthy
                </strong>
                , and{" "}
                <strong className="font-bold text-slate-900">
                  Responsibility
                </strong>
                . These principles define who we are and how we work—delivering
                world-class products with integrity, transparency, and a
                commitment to long-term impact.
              </p>

              <p>
                Headquartered in{" "}
                <strong className="font-semibold text-slate-800">
                  Bangladesh
                </strong>
                , with regional contact offices in the{" "}
                <strong className="font-semibold text-slate-800">
                  USA and Europe
                </strong>
                , STR Sourcing specializes in a wide range of categories
                including fashion apparel, denim, jute products, outerwear,
                workwear, and home textiles. We connect global brands with
                high-quality, ethically produced goods by offering complete
                solutions—from design and material sourcing to production
                quality control and on-time delivery.
              </p>

              <p>
                We collaborate with a strong network of compliance-certified and
                green-certified factories across Bangladesh, ensuring every
                product meets international standards for sustainability,
                safety, and excellence. Our flexible production model, including{" "}
                <strong className="font-semibold text-slate-800">
                  low MOQ (Minimum Order Quantity)
                </strong>{" "}
                requirements, gives our clients the ability to explore versatile
                designs, prints, and colorways without added cost or complexity.
              </p>
            </div>
          </div>

          {/* Right 6 Cols: Architectural Frosted Visual Frame + 3 Pillar Strip */}
          <div
            className="lg:col-span-6"
            data-aos="fade-up"
            data-aos-delay="120"
          >
            <div className="rounded-[30px] border border-[#1658ff]/15 bg-white/85 p-3.5 shadow-[0_24px_56px_-16px_rgba(3,14,64,0.12)] backdrop-blur-xl sm:p-4">
              {/* Landscape Visual Container */}
              <div className="group relative overflow-hidden rounded-[22px]">
                <img
                  src="/img/banner/wecontent.png"
                  alt="STR Textiles & Global Apparel Sourcing"
                  className="h-[270px] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] sm:h-[330px]"
                />

                {/* Clean Bottom Scrim */}
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, transparent 52%, rgba(3, 14, 64, 0.76) 100%)",
                  }}
                />

                {/* Floating Top Location Pill */}
                <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#030e3d]/60 px-3.5 py-1.5 text-xs font-bold text-white backdrop-blur-md">
                  <FiGlobe className="text-blue-300" />
                  <span>Bangladesh HQ • USA • Europe</span>
                </div>

                {/* Bottom Caption Inside Frame */}
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs font-semibold text-blue-100">
                  <span>Compliance &amp; Green Certified Supply Network</span>
                  <span className="rounded-full border border-white/25 bg-white/15 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-white backdrop-blur-sm">
                    Low MOQ Ready
                  </span>
                </div>
              </div>

              {/* 3 Architectural Strength Cards */}
              <div className="mt-3.5 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {coreStrengths.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="rounded-2xl border border-[#1658ff]/10 bg-[#f6f9ff]/90 p-4 transition-colors duration-200 hover:bg-white"
                    >
                      <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[linear-gradient(135deg,rgb(0_35_201/94%)_0%,#1658ff_100%)] text-sm text-white shadow-xs">
                        <Icon />
                      </div>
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
            </div>
          </div>
        </div>

        {/* BOTTOM STAGE: 4×2 Architectural Multi-Category Bento Matrix */}
        <div className="mt-20 md:mt-24" data-aos="fade-up">
          {/* Section Header */}
          <div className="mb-10 flex flex-col items-start justify-between gap-5 lg:flex-row lg:items-end">
            <div>
              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#1658ff]/20 bg-white px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.08em] text-[#0023c9] shadow-[0_2px_10px_rgba(0,35,201,0.05)]">
                <span className="h-1.5 w-1.5 rounded-full bg-[rgb(0_35_201/94%)]" />
                <span>Multi-Category Sourcing Strength</span>
              </div>

              <h3 className="text-[clamp(1.85rem,3vw,2.55rem)] font-extrabold leading-[1.15] tracking-[-0.02em] text-slate-900">
                Our Product Range{" "}
                <span className="bg-[linear-gradient(95deg,rgb(0_35_201/94%)_0%,#1658ff_85%)] bg-clip-text text-transparent">
                  Includes
                </span>
              </h3>
            </div>

            <p className="max-w-lg text-[15px] leading-relaxed text-slate-600">
              Seven specialized product verticals sourced through audited,
              green-certified facilities with custom labeling and low-MOQ
              flexibility.
            </p>
          </div>

          {/* 4-Column Symmetrical Bento Grid (7 Category Cards + 1 Signature Cobalt Catalog Tile) */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {productCategories.map((cat, idx) => (
              <article
                key={cat.number}
                data-aos="fade-up"
                data-aos-delay={(idx % 4) * 75}
                className="group relative flex flex-col justify-between overflow-hidden rounded-[26px] border border-[#1658ff]/15 bg-white p-7 shadow-[0_16px_38px_-16px_rgba(3,14,64,0.1)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[rgb(0_35_201/40%)] hover:shadow-[0_26px_52px_-14px_rgba(0,35,201,0.2)]"
              >
                {/* Top Hover Gradient Line */}
                <div
                  aria-hidden="true"
                  className="absolute left-0 right-0 top-0 h-1 bg-[linear-gradient(90deg,rgb(0_35_201/94%)_0%,#1658ff_100%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />

                {/* Subtle Oversized Background Numeral */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-3 right-4 select-none text-7xl font-black leading-none text-[#0023c9]/[0.04] transition-colors duration-300 group-hover:text-[#0023c9]/[0.08]"
                >
                  {cat.number}
                </span>

                <div className="relative z-10">
                  {/* Top Row: Number Pill + Specialty Tag */}
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-[#f1f5ff] text-xs font-black text-[#0023c9] transition-colors duration-300 group-hover:bg-[rgb(0_35_201/94%)] group-hover:text-white">
                      {cat.number}
                    </span>

                    <span className="rounded-full border border-[#1658ff]/15 bg-[#f8faff] px-3 py-1 text-[11px] font-bold text-slate-600">
                      {cat.tag}
                    </span>
                  </div>

                  {/* Category Title */}
                  <h4 className="mt-5 text-xl font-extrabold tracking-tight text-slate-900 transition-colors group-hover:text-[#0023c9]">
                    {cat.title}
                  </h4>

                  {/* Category Description */}
                  <p className="mt-2.5 text-[14px] leading-[1.72] text-slate-600">
                    {cat.description}
                  </p>
                </div>

                {/* Bottom Micro Accent */}
                <div className="relative z-10 mt-6 flex items-center gap-2 pt-2">
                  <span className="h-1 w-6 rounded-full bg-[#1658ff]/25 transition-all duration-300 group-hover:w-12 group-hover:bg-[rgb(0_35_201/94%)]" />
                  <span className="h-1 w-1.5 rounded-full bg-[#1658ff]/20" />
                </div>
              </article>
            ))}

            {/* 8th Bento Tile: Signature Cobalt Full Catalog CTA */}
            <Link
              href="/products"
              data-aos="fade-up"
              data-aos-delay="225"
              className="group relative flex flex-col justify-between overflow-hidden rounded-[26px] bg-[linear-gradient(145deg,#030e3d_0%,rgb(0_35_201/94%)_58%,#1658ff_100%)] p-7 text-white no-underline shadow-[0_22px_48px_-14px_rgba(0,35,201,0.38)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_28px_56px_-12px_rgba(0,35,201,0.48)]"
            >
              {/* Ambient Decorative Ring */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full border border-white/15 bg-white/[0.05]"
              />

              <div className="relative z-10">
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full border border-white/25 bg-white/15 px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-blue-100 backdrop-blur-sm">
                    08 • All Categories
                  </span>

                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-base text-[#0023c9] shadow-sm transition-transform duration-300 group-hover:rotate-45">
                    <FiArrowUpRight />
                  </span>
                </div>

                <h4 className="mt-5 text-xl font-extrabold leading-snug tracking-tight text-white">
                  Explore Full Product Catalog
                </h4>

                <p className="mt-2.5 text-[14px] leading-[1.7] text-blue-100/90">
                  Browse detailed specifications, fabric compositions, and
                  production capabilities across all 7 verticals.
                </p>
              </div>

              <div className="relative z-10 mt-6 flex items-center gap-2 border-t border-white/15 pt-4 text-xs font-extrabold uppercase tracking-wider text-white">
                <span>View All Collections</span>
                <FiArrowUpRight className="text-sm transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WeContent;