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
    <section className="hero-section" aria-label="Featured Highlights">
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
        className="hero-swiper"
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div className="hero-banner">
              {/* Background Image with Smooth Zoom */}
              <div
                className="hero-bg"
                style={{ backgroundImage: `url(${slide.image})` }}
              />

              {/* Layered Directional Brand Scrim */}
              <div className="hero-overlay" />

              {/* Decorative Subtle Grid Accent */}
              <div className="hero-grid-pattern" aria-hidden="true" />

              {/* Main Content */}
              <div className="hero-container">
                <div className="hero-content">
                  <div className="hero-badge">
                    <span className="badge-dot" />
                    <span>{slide.badge}</span>
                  </div>

                  <h1 className="title">
                    {slide.title}{" "}
                    <span className="title-highlight">{slide.highlight}</span>
                  </h1>

                  <p className="text">{slide.text}</p>

                  <div className="hero-actions">
                    <button
                      type="button"
                      className="btn-primary"
                      onClick={handleGetStarted}
                    >
                      <span>Get Started</span>
                      <span className="btn-icon">
                        <IoIosArrowForward />
                      </span>
                    </button>

                    <button
                      type="button"
                      className="btn-secondary"
                      onClick={handleExploreProducts}
                    >
                      Explore Products
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Bottom Interactive Slide Bar & Global Presence Dock */}
      <div className="hero-bottom-bar">
        <div className="bottom-bar-inner">
          {/* Interactive Numbered Progress Tabs */}
          <div className="slide-indicators" role="tablist">
            {slides.map((slide, idx) => {
              const isActive = activeIndex === idx;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`indicator-item ${isActive ? "active" : ""}`}
                  onClick={() => swiperRef.current?.slideToLoop(idx)}
                >
                  <div className="indicator-meta">
                    <span className="indicator-num">{slide.id}</span>
                    <span className="indicator-label">{slide.highlight}</span>
                  </div>
                  <div className="indicator-track">
                    <span className="indicator-fill" />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Floating Glass Trust Pill */}
          <div className="hero-trust-card">
            <div className="trust-item">
              <span className="trust-value">3 Hubs</span>
              <span className="trust-key">USA • Germany • BD</span>
            </div>
            <div className="trust-divider" />
            <div className="trust-item">
              <span className="trust-value">100%</span>
              <span className="trust-key">Compliant Partners</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroBanner;