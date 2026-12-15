"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import {
  FiCompass,
  FiEye,
  FiTarget,
  FiCheckCircle,
  FiArrowUpRight,
} from "react-icons/fi";
import AOS from "aos";
import "aos/dist/aos.css";

const OurMission = () => {
  useEffect(() => {
    AOS.init({ duration: 900, once: true });
  }, []);

  return (
    <section className="relative overflow-hidden bg-white py-16 md:py-24">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-7">
        {/* Split Editorial Header */}
        <div
          className="mb-12 flex flex-col items-start justify-between gap-6 md:mb-14 lg:flex-row lg:items-end"
          data-aos="fade-up"
        >
          <div>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#1658ff]/20 bg-[#f6f9ff] px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.08em] text-[#0023c9]">
              <FiCompass className="text-sm text-[#1658ff]" />
              <span>Purpose &amp; Direction</span>
            </div>

            <h2 className="text-[clamp(2rem,3.3vw,2.85rem)] font-extrabold leading-[1.14] tracking-[-0.025em] text-slate-900">
              Our Mission &amp;{" "}
              <span className="text-[rgb(0_35_201/94%)]">Vision</span>
            </h2>
          </div>

          <p className="max-w-lg text-[15.5px] leading-[1.7] text-slate-600">
            Guiding every partnership with long-term accountability, ethical
            production standards, and forward-thinking supply chain innovation.
          </p>
        </div>

        {/* Asymmetric 12-Column Architectural Layout */}
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          {/* LEFT 7 COLS: Stacked Mission & Vision Editorial Chambers */}
          <div className="flex flex-col justify-between gap-6 lg:col-span-7">
            {/* 01: MISSION CHAMBER (Crisp White + Cobalt Accent) */}
            <article
              data-aos="fade-up"
              className="group relative overflow-hidden rounded-[28px] border border-[#1658ff]/15 bg-white p-7 shadow-[0_20px_50px_-18px_rgba(3,14,64,0.1)] transition-all duration-300 hover:-translate-y-1 hover:border-[rgb(0_35_201/35%)] hover:shadow-[0_28px_58px_-16px_rgba(0,35,201,0.18)] sm:p-9"
            >
              {/* Left Vertical Cobalt Bar */}
              <div
                aria-hidden="true"
                className="absolute bottom-0 left-0 top-0 w-1.5 bg-[rgb(0_35_201/94%)]"
              />

              {/* Subtle Background Numeral */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-7 top-5 select-none text-6xl font-black leading-none text-[#0023c9]/[0.045]"
              >
                01
              </span>

              <div className="relative z-10">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[rgb(0_35_201/94%)] text-lg text-white shadow-[0_10px_22px_-6px_rgba(0,35,201,0.4)]">
                    <FiTarget />
                  </span>

                  <div>
                    <span className="block text-[11px] font-extrabold uppercase tracking-widest text-[#1658ff]">
                      01 • Core Purpose
                    </span>
                    <h3 className="text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">
                      Our Mission
                    </h3>
                  </div>
                </div>

                <p className="mt-5 text-[15px] leading-[1.8] text-slate-600 sm:text-[15.5px]">
                  At STR Sourcing, our mission is to empower fashion and
                  lifestyle brands by providing comprehensive, sustainable, and
                  innovative sourcing solutions. As a trusted sourcing office,
                  we are committed to delivering{" "}
                  <strong className="font-bold text-slate-900">
                    quality, efficiency, and ethical practices
                  </strong>{" "}
                  across the supply chain. We build lasting partnerships
                  grounded in reliability and transparency—ensuring every
                  product we help create supports a better future for people,
                  brands, and the planet.
                </p>

                <div className="mt-6 flex flex-wrap gap-2 border-t border-slate-100 pt-4">
                  {[
                    "Sustainable Solutions",
                    "Supply Chain Transparency",
                    "People, Brands & Planet",
                  ].map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#1658ff]/15 bg-[#f7faff] px-3 py-1 text-xs font-bold text-slate-800"
                    >
                      <FiCheckCircle className="text-xs text-[#1658ff]" />
                      <span>{tag}</span>
                    </span>
                  ))}
                </div>
              </div>
            </article>

            {/* 02: VISION CHAMBER (Signature Cobalt Anchor Card) */}
            <article
              data-aos="fade-up"
              data-aos-delay="110"
              className="group relative overflow-hidden rounded-[28px] bg-[linear-gradient(145deg,#030e3d_0%,rgb(0_35_201/94%)_58%,#1658ff_100%)] p-7 text-white shadow-[0_24px_56px_-14px_rgba(0,35,201,0.34)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_30px_64px_-14px_rgba(0,35,201,0.44)] sm:p-9"
            >
              {/* Decorative Ambient Ring */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-14 -right-14 h-48 w-48 rounded-full border border-white/15 bg-white/[0.04]"
              />

              {/* Subtle Background Numeral */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-7 top-5 select-none text-6xl font-black leading-none text-white/[0.08]"
              >
                02
              </span>

              <div className="relative z-10">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-lg text-[#0023c9] shadow-sm">
                    <FiEye />
                  </span>

                  <div>
                    <span className="block text-[11px] font-extrabold uppercase tracking-widest text-blue-200">
                      02 • Future Horizon
                    </span>
                    <h3 className="text-xl font-extrabold tracking-tight text-white sm:text-2xl">
                      Our Vision
                    </h3>
                  </div>
                </div>

                <p className="mt-5 text-[15px] leading-[1.8] text-blue-100/95 sm:text-[15.5px]">
                  To become a{" "}
                  <strong className="font-bold text-white">
                    global leader in responsible sourcing
                  </strong>
                  , inspiring innovation and sustainability across the fashion
                  and lifestyle industry. We envision a future where every
                  product we source reflects a story of quality, integrity, and
                  positive impact.
                </p>

                <div className="mt-6 flex flex-wrap gap-2 border-t border-white/15 pt-4">
                  {[
                    "Global Responsible Leadership",
                    "Quality & Integrity",
                    "Positive Industry Impact",
                  ].map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/12 px-3 py-1 text-xs font-bold text-white backdrop-blur-sm"
                    >
                      <FiCheckCircle className="text-xs text-blue-200" />
                      <span>{tag}</span>
                    </span>
                  ))}
                </div>
              </div>
            </article>
          </div>

          {/* RIGHT 5 COLS: Architectural Framed Visual Showcase */}
          <div
            className="flex flex-col lg:col-span-5"
            data-aos="fade-up"
            data-aos-delay="160"
          >
            <div className="flex h-full flex-col justify-between overflow-hidden rounded-[30px] border border-[#1658ff]/15 bg-[#f7faff] p-3.5 shadow-[0_24px_56px_-16px_rgba(3,14,64,0.12)] sm:p-4">
              {/* Framed Mission-Vision Image */}
              <div className="group relative flex-1 overflow-hidden rounded-[22px] bg-white">
                <img
                  src="/img/banner/mission-vision.jpg"
                  alt="STR Sourcing Mission and Vision"
                  className="h-full min-h-[320px] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />

                {/* Subtle Bottom Scrim */}
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, transparent 58%, rgba(3, 14, 64, 0.78) 100%)",
                  }}
                />

                {/* Top Floating Pillar Tag */}
                <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full border border-[#1658ff]/20 bg-white/95 px-3.5 py-1.5 text-xs font-extrabold text-[#0023c9] shadow-sm backdrop-blur-md">
                  <span className="h-1.5 w-1.5 rounded-full bg-[rgb(0_35_201/94%)]" />
                  <span>STR Guiding Compass</span>
                </div>

                {/* Bottom Overlay Quote */}
                <div className="absolute bottom-4 left-4 right-4 rounded-2xl border border-white/20 bg-[#030e3d]/65 p-4 text-white backdrop-blur-md">
                  <p className="text-xs font-semibold leading-relaxed text-blue-50 sm:text-[13px]">
                    “Every product we source reflects a story of quality,
                    integrity, and positive impact.”
                  </p>
                </div>
              </div>

              {/* Bottom CTA Strip */}
              <div className="mt-3.5 flex items-center justify-between gap-3 rounded-2xl border border-[#1658ff]/15 bg-white px-5 py-4 shadow-2xs">
                <div>
                  <p className="text-xs font-extrabold text-slate-900">
                    Partner With STR Sourcing
                  </p>
                  <p className="mt-0.5 text-[11.5px] text-slate-500">
                    Start an ethical, transparent sourcing dialogue
                  </p>
                </div>

                <Link
                  href="/contact-us"
                  aria-label="Contact STR Sourcing"
                  className="group inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[rgb(0_35_201/94%)] text-base text-white shadow-[0_8px_20px_-4px_rgba(0,35,201,0.42)] transition-transform duration-200 hover:scale-105"
                >
                  <FiArrowUpRight className="transition-transform duration-200 group-hover:rotate-45" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurMission;