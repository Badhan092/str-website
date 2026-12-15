"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import {
  FiChevronRight,
  FiCalendar,
  FiArrowLeft,
  FiArrowUpRight,
  FiMapPin,
} from "react-icons/fi";
import AOS from "aos";
import "aos/dist/aos.css";
import Events from "@/data/events";

const EventDetailsPage = () => {
  const router = useRouter();
  const { id } = router.query;

  useEffect(() => {
    AOS.init({ duration: 900, once: true });
  }, []);

  const eventId = parseInt(id, 10);
  const event = Events.find((e) => e.id === eventId);
  const relatedEvents = Events.filter((e) => e.id !== eventId);

  if (!router.isReady) {
    return (
      <section className="flex min-h-[70vh] items-center justify-center bg-[linear-gradient(180deg,#eaf1ff_0%,#ffffff_100%)] px-5 pt-28">
        <div className="flex flex-col items-center gap-3 rounded-[28px] border border-[#1658ff]/15 bg-white px-10 py-8 shadow-[0_20px_50px_-16px_rgba(3,14,64,0.1)]">
          <span className="h-8 w-8 animate-spin rounded-full border-2 border-[#1658ff]/25 border-t-[rgb(0_35_201/94%)]" />
          <p className="text-sm font-bold text-slate-700">
            Loading event details...
          </p>
        </div>
      </section>
    );
  }

  if (!event) {
    return (
      <section className="flex min-h-[70vh] items-center justify-center bg-[linear-gradient(180deg,#eaf1ff_0%,#ffffff_100%)] px-5 pt-28">
        <div className="max-w-md rounded-[28px] border border-[#1658ff]/15 bg-white p-8 text-center shadow-[0_20px_50px_-16px_rgba(3,14,64,0.12)]">
          <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#f1f5ff] text-xl text-[#0023c9]">
            <FiCalendar />
          </span>
          <h1 className="mt-4 text-2xl font-extrabold text-slate-900">
            Event Not Found
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            The requested event chronicle could not be located.
          </p>
          <Link
            href="/events"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-[linear-gradient(95deg,rgb(0_35_201/94%)_0%,#1658ff_85%)] px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-white no-underline shadow-[0_10px_22px_-6px_rgba(0,35,201,0.38)]"
          >
            <FiArrowLeft />
            <span>Back to All Events</span>
          </Link>
        </div>
      </section>
    );
  }

  const eventIndex = Events.findIndex((e) => e.id === eventId);
  const formattedNumber = String(eventIndex + 1).padStart(2, "0");

  return (
    <main className="bg-white">
      {/* COMPACT EDITORIAL SPLIT STAGE */}
      <section className="relative overflow-hidden bg-[linear-gradient(180deg,#eaf1ff_0%,#f7faff_42%,#ffffff_100%)] pb-16 pt-28 md:pb-24 md:pt-36">
        {/* Soft Ambient Cobalt Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 top-16 h-96 w-96 rounded-full bg-[rgb(0_35_201/6%)] blur-3xl"
        />

        <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-7">
          {/* Top Navigation Bar: Breadcrumb + Back Button */}
          <div
            data-aos="fade-up"
            className="mb-8 flex flex-wrap items-center justify-between gap-4"
          >
            <nav
              aria-label="Breadcrumb"
              className="inline-flex flex-wrap items-center gap-1.5 rounded-full border border-[#1658ff]/15 bg-white/85 px-4 py-1.5 text-xs font-semibold text-slate-500 shadow-[0_4px_14px_-4px_rgba(0,35,201,0.08)] backdrop-blur-md"
            >
              <Link
                href="/"
                className="text-slate-500 no-underline transition-colors hover:text-[#0023c9]"
              >
                Home
              </Link>
              <FiChevronRight className="text-slate-400" />
              <Link
                href="/events"
                className="text-slate-500 no-underline transition-colors hover:text-[#0023c9]"
              >
                Events &amp; News
              </Link>
              <FiChevronRight className="text-slate-400" />
              <span className="font-bold text-[#0023c9]">
                Event {formattedNumber}
              </span>
            </nav>

            <Link
              href="/events"
              className="inline-flex items-center gap-2 rounded-full border border-[#1658ff]/20 bg-white px-4 py-2 text-xs font-extrabold uppercase tracking-wider text-[#0023c9] no-underline shadow-2xs transition-colors hover:bg-[#f6f9ff]"
            >
              <FiArrowLeft className="text-sm" />
              <span>All Events</span>
            </Link>
          </div>

          {/* 2-Column Split Event Card (Left Image + Right Narrative) */}
          <article
            data-aos="fade-up"
            data-aos-delay="80"
            className="overflow-hidden rounded-[32px] border border-[#1658ff]/15 bg-white p-5 shadow-[0_24px_56px_-18px_rgba(3,14,64,0.1)] sm:p-8 lg:p-10"
          >
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
              {/* LEFT 6 COLS: Framed Event Image */}
              <div className="lg:col-span-6">
                <div className="rounded-[24px] border border-[#1658ff]/15 bg-[#f6f9ff] p-2.5 sm:p-3">
                  <div className="relative overflow-hidden rounded-[18px]">
                    <img
                      src={event.image}
                      alt={event.title}
                      className="h-[290px] w-full object-cover sm:h-[400px] lg:h-[440px]"
                    />

                    <div
                      className="pointer-events-none absolute inset-0"
                      style={{
                        background:
                          "linear-gradient(180deg, rgba(3, 14, 64, 0.14) 0%, transparent 50%, rgba(3, 14, 64, 0.65) 100%)",
                      }}
                    />

                    {/* Top Floating Index Pill */}
                    <span className="absolute left-4 top-4 rounded-full border border-white/25 bg-[#030e3d]/65 px-3.5 py-1 text-[11px] font-black tracking-wider text-white backdrop-blur-md">
                      {formattedNumber}
                    </span>

                    {/* Bottom Date Pill */}
                    <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/95 px-3.5 py-1 text-xs font-extrabold text-[#0023c9] shadow-xs backdrop-blur-sm">
                        <FiCalendar className="text-xs text-[#1658ff]" />
                        <span>{event.date}</span>
                      </span>

                      {event.category && (
                        <span className="rounded-full border border-white/25 bg-[#030e3d]/65 px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-blue-100 backdrop-blur-md">
                          {event.category}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* RIGHT 6 COLS: Event Title, Meta & Story */}
              <div className="lg:col-span-6">
                {/* Date & Optional Location Row */}
                <div className="flex flex-wrap items-center gap-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#1658ff]/20 bg-[#f6f9ff] px-3.5 py-1 text-xs font-extrabold text-[#0023c9]">
                    <FiCalendar className="text-xs text-[#1658ff]" />
                    <span>{event.date}</span>
                  </span>

                  {event.location && (
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500">
                      <FiMapPin className="text-xs text-[#1658ff]" />
                      <span>{event.location}</span>
                    </span>
                  )}
                </div>

                {/* Headline */}
                <h1 className="mt-4 text-[clamp(1.35rem,2.2vw,1.85rem)] font-extrabold leading-[1.2] tracking-[-0.02em] text-slate-900">
                  {event.title}
                </h1>

                {/* Description */}
                <div className="mt-5 border-t border-slate-100 pt-5 text-[15.5px] leading-[1.82] text-slate-600 sm:text-[16px]">
                  <p>{event.description}</p>
                </div>

                {/* Action Footer */}
                <div className="mt-8 flex flex-wrap items-center gap-3 pt-2">
                  <Link
                    href="/contact-us"
                    className="group inline-flex items-center gap-2.5 rounded-full bg-[linear-gradient(95deg,rgb(0_35_201/94%)_0%,#1658ff_85%)] py-2.5 pl-5 pr-2.5 text-xs font-bold uppercase tracking-wider text-white no-underline shadow-[0_12px_26px_-6px_rgba(0,35,201,0.36)] transition-all duration-300 hover:-translate-y-0.5"
                  >
                    <span>Connect With Our Team</span>
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-sm text-[#0023c9] transition-transform duration-300 group-hover:rotate-45">
                      <FiArrowUpRight />
                    </span>
                  </Link>

                  <Link
                    href="/events"
                    className="inline-flex items-center gap-2 rounded-full border border-[#1658ff]/20 bg-[#f6f9ff] px-5 py-3 text-xs font-bold uppercase tracking-wider text-[#0023c9] no-underline transition-colors hover:bg-[#eef4ff]"
                  >
                    <FiArrowLeft className="text-sm" />
                    <span>More Events</span>
                  </Link>
                </div>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* RELATED EVENTS SECTION */}
      {relatedEvents.length > 0 && (
        <section className="relative overflow-hidden bg-[linear-gradient(180deg,#f5f9ff_0%,#ffffff_100%)] py-16 md:py-24">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-7">
            {/* Split Section Header */}
            <div
              className="mb-12 flex flex-col items-start justify-between gap-6 md:mb-14 lg:flex-row lg:items-end"
              data-aos="fade-up"
            >
              <div>
                <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#1658ff]/20 bg-white px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.08em] text-[#0023c9] shadow-2xs">
                  <span className="h-1.5 w-1.5 rounded-full bg-[rgb(0_35_201/94%)]" />
                  <span>Continue Exploring</span>
                </div>

                <h2 className="text-[clamp(1.9rem,3.2vw,2.75rem)] font-extrabold leading-[1.15] tracking-[-0.025em] text-slate-900">
                  Related{" "}
                  <span className="bg-[linear-gradient(95deg,rgb(0_35_201/94%)_0%,#1658ff_85%)] bg-clip-text text-transparent">
                    Events
                  </span>
                </h2>
              </div>

              <Link
                href="/events"
                className="group inline-flex shrink-0 items-center gap-2.5 rounded-full border border-[#1658ff]/20 bg-white py-2 pl-5 pr-2 text-xs font-extrabold uppercase tracking-wider text-[#0023c9] no-underline shadow-2xs transition-all duration-200 hover:border-[#1658ff]/40 hover:bg-[#f6f9ff]"
              >
                <span>View Full Archive</span>
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#f1f5ff] text-sm text-[#0023c9] transition-transform duration-300 group-hover:rotate-45">
                  <FiArrowUpRight />
                </span>
              </Link>
            </div>

            {/* Related Events Grid */}
            <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
              {relatedEvents.map((relEvent, idx) => (
                <Link
                  href={`/events/${relEvent.id}`}
                  key={relEvent.id}
                  data-aos="fade-up"
                  data-aos-delay={idx * 90}
                  className="group block h-full no-underline"
                >
                  <article className="flex h-full flex-col justify-between overflow-hidden rounded-[26px] border border-[#1658ff]/15 bg-white shadow-[0_18px_42px_-16px_rgba(3,14,64,0.1)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[rgb(0_35_201/38%)] hover:shadow-[0_28px_56px_-14px_rgba(0,35,201,0.2)]">
                    <div>
                      <div className="relative h-[235px] w-full overflow-hidden bg-[#f4f8ff]">
                        <img
                          src={relEvent.image}
                          alt={relEvent.title}
                          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                        />

                        <div
                          className="pointer-events-none absolute inset-0"
                          style={{
                            background:
                              "linear-gradient(180deg, rgba(3, 14, 64, 0.14) 0%, transparent 45%, rgba(3, 14, 64, 0.62) 100%)",
                          }}
                        />

                        {/* Date Badge */}
                        <span className="absolute bottom-3.5 left-4 inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/95 px-3 py-1 text-[11px] font-extrabold text-[#0023c9] shadow-xs backdrop-blur-sm">
                          <FiCalendar className="text-xs text-[#1658ff]" />
                          <span>{relEvent.date}</span>
                        </span>

                        {/* Top Arrow */}
                        <span
                          aria-hidden="true"
                          className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-white/15 text-sm text-white backdrop-blur-md transition-all duration-300 group-hover:rotate-45 group-hover:border-white group-hover:bg-white group-hover:text-[#0023c9]"
                        >
                          <FiArrowUpRight />
                        </span>
                      </div>

                      <div className="p-6">
                        <h3 className="text-lg font-extrabold leading-snug tracking-tight text-slate-900 transition-colors group-hover:text-[#0023c9]">
                          {relEvent.title}
                        </h3>

                        <p className="mt-2.5 line-clamp-3 text-[14px] leading-[1.72] text-slate-600">
                          {relEvent.description}
                        </p>
                      </div>
                    </div>

                    <div className="px-6 pb-6 pt-1">
                      <div className="flex items-center justify-between border-t border-slate-100 pt-3.5 text-xs font-extrabold uppercase tracking-wider text-[#0023c9]">
                        <span>Read Chronicle</span>
                        <FiArrowUpRight className="text-sm transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </div>
                    </div>
                  </article>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
};

export default EventDetailsPage;