"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { FiCalendar, FiArrowUpRight, FiMapPin } from "react-icons/fi";
import AOS from "aos";
import "aos/dist/aos.css";

const Events = [
  {
    id: 1,
    number: "01",
    category: "Trade Exhibition",
    location: "Dhaka, Bangladesh",
    title:
      "Participate in the Bangladesh Edition of Textile Series of Expo 2025",
    description:
      "Bangladesh's thriving denim industry possesses unparalleled quality, versatility, and capacity. To promote these aspects of the industry and brand Bangladesh, The Bangladesh Denim Expo came into being in 2014. Today, this premier international platform is influencing sustainability, innovation, and creativity in the denim community worldwide. From STR Sourcing we always appreciate and get updated with the new technology and innovation.",
    date: "May 20, 2025",
    image: "/img/events/denim.jpg",
  },
  {
    id: 2,
    number: "02",
    category: "Cultural Milestone",
    location: "STR Headquarters",
    title: "Boishakhi Office Celebration & Cultural Program",
    description:
      "End the day with a soulful evening of Baul songs, folk music, and cultural performances by colleagues to honor the spirit of Pohela Boishakh.",
    date: "April 14, 2025",
    image: "/img/events/03.jpg",
  },
  {
    id: 3,
    number: "03",
    category: "Sector Delegation",
    location: "BTA Exhibition",
    title:
      "Our team had the privilege of visiting the Exhibition organized by BTA",
    description:
      "Our team had the privilege of visiting the Exhibition organized by the Bangladesh Tanners Association (BTA). The event brought together key stakeholders from the leather and tannery sector, showcasing the latest innovations, sustainable practices, and opportunities for future growth.",
    date: "June 21, 2025",
    image: "/img/events/leather.jpg",
  },
];

const NewsEventCard = () => {
  useEffect(() => {
    AOS.init({ duration: 900, once: true });
  }, []);

  return (
    <div className="w-full">
      {/* Split Editorial Section Header */}
      <div
        className="mb-12 flex flex-col items-start justify-between gap-6 md:mb-14 lg:flex-row lg:items-end"
        data-aos="fade-up"
      >
        <div>
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#1658ff]/20 bg-[#f6f9ff] px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.08em] text-[#0023c9]">
            <span className="h-1.5 w-1.5 rounded-full bg-[rgb(0_35_201/94%)]" />
            <span>Exhibitions &amp; Milestones</span>
          </div>

          <h2 className="text-[clamp(2rem,3.3vw,2.85rem)] font-extrabold leading-[1.14] tracking-[-0.025em] text-slate-900">
            Featured{" "}
            <span className="bg-[linear-gradient(95deg,rgb(0_35_201/94%)_0%,#1658ff_85%)] bg-clip-text text-transparent">
              Events
            </span>
          </h2>
        </div>

        <p className="max-w-lg text-[15.5px] leading-[1.7] text-slate-600">
          Highlights from international textile expos, industry delegations, and
          team celebrations across STR Sourcing.
        </p>
      </div>

      {/* 3-Column Architectural Event Grid */}
      <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
        {Events.map((event, index) => (
          <Link
            href={`/events/${event.id}`}
            key={event.id}
            data-aos="fade-up"
            data-aos-delay={index * 95}
            className="group block h-full no-underline"
          >
            <article className="relative flex h-full flex-col justify-between overflow-hidden rounded-[28px] border border-[#1658ff]/15 bg-white shadow-[0_20px_48px_-16px_rgba(3,14,64,0.1)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[rgb(0_35_201/38%)] hover:shadow-[0_28px_58px_-14px_rgba(0,35,201,0.2)]">
              {/* Top Hover Gradient Accent Line */}
              <div
                aria-hidden="true"
                className="absolute left-0 right-0 top-0 z-10 h-1 bg-[linear-gradient(90deg,rgb(0_35_201/94%)_0%,#1658ff_100%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              />

              <div>
                {/* Event Image Frame */}
                <div className="relative h-[250px] w-full overflow-hidden bg-[#f4f8ff] sm:h-[265px]">
                  <img
                    src={event.image}
                    alt={event.title}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />

                  {/* Subtle Bottom Gradient Scrim */}
                  <div
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(180deg, rgba(3, 14, 64, 0.16) 0%, transparent 45%, rgba(3, 14, 64, 0.65) 100%)",
                    }}
                  />

                  {/* Top Floating Index & Action Arrow */}
                  <div className="absolute left-4 right-4 top-4 flex items-center justify-between gap-2">
                    <span className="rounded-full border border-white/25 bg-[#030e3d]/60 px-3 py-1 text-[11px] font-black tracking-wider text-white backdrop-blur-md">
                      {event.number}
                    </span>

                    <span
                      aria-hidden="true"
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-white/15 text-sm text-white backdrop-blur-md transition-all duration-300 group-hover:rotate-45 group-hover:border-white group-hover:bg-white group-hover:text-[#0023c9]"
                    >
                      <FiArrowUpRight />
                    </span>
                  </div>

                  {/* Bottom Date & Category Overlay */}
                  <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/95 px-3 py-1 text-[11px] font-extrabold text-[#0023c9] shadow-xs backdrop-blur-sm">
                      <FiCalendar className="text-xs text-[#1658ff]" />
                      <span>{event.date}</span>
                    </span>

                    <span className="rounded-full border border-white/25 bg-[#030e3d]/65 px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-blue-100 backdrop-blur-md">
                      {event.category}
                    </span>
                  </div>
                </div>

                {/* Event Content */}
                <div className="p-6 sm:p-7">
                  <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    <FiMapPin className="text-xs text-[#1658ff]" />
                    <span>{event.location}</span>
                  </div>

                  <h3 className="mt-2.5 text-lg font-extrabold leading-snug tracking-tight text-slate-900 transition-colors group-hover:text-[#0023c9] sm:text-[19px]">
                    {event.title}
                  </h3>

                  <p className="mt-3 line-clamp-3 text-[14px] leading-[1.74] text-slate-600">
                    {event.description}
                  </p>
                </div>
              </div>

              {/* Card Footer CTA */}
              <div className="px-6 pb-6 pt-1 sm:px-7 sm:pb-7">
                <div className="flex items-center justify-between border-t border-slate-100 pt-4 text-xs font-extrabold uppercase tracking-wider text-[#0023c9]">
                  <span>View Event Highlights</span>
                  <FiArrowUpRight className="text-sm transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </div>
            </article>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default NewsEventCard;