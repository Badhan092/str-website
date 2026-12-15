"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import {
  FiSearch,
  FiLayers,
  FiMessageSquare,
  FiShield,
  FiCheckCircle,
  FiCheck,
  FiArrowUpRight,
} from "react-icons/fi";
import AOS from "aos";
import "aos/dist/aos.css";

const responsibilities = [
  {
    number: "01",
    stage: "Partner Discovery",
    icon: FiSearch,
    title: "Sourcing",
    items: [
      "Find new factories and production units for new and existing products",
      "Arrange vetted back-up factories for existing styles to ensure continuity",
    ],
  },
  {
    number: "02",
    stage: "Prototyping",
    icon: FiLayers,
    title: "Sample Development",
    items: [
      "Manage the complete sample and buyer approval process across all factories",
      "Provide rapid sample development support within two working weeks",
    ],
  },
  {
    number: "03",
    stage: "Coordination",
    icon: FiMessageSquare,
    title: "Merchandising",
    items: [
      "Liaise directly with factories on all day-to-day production issues",
      "Communicate and report live production status to customers while resolving bottlenecks proactively",
    ],
  },
  {
    number: "04",
    stage: "Governance",
    icon: FiShield,
    title: "Compliance",
    items: [
      "Develop compliance standards in new factories to meet international customer benchmarks",
      "Maintain ongoing social, safety, and environmental compliance across all production facilities",
    ],
  },
  {
    number: "05",
    stage: "Inspection",
    icon: FiCheckCircle,
    title: "Quality Control",
    items: [
      "Provide dedicated in-line quality inspections at all partner factories",
      "Conduct rigorous final AQL audits prior to shipment release",
    ],
  },
];

const ResponsibilitiesList = () => {
  useEffect(() => {
    AOS.init({ duration: 900, once: true });
  }, []);

  return (
    <section className="relative overflow-hidden bg-[linear-gradient(180deg,#f5f9ff_0%,#ffffff_100%)] py-16 md:py-24">
      {/* Subtle Ambient Soft-Blue Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-16 h-96 w-96 rounded-full bg-[rgb(0_35_201/5%)] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-16 h-96 w-96 rounded-full bg-[#38bdf8]/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-7">
        {/* Split Editorial Header */}
        <div
          className="mb-12 flex flex-col items-start justify-between gap-6 md:mb-14 lg:flex-row lg:items-end"
          data-aos="fade-up"
        >
          <div>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#1658ff]/20 bg-white px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.08em] text-[#0023c9] shadow-[0_2px_10px_rgba(0,35,201,0.05)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[rgb(0_35_201/94%)]" />
              <span>Operational Workflow</span>
            </div>

            <h2 className="text-[clamp(2rem,3.3vw,2.85rem)] font-extrabold leading-[1.14] tracking-[-0.025em] text-slate-900">
              How We{" "}
              <span className="bg-[linear-gradient(95deg,rgb(0_35_201/94%)_0%,#1658ff_85%)] bg-clip-text text-transparent">
                Deliver Accountability
              </span>
            </h2>
          </div>

          <p className="max-w-lg text-[15.5px] leading-[1.7] text-slate-600">
            Five structured operational checkpoints governing factory
            selection, rapid sampling, compliance, and final AQL quality
            sign-off.
          </p>
        </div>

        {/* 3×2 Symmetrical Architectural Bento Grid (5 Stages + 1 Signature Cobalt CTA Card) */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {responsibilities.map((res, index) => {
            const Icon = res.icon;
            return (
              <article
                key={res.number}
                data-aos="fade-up"
                data-aos-delay={(index % 3) * 90}
                className="group relative flex flex-col justify-between overflow-hidden rounded-[28px] border border-[#1658ff]/15 bg-white p-7 shadow-[0_18px_42px_-16px_rgba(3,14,64,0.1)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[rgb(0_35_201/38%)] hover:shadow-[0_28px_56px_-14px_rgba(0,35,201,0.2)] sm:p-8"
              >
                {/* Top Hover Accent Line */}
                <div
                  aria-hidden="true"
                  className="absolute left-0 right-0 top-0 h-1 bg-[linear-gradient(90deg,rgb(0_35_201/94%)_0%,#1658ff_100%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />

                {/* Oversized Subtle Background Stage Numeral */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-3 right-5 select-none text-7xl font-black leading-none text-[#0023c9]/[0.045] transition-colors duration-300 group-hover:text-[#0023c9]/[0.08]"
                >
                  {res.number}
                </span>

                <div className="relative z-10">
                  {/* Top Header Row: Icon Box + Stage Badge */}
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#1658ff]/15 bg-[#f4f8ff] text-lg text-[#0023c9] transition-all duration-300 group-hover:scale-105 group-hover:border-transparent group-hover:bg-[linear-gradient(135deg,rgb(0_35_201/94%)_0%,#1658ff_100%)] group-hover:text-white group-hover:shadow-[0_10px_22px_-6px_rgba(0,35,201,0.42)]">
                      <Icon />
                    </div>

                    <span className="rounded-full border border-[#1658ff]/15 bg-[#f7faff] px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#0023c9]">
                      {res.number} • {res.stage}
                    </span>
                  </div>

                  {/* Card Title */}
                  <h3 className="mt-6 text-xl font-extrabold tracking-tight text-slate-900 transition-colors group-hover:text-[#0023c9]">
                    {res.title}
                  </h3>

                  {/* Deliverable Checklist */}
                  <ul className="mt-5 space-y-3.5 border-t border-slate-100 pt-5">
                    {res.items.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-3 text-[14.5px] leading-[1.7] text-slate-600"
                      >
                        <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[linear-gradient(135deg,rgb(0_35_201/94%)_0%,#1658ff_100%)] text-[11px] text-white shadow-2xs">
                          <FiCheck />
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Bottom Micro Progress Accent */}
                <div className="relative z-10 mt-7 flex items-center gap-2 pt-2">
                  <span className="h-1 w-7 rounded-full bg-[#1658ff]/25 transition-all duration-300 group-hover:w-14 group-hover:bg-[rgb(0_35_201/94%)]" />
                  <span className="h-1 w-1.5 rounded-full bg-[#1658ff]/20" />
                </div>
              </article>
            );
          })}

          {/* 6th Bento Tile: Signature Cobalt Action & Sampling Consultation Card */}
          <Link
            href="/contact-us"
            data-aos="fade-up"
            data-aos-delay="180"
            className="group relative flex flex-col justify-between overflow-hidden rounded-[28px] bg-[linear-gradient(145deg,#030e3d_0%,rgb(0_35_201/94%)_58%,#1658ff_100%)] p-7 text-white no-underline shadow-[0_24px_54px_-14px_rgba(0,35,201,0.38)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_30px_64px_-12px_rgba(0,35,201,0.48)] sm:p-8"
          >
            {/* Ambient Decorative Ring */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-14 -right-14 h-48 w-48 rounded-full border border-white/15 bg-white/[0.05]"
            />

            <div className="relative z-10">
              <div className="flex items-center justify-between gap-3">
                <span className="rounded-full border border-white/25 bg-white/15 px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-blue-100 backdrop-blur-sm">
                  06 • Start Your Order
                </span>

                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-base text-[#0023c9] shadow-sm transition-transform duration-300 group-hover:rotate-45">
                  <FiArrowUpRight />
                </span>
              </div>

              <h3 className="mt-6 text-2xl font-extrabold leading-snug tracking-tight text-white">
                Ready to Launch Your Next Collection?
              </h3>

              <p className="mt-3 text-[14.5px] leading-[1.75] text-blue-100/90">
                Share your tech packs or sourcing requirements—our team delivers
                initial sample development within two working weeks.
              </p>
            </div>

            <div className="relative z-10 mt-7 flex items-center justify-between border-t border-white/15 pt-5 text-xs font-extrabold uppercase tracking-wider text-white">
              <span>Request Sourcing Support</span>
              <FiArrowUpRight className="text-base transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ResponsibilitiesList;