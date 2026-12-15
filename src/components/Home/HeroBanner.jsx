"use client";

import React, { useState, useRef } from "react";
import { IoIosArrowForward } from "react-icons/io";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade } from "swiper/modules";
import { useRouter } from "next/router";

import "swiper/css";
import "swiper/css/effect-fade";

const slides = [
  {
    id: "01",
    badge: "Global Apparel & Textile Sourcing",
    title: "Sourcing With Integrity,",
    highlight: "Delivery With Pride",
    text: "Together, let’s craft a future woven with excellence—connecting global fashion and workwear brands with audited, high-efficiency manufacturing partners.",
    image: "/img/banner/hero-banner-one.jpg",
  },
  {
    id: "02",
    badge: "Certified Quality & Transparency",
    title: "Quality You Can Trust,",
    highlight: "Values You Can See",
    text: "End-to-end merchandising, strict AQL inspections, and on-ground quality assurance across our operational hubs in Bangladesh, Germany, and the USA.",
    image: "/img/banner/hero-banner-two.jpg",
  },
  {
    id: "03",
    badge: "Eco-Conscious Supply Chain",
    title: "Where Sustainability Meets",
    highlight: "Responsibility Driven Results",
    text: "Partnering with GOTS, OEKO-TEX, and BSCI compliant facilities to build resilient, ethical, and future-ready collections.",
    image: "/img/banner/hero-banner-three.jpg",
  },
];

