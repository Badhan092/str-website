"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  FiMail,
  FiTrendingUp,
  FiCheckCircle,
  FiArrowUpRight,
} from "react-icons/fi";
import AOS from "aos";
import "aos/dist/aos.css";

const trendingTopics = [
  {
    number: "01",
    tag: "Sustainability",
    title: "Global climate summit — green supply chain takeaways",
  },
  {
    number: "02",
    tag: "Compliance",
    title: "New EU & international textile regulations proposed",
  },
  {
    number: "03",
    tag: "Innovation",
    title: "Breakthroughs in eco-friendly fiber & dyeing tech",
  },
  {
    number: "04",
    tag: "Global Trade",
    title: "Bangladesh RMG export diversification milestones",
  },
];

const AsideCard = () => {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  useEffect(() => {
    AOS.init({ duration: 900, once: true });
  }, []);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <aside className="space-y-6 lg:sticky lg:top-28" data-aos="fade-up" data-aos-delay="120">
      {/* 01: SIGNATURE COBALT NEWSLETTER CARD */}
      <div className="relative overflow-hidden rounded-[28px] bg-[linear-gradient(145deg,#030e3d_0%,rgb(0_35_201/94%)_58%,#1658ff_100%)] p-7 text-white shadow-[0_24px_54px_-14px_rgba(0,35,201,0.34)]">
        {/* Ambient Decorative Ring */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full border border-white/15 bg-white/[0.05]"
        />

        <div className="relative z-10">
          <div className="flex items-center justify-between gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/15 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-blue-100 backdrop-blur-sm">
              Industry Digest
            </span>

            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white text-base text-[#0023c9] shadow-sm">
              <FiMail />
            </span>
          </div>

          <h4 className="mt-5 text-xl font-extrabold tracking-tight text-white">
            Subscribe to Insights
          </h4>

          <p className="mt-2 text-[14px] leading-relaxed text-blue-100/90">
            Get top RMG market updates, sustainability reports, and sourcing
            briefs delivered straight to your inbox.
          </p>

          {subscribed ? (
            <div className="mt-6 flex items-center gap-2.5 rounded-2xl border border-white/25 bg-white/15 p-4 text-xs font-bold text-white backdrop-blur-sm">
              <FiCheckCircle className="shrink-0 text-base text-emerald-300" />
              <span>Thank you! You’re subscribed to STR Industry Insights.</span>
            </div>
          ) : (
            <form onSubmit={handleSubscribe} className="mt-6 space-y-3">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                className="w-full rounded-2xl border border-white/25 bg-white/12 px-4 py-3 text-sm text-white placeholder-blue-200/80 backdrop-blur-sm transition-colors focus:border-white focus:bg-white/20 focus:outline-none"
              />

              <button
                type="submit"
                className="group flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl bg-white px-5 py-3 text-xs font-extrabold uppercase tracking-wider text-[#0023c9] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-50"
              >
                <span>Subscribe Now</span>
                <FiArrowUpRight className="text-sm transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </form>
          )}
        </div>
      </div>

      {/* 02: TRENDING TOPICS CARD */}
      <div className="rounded-[28px] border border-[#1658ff]/15 bg-white p-7 shadow-[0_20px_50px_-18px_rgba(3,14,64,0.1)]">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#f1f5ff] text-base text-[#0023c9]">
              <FiTrendingUp />
            </span>
            <h4 className="text-lg font-extrabold tracking-tight text-slate-900">
              Trending Topics
            </h4>
          </div>

          <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#1658ff]">
            Top 04
          </span>
        </div>

        <ul className="mt-4 divide-y divide-slate-100">
          {trendingTopics.map((item) => (
            <li
              key={item.number}
              className="group flex items-start gap-3.5 py-3.5 first:pt-1 last:pb-1"
            >
              <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-[#f4f8ff] text-xs font-black text-[#0023c9] transition-colors group-hover:bg-[rgb(0_35_201/94%)] group-hover:text-white">
                {item.number}
              </span>

              <div>
                <span className="block text-[10px] font-extrabold uppercase tracking-wider text-[#1658ff]">
                  {item.tag}
                </span>
                <p className="mt-0.5 text-[13.5px] font-bold leading-snug text-slate-800 transition-colors group-hover:text-[#0023c9]">
                  {item.title}
                </p>
              </div>
            </li>
          ))}
        </ul>

        {/* Subtle Catalog Cross-Link */}
        <div className="mt-5 border-t border-slate-100 pt-4">
          <Link
            href="/products"
            className="flex items-center justify-between rounded-2xl border border-[#1658ff]/15 bg-[#f7faff] px-4 py-3 text-xs font-extrabold uppercase tracking-wider text-[#0023c9] no-underline transition-colors hover:bg-[#eef4ff]"
          >
            <span>Explore Our Sourcing Catalog</span>
            <FiArrowUpRight className="text-sm" />
          </Link>
        </div>
      </div>
    </aside>
  );
};

export default AsideCard;