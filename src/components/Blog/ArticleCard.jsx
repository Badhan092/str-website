"use client";

import React, { useEffect } from "react";
import { FiArrowUpRight, FiCalendar, FiTag } from "react-icons/fi";
import AOS from "aos";
import "aos/dist/aos.css";

const ArticleCard = () => {
  useEffect(() => {
    AOS.init({ duration: 900, once: true });
  }, []);

  const mainArticle = {
    img: "https://textiletoday.com.bd/storage/uploads/2025/7/3054d5hDvr3vb73iOv8k.jpeg",
    tags: ["World", "Textile"],
    title:
      "BGMEA Leaders and M&S Executives discuss growth and collaboration in Bangladesh RMG sector",
    text: "On 2nd July, Directors of the Bangladesh Garment Manufacturers and Exporters Association (BGMEA), Nafis-Ud-Doula and Shah Rayeed Chowdhury, met with the Marks & Spencer (M&S) team. The discussion focused on advancing the ready-made garment (RMG) industry and exploring opportunities for expanding M&S's business in Bangladesh. The meeting provided a platform for both sides to delve into key issues and the immense growth potential within the Bangladeshi apparel sector.",
    meta: "By Desk Report | July 3, 2025 • 11:32 AM",
    link: "https://www.textiletoday.com.bd/bgmea-leaders-and-ms-executives-discuss-growth-and-collaboration-in-bangladesh-rmg-sector",
  };

  const smallCards = [
    {
      category: "Exhibition",
      img: "/img/history/textile.png",
      title:
        "Step into the Epicenter of Bangladesh Textile & Apparel Revolution!",
      text: "Be a part of CEMS-Global USA’s Textile Series of Exhibitions — Exhibit at South Asia’s Oldest and Most Prestigious B2B Textile Exhibition for the past 24 years!",
      link: "https://www.facebook.com/cemstextileseries/videos/709528662013549/?mibextid=D5vuiz&rdid=lQf2qiYJsqDuNbWY#",
    },
    {
      category: "Leadership",
      img: "https://www.textiletoday.com.bd/storage/uploads/2025/7/6027uVPZZozCm8KLka0z.jpeg",
      title:
        "Spanish fashion giant Mango has appointed Helena Helmersson, former CEO of H&M Group, to its Board",
      text: "Directors as an independent member—marking a bold step in its push to strengthen corporate governance and global leadership as part of its ambitious 4E Strategic Plan.",
      link: "https://www.textiletoday.com.bd/mango-appoints-former-hm-ceo-helena-helmersson-to-its-board",
    },
    {
      category: "Infrastructure",
      img: "https://textiletoday.com.bd/storage/uploads/2022/12/BGMEA-and-RAJUK.jpg",
      title:
        "BGMEA urges RAJUK to allocate land at Purbachal for apparel club",
      text: "BGMEA President Faruque Hassan requested RAJUK to allocate land at Purbachal to build an apparel club to facilitate the meeting and recreation of foreign nationals working for global...",
      link: "https://www.textiletoday.com.bd/bgmea-urges-rajuk-allocate-land-purbachal-apparel-club",
    },
    {
      category: "Global Exports",
      img: "https://textiletoday.com.bd/storage/uploads/2024/1/32170TttWdpmFvYSJrNg.jpeg",
      title: "Bangladesh RMG spreading its footprint across the world",
      text: "BGMEA President Faruque Hassan highlighted Bangladesh's garment export performance in the world market in the last 15 years (2009–2023).",
      link: "https://www.textiletoday.com.bd/bangladesh-rmg-spreading-its-footprint-across-the-world",
    },
  ];

  return (
    <div className="space-y-8">
      {/* FEATURED LEAD ARTICLE CARD */}
      <article
        data-aos="fade-up"
        className="group overflow-hidden rounded-[30px] border border-[#1658ff]/15 bg-white p-4 shadow-[0_24px_56px_-18px_rgba(3,14,64,0.1)] transition-all duration-300 hover:border-[rgb(0_35_201/35%)] hover:shadow-[0_30px_64px_-16px_rgba(0,35,201,0.18)] sm:p-6"
      >
        <div className="grid grid-cols-1 items-center gap-7 lg:grid-cols-12">
          {/* Lead Image Frame */}
          <a
            href={mainArticle.link}
            target="_blank"
            rel="noopener noreferrer"
            className="relative block overflow-hidden rounded-[22px] bg-[#f4f8ff] lg:col-span-6"
          >
            <img
              src={mainArticle.img}
              alt={mainArticle.title}
              className="h-[270px] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] sm:h-[340px]"
            />

            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, transparent 58%, rgba(3, 14, 64, 0.72) 100%)",
              }}
            />

            <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-[#030e3d]/65 px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-white backdrop-blur-md">
              Featured Cover Story
            </span>
          </a>

          {/* Lead Content */}
          <div className="lg:col-span-6">
            {/* Tags */}
            <div className="flex flex-wrap items-center gap-2">
              {mainArticle.tags.map((tag, idx) => (
                <span
                  key={idx}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#1658ff]/20 bg-[#f6f9ff] px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#0023c9]"
                >
                  <FiTag className="text-xs text-[#1658ff]" />
                  <span>{tag}</span>
                </span>
              ))}
            </div>

            {/* Headline */}
            <a
              href={mainArticle.link}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 block no-underline"
            >
              <h2 className="text-[clamp(1.45rem,2.3vw,1.95rem)] font-extrabold leading-[1.24] tracking-[-0.02em] text-slate-900 transition-colors group-hover:text-[#0023c9]">
                {mainArticle.title}
              </h2>
            </a>

            {/* Excerpt */}
            <p className="mt-3.5 text-[14.5px] leading-[1.78] text-slate-600 sm:text-[15px]">
              {mainArticle.text}
            </p>

            {/* Meta + Read Full Story Footer */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-4">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-slate-500">
                <FiCalendar className="text-[#1658ff]" />
                <span>{mainArticle.meta}</span>
              </div>

              <a
                href={mainArticle.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#0023c9] no-underline transition-colors hover:text-[#1658ff]"
              >
                <span>Read Full Story</span>
                <FiArrowUpRight className="text-sm transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>
        </div>
      </article>

      {/* SECONDARY 2×2 EDITORIAL ARTICLE GRID */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {smallCards.map((card, index) => {
          const itemNum = String(index + 1).padStart(2, "0");

          return (
            <a
              href={card.link}
              target="_blank"
              rel="noopener noreferrer"
              key={index}
              data-aos="fade-up"
              data-aos-delay={(index % 2) * 90}
              className="group flex h-full flex-col justify-between overflow-hidden rounded-[26px] border border-[#1658ff]/15 bg-white shadow-[0_18px_42px_-16px_rgba(3,14,64,0.1)] no-underline transition-all duration-300 hover:-translate-y-1.5 hover:border-[rgb(0_35_201/38%)] hover:shadow-[0_28px_56px_-14px_rgba(0,35,201,0.2)]"
            >
              <div>
                {/* Thumbnail Frame */}
                <div className="relative h-[220px] w-full overflow-hidden bg-[#f4f8ff] sm:h-[235px]">
                  <img
                    src={card.img}
                    alt={card.title}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />

                  <div
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(180deg, rgba(3, 14, 64, 0.14) 0%, transparent 45%, rgba(3, 14, 64, 0.55) 100%)",
                    }}
                  />

                  {/* Top Index & External Icon */}
                  <div className="absolute left-4 right-4 top-4 flex items-center justify-between">
                    <span className="rounded-full border border-white/25 bg-[#030e3d]/60 px-3 py-1 text-[11px] font-black tracking-wider text-white backdrop-blur-md">
                      {itemNum}
                    </span>

                    <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-white/15 text-sm text-white backdrop-blur-md transition-all duration-300 group-hover:rotate-45 group-hover:border-white group-hover:bg-white group-hover:text-[#0023c9]">
                      <FiArrowUpRight />
                    </span>
                  </div>

                  {/* Bottom Category Pill */}
                  <span className="absolute bottom-3.5 left-4 rounded-full border border-white/25 bg-white/95 px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-[#0023c9] shadow-xs backdrop-blur-sm">
                    {card.category}
                  </span>
                </div>

                {/* Card Copy */}
                <div className="p-6">
                  <h3 className="text-lg font-extrabold leading-snug tracking-tight text-slate-900 transition-colors group-hover:text-[#0023c9]">
                    {card.title}
                  </h3>

                  <p className="mt-2.5 line-clamp-3 text-[14px] leading-[1.72] text-slate-600">
                    {card.text}
                  </p>
                </div>
              </div>

              {/* Footer Link Bar */}
              <div className="px-6 pb-6 pt-1">
                <div className="flex items-center justify-between border-t border-slate-100 pt-3.5 text-xs font-extrabold uppercase tracking-wider text-[#0023c9]">
                  <span>Read Article</span>
                  <FiArrowUpRight className="text-sm transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </div>
            </a>
          );
        })}
      </div>
    </div>
  );
};

export default ArticleCard;