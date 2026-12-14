"use client";
import React, { useState, useEffect } from "react";
import { FiArrowUpRight, FiCheckCircle } from "react-icons/fi";
import AOS from "aos";
import "aos/dist/aos.css";

const pillars = [
  {
    id: "tab1",
    number: "01",
    letter: "S",
    title: "Sustainability",
    tagline: "Eco-Conscious Manufacturing",
    image: "/img/banner/sustainable.jpg",
    highlights: ["Low-Impact Dyes", "Waste & Energy Reduction", "Lower Carbon Footprint"],
    content:
      "We are committed to eco-friendly processes that reduce waste and conserve energy. " +
      "Our production prioritizes low-impact dyes and sustainable raw materials. " +
      "We continuously innovate to lower our carbon footprint across operations. " +
      "Sustainability is not a trend for us — it's a responsibility we uphold daily.",
  },
  {
    id: "tab2",
    number: "02",
    letter: "T",
    title: "Trustworthy",
    tagline: "Transparent Global Partnerships",
    image: "/img/banner/trustworthy.jpg",
    highlights: ["Full Supply Traceability", "Honest Communication", "Long-Term Reliability"],
    content:
      "Trust is at the heart of every partnership we build. " +
      "We maintain full transparency across sourcing, production, and delivery. " +
      "Our customers rely on us for consistency, honesty, and long-term commitment. " +
      "With STR, you gain a dependable partner you can count on every step of the way.",
  },
  {
    id: "tab3",
    number: "03",
    letter: "R",
    title: "Responsibility",
    tagline: "Precision & Quality Assurance",
    image: "/img/banner/responsibility.jpg",
    highlights: ["Strict Batch QC", "On-Schedule Delivery", "Zero Compromise Standards"],
    content:
      "Responsibility defines our operations — from timely delivery to product excellence. " +
      "We uphold strict quality control measures across every production batch. " +
      "Our global clients value our consistency, accuracy, and on-schedule performance. " +
      "With STR, you're assured of dependable results without compromise.",
  },
];

const AUTO_DELAY = 4500;

const STRTab = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    AOS.init({ duration: 900, once: true });
  }, []);

  useEffect(() => {
    if (isPaused) return;

    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % pillars.length);
    }, AUTO_DELAY);

    return () => clearInterval(timer);
  }, [isPaused, activeIndex]);

  return (
    <section className="str-accordion-section">
      <div className="container">
        <div className="pillars-header" data-aos="fade-up">
          <div className="section-eyebrow">
            <span className="eyebrow-dot" />
            <span>What STR Stands For</span>
          </div>
          <h2 className="section-title">
            Driven by <span className="title-accent">Core Principles</span>
          </h2>
          <p className="section-subtitle">
            Explore how Sustainability, Trust, and Responsibility anchor every stage
            of our global sourcing process.
          </p>
        </div>

        <div
          className={`pillars-gallery ${isPaused ? "is-paused" : ""}`}
          role="tablist"
          aria-label="STR Core Principles"
          data-aos="fade-up"
          data-aos-delay="120"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {pillars.map((pillar, index) => {
            const isActive = activeIndex === index;
            return (
              <div
                key={pillar.id}
                role="tab"
                tabIndex={0}
                aria-selected={isActive}
                className={`pillar-panel ${isActive ? "active" : ""}`}
                onClick={() => setActiveIndex(index)}
                onMouseEnter={() => setActiveIndex(index)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActiveIndex(index);
                  }
                }}
              >
                <img
                  src={pillar.image}
                  alt={pillar.title}
                  className="panel-bg-img"
                />

                <div className="panel-overlay" />

                {/* Collapsed State View */}
                <div className="panel-collapsed">
                  <div className="collapsed-top">
                    <span className="collapsed-num">{pillar.number}</span>
                    <span className="collapsed-expand-icon" aria-hidden="true">
                      <FiArrowUpRight />
                    </span>
                  </div>

                  <div className="collapsed-center">
                    <span className="collapsed-letter">{pillar.letter}</span>
                    <span className="collapsed-title">{pillar.title}</span>
                  </div>

                  <div className="collapsed-bottom">
                    <span>Hover or click</span>
                  </div>
                </div>

                {/* Expanded Active State View */}
                <div className="panel-expanded">
                  <div className="expanded-top">
                    <div className="expanded-badge">
                      <span className="badge-letter">{pillar.letter}</span>
                      <span>{pillar.tagline}</span>
                    </div>
                    <span className="expanded-num">{pillar.number}</span>
                  </div>

                  <div className="expanded-main">
                    <h3 className="expanded-title">{pillar.title}</h3>
                    <p className="expanded-desc">{pillar.content}</p>

                    <div className="expanded-highlights">
                      {pillar.highlights.map((item) => (
                        <div key={item} className="highlight-chip">
                          <FiCheckCircle className="chip-icon" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Bottom Auto-Expand Progress Bar */}
                {isActive && (
                  <div className="panel-progress-track" aria-hidden="true">
                    <span
                      key={activeIndex}
                      className="panel-progress-fill"
                      style={{ animationDuration: `${AUTO_DELAY}ms` }}
                    />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default STRTab;