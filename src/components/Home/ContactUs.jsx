"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  FiMapPin,
  FiMail,
  FiCopy,
  FiCheck,
  FiGlobe,
  FiArrowUpRight,
  FiClock,
} from "react-icons/fi";
import Aos from "aos";
import "aos/dist/aos.css";

const locations = [
  {
    id: "bd",
    badge: "Head Office • South Asia",
    country: "Bangladesh (Head Office)",
    shortName: "Bangladesh",
    city: "Dhaka • GMT+6",
    address: "House# 1/B, Road# 10, Nikunja 2, Khilket, Dhaka-1229",
    email: "info@strsourcing.com",
    isHQ: true,
  },
  {
    id: "usa",
    badge: "North America Hub",
    country: "USA (Contact Address)",
    shortName: "USA",
    city: "Indiana • EST",
    address: "7829 Cardinal Cove North, Indianapolis, IN-46256",
    email: "usa.info@strsourcing.com",
    isHQ: false,
  },
  {
    id: "de",
    badge: "European Hub",
    country: "Germany (Contact Address)",
    shortName: "Germany",
    city: "Frankfurt • CET",
    address: "Adam-Opel-Straße 24, 60386, Frankfurt am Main",
    email: "germany.info@strsourcing.com",
    isHQ: false,
  },
];