const HeroBanner = () => {
  const router = useRouter();
  const swiperRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const handleGetStarted = () => {
    router.push("/contact-us");
  };

  const handleExploreProducts = () => {
    router.push("/products");
  };

  return (
    <section
      aria-label="Featured Highlights"
      className="relative h-auto min-h-[620px] w-full overflow-hidden bg-[#030d38] lg:h-screen lg:min-h-[680px] lg:max-h-[920px]"
    >
      <Swiper
        modules={[Autoplay, EffectFade]}
        effect="fade"
        fadeEffect={{ crossFade: true }}
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        loop
        speed={900}
        onSwiper={(swiper) => {
          swiperRef.current = swiper;
        }}
        onSlideChange={(swiper) => {
          setActiveIndex(swiper.realIndex);
        }}
        className="h-full w-full"
      >
        {slides.map((slide, idx) => {
          const isActive = activeIndex === idx;

          return (
            <SwiperSlide key={slide.id} className="!h-auto lg:!h-full">
              <div className="relative flex h-full min-h-[620px] w-full items-center overflow-hidden lg:min-h-0">
                {/* Background Image with Slow Cinematic Zoom */}
                <div
                  style={{ backgroundImage: `url(${slide.image})` }}
                  className={`absolute inset-0 z-[1] bg-cover bg-center transition-transform duration-[6000ms] ease-out ${
                    isActive ? "scale-[1.06]" : "scale-100"
                  }`}
                />

                {/* Layered Directional Brand Scrim */}
                <div
                  className="absolute inset-0 z-[2]"
                  style={{
                    background:
                      "linear-gradient(95deg, rgba(0, 35, 201, 0.72) 0%, rgba(22, 88, 255, 0.36) 45%, rgba(22, 88, 255, 0.04) 85%, transparent 100%), linear-gradient(180deg, rgba(3, 14, 64, 0.22) 0%, transparent 45%, rgba(3, 14, 64, 0.55) 100%)",
                  }}
                />

                {/* Decorative Subtle Architectural Grid Accent */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-[2]"
                  style={{
                    backgroundImage:
                      "linear-gradient(rgba(255, 255, 255, 0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.04) 1px, transparent 1px)",
                    backgroundSize: "64px 64px",
                    maskImage:
                      "radial-gradient(circle at 25% 50%, black 20%, transparent 75%)",
                    WebkitMaskImage:
                      "radial-gradient(circle at 25% 50%, black 20%, transparent 75%)",
                  }}
                />

                {/* Main Editorial Content */}
                <div className="relative z-[3] mx-auto w-full max-w-[1440px] px-5 pb-[130px] pt-[130px] lg:px-7 lg:pb-[90px] lg:pt-[40px]">
                  <div className="max-w-[720px] text-white">
                    {/* Frosted Eyebrow Pill */}
                    <div
                      className={`mb-[22px] inline-flex items-center gap-2.5 rounded-full border border-white/25 bg-white/[0.12] px-4 py-[7px] text-[12.5px] font-semibold uppercase tracking-[0.06em] text-white backdrop-blur-[10px] transition-all duration-700 ease-out ${
                        isActive
                          ? "translate-y-0 opacity-100 delay-100"
                          : "translate-y-[22px] opacity-0"
                      }`}
                    >
                      <span className="h-[7px] w-[7px] rounded-full bg-[#60a5fa] shadow-[0_0_10px_#60a5fa]" />
                      <span>{slide.badge}</span>
                    </div>

                    {/* Bold Editorial Headline */}
                    <h1
                      className={`m-0 text-[clamp(2.25rem,4.4vw,3.85rem)] font-extrabold leading-[1.12] tracking-[-0.02em] text-white transition-all duration-700 ease-out ${
                        isActive
                          ? "translate-y-0 opacity-100 delay-[220ms]"
                          : "translate-y-[22px] opacity-0"
                      }`}
                    >
                      {slide.title}{" "}
                      <span className="mt-1 block bg-gradient-to-r from-white to-[#93c5fd] bg-clip-text text-transparent">
                        {slide.highlight}
                      </span>
                    </h1>

                    {/* Supporting Paragraph */}
                    <p
                      className={`mb-[34px] mt-[22px] max-w-[580px] text-[clamp(1rem,1.2vw,1.125rem)] font-normal leading-[1.65] text-white/[0.86] transition-all duration-700 ease-out ${
                        isActive
                          ? "translate-y-0 opacity-100 delay-[340ms]"
                          : "translate-y-[22px] opacity-0"
                      }`}
                    >
                      {slide.text}
                    </p>

                    {/* Dual CTA Buttons */}
                    <div
                      className={`flex flex-wrap items-center gap-3.5 transition-all duration-700 ease-out ${
                        isActive
                          ? "translate-y-0 opacity-100 delay-[460ms]"
                          : "translate-y-[22px] opacity-0"
                      }`}
                    >
                      <button
                        type="button"
                        onClick={handleGetStarted}
                        className="group inline-flex w-full cursor-pointer items-center justify-center gap-3 rounded-full border-none bg-white py-2 pl-6 pr-2.5 text-[15px] font-bold text-[#0023c9] shadow-[0_10px_28px_rgba(0,18,110,0.35)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#f0f5ff] hover:shadow-[0_14px_34px_rgba(0,18,110,0.45)] sm:w-auto"
                      >
                        <span>Get Started</span>
                        <span className="flex h-[34px] w-[34px] items-center justify-center rounded-full bg-gradient-to-br from-[#0023c9] to-[#1658ff] text-white transition-transform duration-200 group-hover:translate-x-[3px]">
                          <IoIosArrowForward />
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={handleExploreProducts}
                        className="inline-flex w-full cursor-pointer items-center justify-center rounded-full border border-white/[0.28] bg-white/10 px-[26px] py-3.5 text-[15px] font-semibold text-white backdrop-blur-[10px] transition-all duration-200 hover:-translate-y-0.5 hover:border-white/55 hover:bg-white/20 sm:w-auto"
                      >
                        Explore Products
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          );
        })}
      </Swiper>

      {/* Bottom Interactive Slide Bar & Global Presence Dock */}
      <div className="pointer-events-none absolute bottom-7 left-0 right-0 z-10">
        <div className="mx-auto flex max-w-[1440px] items-end justify-between gap-6 px-5 lg:px-7">
          {/* Interactive Numbered Progress Tabs */}
          <div
            role="tablist"
            className="pointer-events-auto flex max-w-[660px] flex-1 items-center gap-[18px]"
          >
            {slides.map((slide, idx) => {
              const isActive = activeIndex === idx;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => swiperRef.current?.slideToLoop(idx)}
                  className={`flex-1 cursor-pointer border-none bg-transparent p-0 text-left transition-opacity duration-200 hover:opacity-100 ${
                    isActive ? "opacity-100" : "opacity-60"
                  }`}
                >
                  <div className="mb-2 flex items-center gap-2 text-[12.5px] text-white">
                    <span className="font-bold text-[#93c5fd]">{slide.id}</span>
                    <span className="hidden truncate font-medium lg:inline">
                      {slide.highlight}
                    </span>
                  </div>

                  <div className="h-[3px] w-full overflow-hidden rounded-full bg-white/[0.22]">
                    <span
                      key={isActive ? `active-${idx}` : `idle-${idx}`}
                      className={`block h-full rounded-full bg-white ${
                        isActive
                          ? "w-0 animate-[heroProgress_5s_linear_forwards]"
                          : "w-0"
                      }`}
                    />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Floating Glass Trust Pill (Desktop lg+) */}
          <div className="pointer-events-auto hidden items-center gap-5 rounded-2xl border border-white/20 bg-white/10 px-[22px] py-3.5 shadow-[0_12px_30px_rgba(0,15,90,0.25)] backdrop-blur-[14px] lg:flex">
            <div className="flex flex-col">
              <span className="text-base font-extrabold leading-[1.2] text-white">
                3 Hubs
              </span>
              <span className="mt-0.5 text-[11.5px] text-white/[0.78]">
                USA • Germany • BD
              </span>
            </div>

            <div className="h-[30px] w-px bg-white/20" />

            <div className="flex flex-col">
              <span className="text-base font-extrabold leading-[1.2] text-white">
                100%
              </span>
              <span className="mt-0.5 text-[11.5px] text-white/[0.78]">
                Compliant Partners
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroBanner;