"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { FiArrowUpRight, FiRss } from "react-icons/fi";
import AOS from "aos";
import "aos/dist/aos.css";
import EventsHeader from "@/components/Events/EventsHeader";
import NewsEventCard from "@/components/Events/NewsEventCard";
import ArticleCard from "@/components/Blog/ArticleCard";

const Index = () => {
  useEffect(() => {
    AOS.init({ duration: 900, once: true });
  }, []);

  return (
    <main className="bg-white">
      {/* 01: Monumental Daylight Header */}
      <EventsHeader />

      {/* 02: Featured Events Stage */}
      <section id="events" className="relative bg-white pb-12 pt-4 md:pb-16">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-7">
          <NewsEventCard />
        </div>
      </section>

      {/* 03: Industry News & Editorial Feed Stage */}
      <section
        id="news"
        className="relative overflow-hidden bg-[linear-gradient(180deg,#ffffff_0%,#f6f9ff_100%)] py-16 md:py-24"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-7">
          {/* Split Editorial Section Header */}
          <div
            className="mb-12 flex flex-col items-start justify-between gap-6 border-t border-slate-100 pt-12 md:mb-14 lg:flex-row lg:items-end"
            data-aos="fade-up"
          >
            <div>
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#1658ff]/20 bg-[#f6f9ff] px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.08em] text-[#0023c9]">
                <FiRss className="text-sm text-[#1658ff]" />
                <span>Press &amp; Sector Coverage</span>
              </div>

              <h2 className="text-[clamp(2rem,3.3vw,2.85rem)] font-extrabold leading-[1.14] tracking-[-0.025em] text-slate-900">
                Latest Industry{" "}
                <span className="bg-[linear-gradient(95deg,rgb(0_35_201/94%)_0%,#1658ff_85%)] bg-clip-text text-transparent">
                  News
                </span>
              </h2>
            </div>

            <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
              <p className="max-w-md text-[15px] leading-[1.7] text-slate-600">
                Key updates across global apparel trade, BGMEA leadership
                dialogues, and textile exhibitions.
              </p>

              <Link
                href="/blog"
                className="group inline-flex shrink-0 items-center gap-2.5 rounded-full bg-[linear-gradient(95deg,rgb(0_35_201/94%)_0%,#1658ff_85%)] py-2 pl-5 pr-2 text-xs font-bold uppercase tracking-wider text-white no-underline shadow-[0_12px_26px_-6px_rgba(0,35,201,0.36)] transition-all duration-300 hover:-translate-y-0.5"
              >
                <span>All Articles</span>
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-sm text-[#0023c9] transition-transform duration-300 group-hover:rotate-45">
                  <FiArrowUpRight />
                </span>
              </Link>
            </div>
          </div>

          {/* Full-Width Editorial Article Feed */}
          <ArticleCard />
        </div>
      </section>
    </main>
  );
};

export default Index;