const ContactUs = () => {
  const [copiedEmail, setCopiedEmail] = useState("");
  const [selectedHub, setSelectedHub] = useState("bd");

  useEffect(() => {
    Aos.init({ duration: 900, once: true });
  }, []);

  const handleCopyEmail = (e, email) => {
    e.stopPropagation();
    navigator.clipboard?.writeText(email);
    setCopiedEmail(email);
    setTimeout(() => setCopiedEmail(""), 2200);
  };

  const activeLocation =
    locations.find((loc) => loc.id === selectedHub) || locations[0];

  return (
    <section className="relative overflow-hidden border-[#1658ff]/10 bg-[linear-gradient(180deg,#ffffff_0%,#f6f9ff_100%)] py-16 md:py-24">
      {/* Subtle Ambient Cobalt Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-12 h-96 w-96 rounded-full bg-[rgb(0_35_201/6%)] blur-3xl"
      />

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-7">
        {/* Editorial Header */}
        <div
          className="mb-12 flex flex-col items-start justify-between gap-7 md:mb-14 lg:flex-row lg:items-end"
          data-aos="fade-up"
        >
          <div className="max-w-2xl">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#1658ff]/20 bg-white px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.08em] text-[#0023c9] shadow-[0_2px_10px_rgba(0,35,201,0.06)]">
              <FiGlobe className="text-sm text-[#1658ff]" />
              <span>Global Presence</span>
            </div>

            <h2 className="text-[clamp(2rem,3.3vw,2.85rem)] font-extrabold leading-[1.14] tracking-[-0.02em] text-slate-900">
              Contact{" "}
              <span className="bg-[linear-gradient(90deg,rgb(0_35_201/94%)_0%,#1658ff_85%)] bg-clip-text text-transparent">
                Us
              </span>
            </h2>

            <p className="mt-3.5 text-[15.5px] leading-[1.68] text-slate-600">
              Have questions or want to collaborate? Reach out to any of our
              regional offices — we’re here to support you every step of the
              way.
            </p>
          </div>

          <Link
            href="/contact-us"
            className="group inline-flex shrink-0 items-center gap-3 rounded-full bg-[linear-gradient(95deg,rgb(0_35_201/94%)_0%,#1658ff_85%)] py-2.5 pl-6 pr-2.5 text-sm font-bold text-white no-underline shadow-[0_12px_28px_-6px_rgba(0,35,201,0.38)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_34px_-6px_rgba(0,35,201,0.48)]"
          >
            <span>Send Direct Inquiry</span>
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-base text-[#0023c9] transition-transform duration-300 group-hover:rotate-45">
              <FiArrowUpRight />
            </span>
          </Link>
        </div>

        {/* Main Split Layout (12-Column Grid) */}
        <div className="grid grid-cols-1 items-stretch gap-7 lg:grid-cols-12 lg:gap-8">
          {/* Left: Interactive Office Location Cards (5 Cols) */}
          <div
            className="flex flex-col justify-between gap-4 lg:col-span-5"
            data-aos="fade-up"
            data-aos-delay="100"
          >
            {locations.map((loc) => {
              const isSelected = selectedHub === loc.id;
              const isCopied = copiedEmail === loc.email;

              return (
                <article
                  key={loc.id}
                  onClick={() => setSelectedHub(loc.id)}
                  className={`group relative cursor-pointer overflow-hidden rounded-[24px] border p-6 transition-all duration-300 ${
                    isSelected
                      ? "border-[rgb(0_35_201/94%)] bg-white shadow-[0_22px_48px_-14px_rgba(0,35,201,0.2)] ring-1 ring-[rgb(0_35_201/30%)]"
                      : "border-[#1658ff]/15 bg-white/85 shadow-[0_14px_34px_-16px_rgba(0,35,201,0.08)] hover:-translate-y-0.5 hover:border-[#1658ff]/35 hover:bg-white"
                  }`}
                >
                  {/* Active Left Cobalt Accent Bar */}
                  <div
                    aria-hidden="true"
                    className={`absolute bottom-0 left-0 top-0 w-1.5 bg-[linear-gradient(180deg,rgb(0_35_201/94%)_0%,#1658ff_100%)] transition-opacity duration-300 ${
                      isSelected ? "opacity-100" : "opacity-0 group-hover:opacity-40"
                    }`}
                  />

                  {/* Top Row: Region Badge + Copy Email Button */}
                  <div className="flex flex-wrap items-center justify-between gap-2.5">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider ${
                        loc.isHQ
                          ? "bg-[linear-gradient(95deg,rgb(0_35_201/94%)_0%,#1658ff_85%)] text-white shadow-[0_6px_14px_-4px_rgba(0,35,201,0.4)]"
                          : "border border-[#1658ff]/20 bg-[#f6f9ff] text-[#0023c9]"
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          loc.isHQ ? "bg-white" : "bg-[#1658ff]"
                        }`}
                      />
                      <span>{loc.badge}</span>
                    </span>

                    <button
                      type="button"
                      onClick={(e) => handleCopyEmail(e, loc.email)}
                      title="Copy email address"
                      className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold transition-all duration-200 ${
                        isCopied
                          ? "border-emerald-500/30 bg-emerald-50 text-emerald-700"
                          : "border-slate-200 bg-slate-50 text-slate-600 hover:border-[#1658ff]/35 hover:bg-[#f1f5ff] hover:text-[#0023c9]"
                      }`}
                    >
                      {isCopied ? (
                        <>
                          <FiCheck className="text-xs" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <FiCopy className="text-xs" />
                          <span>Copy Email</span>
                        </>
                      )}
                    </button>
                  </div>

                  {/* Office Country Title */}
                  <h3 className="mt-3.5 text-lg font-extrabold tracking-tight text-slate-900 sm:text-[19px]">
                    {loc.country}
                  </h3>

                  {/* Address & Direct Mailto Link */}
                  <div className="mt-3 space-y-2 text-[14px] text-slate-600">
                    <div className="flex items-start gap-2.5 leading-relaxed">
                      <FiMapPin className="mt-1 shrink-0 text-[15px] text-[#1658ff]" />
                      <span>{loc.address}</span>
                    </div>

                    <div className="flex items-center gap-2.5">
                      <FiMail className="shrink-0 text-[15px] text-[#1658ff]" />
                      <a
                        href={`mailto:${loc.email}?subject=Inquiry&body=Hello, I’d like to...`}
                        onClick={(e) => e.stopPropagation()}
                        className="font-semibold text-[#0023c9] no-underline transition-colors hover:text-[#1658ff] hover:underline"
                      >
                        {loc.email}
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Right: Framed Global Network Map (7 Cols) */}
          <div
            className="flex flex-col justify-between overflow-hidden rounded-[28px] border border-[#1658ff]/15 bg-white shadow-[0_24px_56px_-16px_rgba(3,14,64,0.16)] lg:col-span-7"
            data-aos="fade-up"
            data-aos-delay="180"
          >
            {/* Top Signature Cobalt Status Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 bg-[linear-gradient(95deg,#030e3d_0%,rgb(0_35_201/94%)_60%,#1658ff_100%)] px-6 py-4 text-white">
              <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-wider text-blue-50 sm:text-[13px]">
                <span className="relative flex h-2.5 w-2.5 shrink-0">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-300 opacity-75" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
                </span>
                <span>Connected Global Supply Network</span>
              </div>

              <span className="rounded-full border border-white/25 bg-white/15 px-3.5 py-1 text-xs font-extrabold tracking-wide text-white backdrop-blur-sm">
                3 Regional Hubs
              </span>
            </div>

            {/* Map Viewport */}
            <div className="relative flex flex-1 items-center justify-center bg-[#f4f8ff] p-4 sm:p-6">
              <img
                src="/img/banner/map.jpg"
                alt="STR Global Office Locations Map — USA, Germany, Bangladesh"
                className="max-h-[370px] w-full rounded-2xl object-contain"
              />

              {/* Active Hub Floating Telemetry Pill */}
              <div className="absolute bottom-6 left-6 hidden items-center gap-2.5 rounded-full border border-[#1658ff]/20 bg-white/95 px-4 py-2 text-xs font-bold text-slate-800 shadow-[0_10px_24px_-6px_rgba(3,14,64,0.18)] backdrop-blur-md sm:inline-flex">
                <FiClock className="text-sm text-[#0023c9]" />
                <span>Active Hub: {activeLocation.shortName}</span>
                <span className="text-slate-300">•</span>
                <span className="text-[#1658ff]">{activeLocation.city}</span>
              </div>
            </div>

            {/* Bottom Interactive Hub Selector & Timezone Footer */}
            <div className="flex flex-col items-start justify-between gap-4 border-t border-slate-100 bg-white px-6 py-4 sm:flex-row sm:items-center">
              <div className="flex flex-wrap items-center gap-2">
                {locations.map((loc) => {
                  const isSelected = selectedHub === loc.id;
                  return (
                    <button
                      key={loc.id}
                      type="button"
                      onClick={() => setSelectedHub(loc.id)}
                      className={`inline-flex cursor-pointer items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-bold transition-all duration-200 ${
                        isSelected
                          ? "bg-[linear-gradient(95deg,rgb(0_35_201/94%)_0%,#1658ff_85%)] text-white shadow-[0_6px_16px_-4px_rgba(0,35,201,0.42)]"
                          : "border border-slate-200 bg-[#f8faff] text-slate-700 hover:border-[#1658ff]/35 hover:text-[#0023c9]"
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          isSelected ? "bg-white" : "bg-[#1658ff]"
                        }`}
                      />
                      <span>{loc.shortName}</span>
                    </button>
                  );
                })}
              </div>

              <span className="text-xs font-semibold tracking-wide text-slate-500">
                Dhaka • Frankfurt • Indiana
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactUs;