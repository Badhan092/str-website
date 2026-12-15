"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  FiCalendar,
  FiHeart,
  FiMonitor,
  FiActivity,
  FiLifeBuoy,
  FiArrowUpRight,
  FiCheckCircle,
} from "react-icons/fi";
import AOS from "aos";
import "aos/dist/aos.css";

const csrData = [
  {
    id: 1,
    number: "01",
    year: "2024",
    category: "Disaster Relief",
    partner: "As-Sunnah Foundation",
    icon: FiLifeBuoy,
    title: "Supporting Communities in Crisis: Flood Relief Efforts (2024)",
    image: "/img/csr/1.jpg",
    alt: "Flood Relief",
    paragraphs: [
      "At STR Sourcing, we believe in giving back to the communities we serve. As part of our ongoing Corporate Social Responsibility initiatives, we proudly supported the flood-affected communities by contributing to the As-Sunnah Foundation, a trusted and active humanitarian organization.",
      "Our donation aims to assist in providing emergency relief, shelter, clean water, and essential supplies to those devastated by recent floods. We stand in solidarity with the affected families and remain committed to helping build resilience and recovery through meaningful partnerships.",
      "This effort is a reflection of our values — compassion, responsibility, and community support — and we will continue to contribute to causes that uplift and protect those in need.",
    ],
  },
  {
    id: 2,
    number: "02",
    year: "2025",
    category: "Accessibility & Welfare",
    partner: "Community Mobility Aid",
    icon: FiHeart,
    title: "Empowering Mobility, Supporting Dignity (2025)",
    image: "/img/csr/3.jpg",
    alt: "Empowering Mobility",
    paragraphs: [
      "As part of our ongoing commitment to social welfare, STR Sourcing donated a wheelchair to a person with a disability, helping restore mobility, independence, and dignity.",
      "We believe that everyone deserves the opportunity to live a life of freedom and self-respect. Through this small yet impactful gesture, we aim to support individuals in overcoming physical challenges and living more fulfilling lives.",
      "At STR Sourcing, we remain dedicated to inclusive initiatives that uplift underrepresented and vulnerable members of society. Supporting accessibility and dignity for all is not just a responsibility — it's part of who we are.",
    ],
  },
  {
    id: 3,
    number: "03",
    year: "2025",
    category: "Education & Inclusion",
    partner: "Youth Digital Empowerment",
    icon: FiMonitor,
    title: "Bridging the Digital Divide for Future Generations (2025)",
    image: "/img/csr/4.jpg",
    alt: "Bridging the Digital Divide",
    paragraphs: [
      "At STR Sourcing, we believe education is the foundation of a better tomorrow. As part of our commitment to educational empowerment and digital inclusion, we proudly donated a computer to support the education of children in need.",
      "This initiative aims to provide students with access to essential digital tools, helping them pursue their studies, explore new learning opportunities, and stay connected in an increasingly technology-driven world.",
      "By investing in the education of today’s youth, we are investing in a brighter, more equitable future. STR Sourcing remains dedicated to supporting underprivileged students and breaking barriers to learning through technology and innovation.",
    ],
  },
  {
    id: 4,
    number: "04",
    year: "2025",
    category: "Healthcare Support",
    partner: "AUSTAA Medical Donation Fund",
    icon: FiActivity,
    title: "Supporting Life-Saving Medical Care (2025)",
    image: "/img/csr/2.jpg",
    alt: "Supporting Life-Saving Medical Care",
    paragraphs: [
      "At STR Sourcing, we are committed to making a meaningful difference in people’s lives. As part of our CSR initiatives focused on health and community welfare, we contributed to the AUSTAA Medical Donation Fund to support the treatment of a cancer patient in critical need.",
      "We recognize that access to life-saving medical care is a fundamental right, and we are honored to play a small role in supporting this fight against cancer. Through our donation, we aim to help ease the financial burden on the patient’s family and provide hope during a challenging journey.",
      "This initiative aligns with our belief that businesses have a responsibility to support the well-being of individuals and communities beyond the workplace. We thank the Ahsanullah University of Science and Technology Alumni Association (AUSTAA) for their compassionate leadership in organizing this support.",
      "Together, we can be a part of something bigger — giving the gift of care and solidarity when it matters most.",
    ],
  },
];

const CSRCard = () => {
  const [selectedYear, setSelectedYear] = useState("All");

  useEffect(() => {
    AOS.init({ duration: 900, once: true });
  }, []);

  const years = ["All", ...Array.from(new Set(csrData.map((item) => item.year)))];

  const filteredInitiatives =
    selectedYear === "All"
      ? csrData
      : csrData.filter((item) => item.year === selectedYear);

  return (
    <section className="relative overflow-hidden bg-[linear-gradient(180deg,#ffffff_0%,#f6f9ff_100%)] py-14 md:py-24">
      {/* Subtle Ambient Soft-Blue Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-28 top-32 h-96 w-96 rounded-full bg-[rgb(0_35_201/5%)] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-32 h-96 w-96 rounded-full bg-[#38bdf8]/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-7">
        {/* Split Editorial Header + Year Filter Dock */}
        <div
          className="mb-12 flex flex-col items-start justify-between gap-6 border-b border-slate-100 pb-8 md:mb-14 lg:flex-row lg:items-end"
          data-aos="fade-up"
        >
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#1658ff]/20 bg-[#f6f9ff] px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.08em] text-[#0023c9]">
              <span className="h-1.5 w-1.5 rounded-full bg-[rgb(0_35_201/94%)]" />
              <span>Community Impact Chronicles</span>
            </div>

            <h2 className="text-[clamp(1.9rem,3.2vw,2.75rem)] font-extrabold leading-[1.15] tracking-[-0.025em] text-slate-900">
              Our Social Welfare{" "}
              <span className="bg-[linear-gradient(95deg,rgb(0_35_201/94%)_0%,#1658ff_85%)] bg-clip-text text-transparent">
                Initiatives
              </span>
            </h2>
          </div>

          {/* Interactive Year Filter Pills */}
          <div className="flex flex-wrap items-center gap-2 rounded-full border border-[#1658ff]/15 bg-white p-1.5 shadow-[0_8px_24px_-10px_rgba(3,14,64,0.08)]">
            {years.map((year) => {
              const isActive = selectedYear === year;
              return (
                <button
                  key={year}
                  type="button"
                  onClick={() => setSelectedYear(year)}
                  className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-extrabold transition-all duration-200 ${
                    isActive
                      ? "bg-[linear-gradient(95deg,rgb(0_35_201/94%)_0%,#1658ff_85%)] text-white shadow-[0_6px_16px_-4px_rgba(0,35,201,0.4)]"
                      : "text-slate-600 hover:bg-[#f4f8ff] hover:text-[#0023c9]"
                  }`}
                >
                  {year === "All"
                    ? `All Initiatives (${String(csrData.length).padStart(2, "0")})`
                    : `${year} Programs`}
                </button>
              );
            })}
          </div>
        </div>

        {/* Alternating Editorial Story Chronicles */}
        <div className="space-y-12 md:space-y-16">
          {filteredInitiatives.map((item, index) => {
            const Icon = item.icon;
            const isEven = index % 2 === 1;

            return (
              <article
                key={item.id}
                data-aos="fade-up"
                className="group relative overflow-hidden rounded-[32px] border border-[#1658ff]/15 bg-white p-5 shadow-[0_24px_56px_-18px_rgba(3,14,64,0.1)] transition-all duration-300 hover:border-[rgb(0_35_201/35%)] hover:shadow-[0_30px_64px_-16px_rgba(0,35,201,0.16)] sm:p-7 lg:p-9"
              >
                {/* Oversized Subtle Background Index Numeral */}
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute -bottom-4 select-none text-8xl font-black leading-none text-[#0023c9]/[0.04] transition-colors duration-300 group-hover:text-[#0023c9]/[0.07] ${
                    isEven ? "left-8" : "right-8"
                  }`}
                >
                  {item.number}
                </span>

                <div className="relative z-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
                  {/* Framed Photography Column (Alternates Left / Right on Desktop) */}
                  <div
                    className={`lg:col-span-5 ${
                      isEven ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <div className="rounded-[24px] border border-[#1658ff]/15 bg-[#f6f9ff] p-2.5 sm:p-3">
                      <div className="relative overflow-hidden rounded-[18px]">
                        <img
                          src={item.image}
                          alt={item.alt}
                          className="h-[290px] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] sm:h-[370px]"
                        />

                        {/* Subtle Bottom Scrim */}
                        <div
                          className="pointer-events-none absolute inset-0"
                          style={{
                            background:
                              "linear-gradient(180deg, rgba(3, 14, 64, 0.12) 0%, transparent 48%, rgba(3, 14, 64, 0.78) 100%)",
                          }}
                        />

                        {/* Top Floating Index & Year Pill */}
                        <div className="absolute left-3.5 right-3.5 top-3.5 flex items-center justify-between gap-2">
                          <span className="rounded-full border border-white/25 bg-[#030e3d]/65 px-3 py-1 text-[11px] font-black tracking-wider text-white backdrop-blur-md">
                            {item.number}
                          </span>

                          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/95 px-3 py-1 text-[11px] font-extrabold text-[#0023c9] shadow-xs backdrop-blur-sm">
                            <FiCalendar className="text-xs text-[#1658ff]" />
                            <span>{item.year}</span>
                          </span>
                        </div>

                        {/* Bottom Partner Attribution Bar */}
                        <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2 rounded-xl border border-white/20 bg-white/15 px-3.5 py-2.5 text-white backdrop-blur-md">
                          <div className="flex items-center gap-2 text-xs font-bold">
                            <FiCheckCircle className="shrink-0 text-blue-200" />
                            <span className="truncate">{item.partner}</span>
                          </div>

                          <span className="shrink-0 rounded-full bg-white px-2.5 py-0.5 text-[10px] font-black uppercase tracking-wider text-[#0023c9]">
                            {item.category}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Narrative Content Column */}
                  <div
                    className={`lg:col-span-7 ${
                      isEven ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    {/* Category & Icon Eyebrow */}
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,rgb(0_35_201/94%)_0%,#1658ff_100%)] text-base text-white shadow-[0_8px_20px_-6px_rgba(0,35,201,0.4)]">
                        <Icon />
                      </span>

                      <span className="inline-flex items-center gap-2 rounded-full border border-[#1658ff]/20 bg-[#f6f9ff] px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#0023c9]">
                        <span>Initiative {item.number}</span>
                        <span className="text-slate-300">•</span>
                        <span>{item.category}</span>
                      </span>
                    </div>

                    {/* Initiative Headline */}
                    <h3 className="mt-5 text-[clamp(1.45rem,2.4vw,2rem)] font-extrabold leading-[1.22] tracking-[-0.02em] text-slate-900 transition-colors group-hover:text-[#0023c9]">
                      {item.title}
                    </h3>

                    {/* Story Paragraphs */}
                    <div className="mt-5 space-y-3.5 border-t border-slate-100 pt-5 text-[15px] leading-[1.82] text-slate-600 sm:text-[15.5px]">
                      {item.paragraphs.map((text, pIdx) => (
                        <p key={pIdx}>{text.trim()}</p>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Closing Community Partnership Banner */}
        <div
          data-aos="fade-up"
          className="mt-16 flex flex-col items-start justify-between gap-6 rounded-[28px] bg-[linear-gradient(145deg,#030e3d_0%,rgb(0_35_201/94%)_58%,#1658ff_100%)] p-8 text-white shadow-[0_24px_54px_-14px_rgba(0,35,201,0.34)] sm:p-10 lg:flex-row lg:items-center"
        >
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/15 px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-widest text-blue-100 backdrop-blur-sm">
              Shared Responsibility
            </span>

            <h3 className="mt-3 text-2xl font-extrabold tracking-tight text-white sm:text-[1.75rem]">
              Partner With Us for Ethical &amp; Community-Driven Sourcing
            </h3>

            <p className="mt-2 text-[14.5px] leading-relaxed text-blue-100/90">
              Every sourcing partnership with STR strengthens worker welfare,
              education, and grassroots resilience across Bangladesh.
            </p>
          </div>

          <Link
            href="/contact-us"
            className="group inline-flex shrink-0 items-center gap-3 rounded-full bg-white py-2.5 pl-6 pr-2.5 text-xs font-extrabold uppercase tracking-wider text-[#0023c9] no-underline shadow-md transition-all duration-300 hover:-translate-y-0.5"
          >
            <span>Connect With Our Team</span>
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[rgb(0_35_201/94%)] text-sm text-white transition-transform duration-300 group-hover:rotate-45">
              <FiArrowUpRight />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CSRCard;