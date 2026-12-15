"use client";

import React, { useEffect } from "react";
import { IoIosArrowForward } from "react-icons/io";
import { useRouter } from "next/router";
import AOS from "aos";
import "aos/dist/aos.css";

const AboutUs = () => {
  const router = useRouter();

  useEffect(() => {
    AOS.init({ duration: 900, once: true });
  }, []);

  const handleClick = () => {
    router.push("/we");
  };

  return (
    <section className="relative overflow-hidden border-t border-[#1658ff]/10 bg-white py-16 md:py-24">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-7">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Editorial Story & CTA (6 Cols) */}
          <div className="lg:col-span-6" data-aos="fade-up">
            {/* Eyebrow Pill */}
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#1658ff]/20 bg-[#f6f9ff] px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-[#0023c9]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#1658ff]" />
              <span>About STR Sourcing</span>
            </div>

            {/* Section Title */}
            <h2 className="text-3xl font-extrabold leading-[1.15] tracking-tight text-slate-900 sm:text-4xl lg:text-[2.75rem]">
              Global Sourcing Built on{" "}
              <span className="bg-[linear-gradient(90deg,#0023c9_0%,#1658ff_85%)] bg-clip-text text-transparent">
                Integrity &amp; Excellence
              </span>
            </h2>

            {/* Description */}
            <p className="mt-5 text-[15.5px] leading-[1.75] text-slate-600">
              At STR Sourcing, we are a global sourcing and export company
              anchored by three core values:{" "}
              <strong className="font-bold text-slate-900">
                Sustainability
              </strong>
              ,{" "}
              <strong className="font-bold text-slate-900">Trustworthy</strong>{" "}
              execution, and social{" "}
              <strong className="font-bold text-slate-900">
                Responsibility
              </strong>
              . These principles define who we are and how we work—delivering
              world-class products with transparency and long-term impact.
            </p>

            {/* Mission Quote Callout */}
            <div className="mt-6 rounded-r-2xl border-l-4 border-[#0023c9] bg-[#f6f9ff] px-5 py-4">
              <p className="text-[15px] font-semibold italic text-[#030e3d]">
                “Together, let’s craft a future woven with excellence.”
              </p>
            </div>

            {/* Highlight Pills */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center gap-2.5 rounded-full border border-[#1658ff]/15 bg-[#f8faff] px-4 py-2 text-xs font-bold text-slate-800 sm:text-[13px]">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[linear-gradient(135deg,#0023c9_0%,#1658ff_100%)] text-[11px] font-extrabold text-white">
                  ✓
                </span>
                <span>End-to-End Export &amp; QA</span>
              </div>

              <div className="inline-flex items-center gap-2.5 rounded-full border border-[#1658ff]/15 bg-[#f8faff] px-4 py-2 text-xs font-bold text-slate-800 sm:text-[13px]">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[linear-gradient(135deg,#0023c9_0%,#1658ff_100%)] text-[11px] font-extrabold text-white">
                  ✓
                </span>
                <span>Audited Global Partners</span>
              </div>
            </div>

            {/* Primary Pill CTA Button */}
            <div className="mt-8">
              <button
                type="button"
                onClick={handleClick}
                className="group inline-flex cursor-pointer items-center gap-3 rounded-full bg-[linear-gradient(95deg,#0023c9_0%,#1658ff_85%)] py-2 pl-6 pr-2.5 text-[15px] font-bold text-white shadow-[0_12px_28px_-6px_rgba(0,35,201,0.38)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_34px_-6px_rgba(0,35,201,0.48)]"
              >
                <span>Read More</span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#0023c9] transition-transform duration-300 group-hover:translate-x-0.5">
                  <IoIosArrowForward />
                </span>
              </button>
            </div>
          </div>

          {/* Right Column: Clean Asymmetric Bento Grid (6 Cols) */}
          <div
            className="grid grid-cols-1 gap-5 sm:grid-cols-12 lg:col-span-6"
            data-aos="fade-up"
            data-aos-delay="150"
          >
            {/* Left Tall Image Card (Full Height, Uncropped - 6 Cols) */}
            <div className="group relative min-h-[340px] overflow-hidden rounded-[26px] border border-[#1658ff]/15 bg-slate-100 shadow-[0_20px_44px_-16px_rgba(15,23,42,0.16)] sm:col-span-6 sm:min-h-[450px]">
              <img
                src="/img/banner/about-us-font.jpg"
                alt="Design Your Destiny"
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>

            {/* Right Stacked Cards (6 Cols) */}
            <div className="flex flex-col gap-5 sm:col-span-6">
              {/* Top Brand Journey Card */}
              <div className="group relative flex min-h-[260px] flex-1 flex-col justify-end overflow-hidden rounded-[26px] border border-[#1658ff]/20 p-7 text-white shadow-[0_20px_44px_-14px_rgba(0,35,201,0.28)]">
                <img
                  src="/img/banner/about-us-back.jpg"
                  alt="STR Global Operations"
                  className="absolute inset-0 z-[1] h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div
                  className="absolute inset-0 z-[2]"
                  style={{
                    background:
                      "linear-gradient(165deg, rgba(0, 35, 201, 0.72) 0%, rgba(3, 14, 64, 0.9) 100%)",
                  }}
                />
                <div className="relative z-[3]">
                  <span className="text-xs font-bold uppercase tracking-widest text-blue-200">
                    Begin Your
                  </span>
                  <h3 className="mt-1 text-3xl font-extrabold tracking-tight text-white">
                    Journey
                  </h3>
                  <span className="mt-1 block text-sm font-medium text-blue-100/90">
                    With Our Company
                  </span>
                </div>
              </div>

              {/* Bottom S-T-R Pillars Card */}
              <div className="rounded-[26px] border border-[#1658ff]/15 bg-[linear-gradient(135deg,#f6f9ff_0%,#eef4ff_100%)] p-6 shadow-[0_14px_32px_-14px_rgba(0,35,201,0.14)]">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    {["S", "T", "R"].map((letter) => (
                      <span
                        key={letter}
                        className="flex h-9 w-9 items-center justify-center rounded-xl bg-[linear-gradient(135deg,#0023c9_0%,#1658ff_100%)] text-sm font-black text-white shadow-[0_6px_14px_-4px_rgba(0,35,201,0.45)]"
                      >
                        {letter}
                      </span>
                    ))}
                  </div>
                  <span className="rounded-full border border-[#1658ff]/20 bg-white px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#0023c9]">
                    Core Values
                  </span>
                </div>

                <p className="mt-4 text-[13.5px] font-bold text-slate-800">
                  Sustainability • Trustworthy • Responsibility
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;