"use client";
import React, { useState, useEffect } from "react";
import {
  FiLayers,
  FiSliders,
  FiHeadphones,
  FiShield,
  FiArrowRight,
  FiArrowLeft,
  FiCheck,
} from "react-icons/fi";
import AOS from "aos";
import "aos/dist/aos.css";

const services = [
  {
    number: "01",
    shortTitle: "R&D & Design",
    title: "Research & Development",
    metric: "Custom Tech Packs",
    metricSub: "Tailored Fabric & Trim Sourcing",
    icon: FiLayers,
    image: "/img/banner/service.jpg",
    bullets: ["Material & Yarn Innovation", "Rapid Proto-Sampling", "Exact Spec Customization"],
    text: "Our dedicated R&D team is committed to turning your vision into reality. With a strong focus on innovation and customization, we work closely with you to transform ideas into high-quality products that meet your exact specifications.",
  },
  {
    number: "02",
    shortTitle: "Flexible MOQ",
    title: "Flexible MOQ & Competitive Pricing",
    metric: "500 Units",
    metricSub: "Accessible Starting Minimum",
    icon: FiSliders,
    image: "/img/banner/service-two.jpg",
    bullets: ["Low Entry MOQ (500 pcs)", "Direct Factory Costing", "Scalable Bulk Capacity"],
    text: "We offer flexible minimum order quantities starting from just 500 units, ensuring you get the best value without compromising on quality. Our pricing is competitive, tailored to support your business needs—whether you're starting small or scaling up.",
  },
  {
    number: "03",
    shortTitle: "Operations",
    title: "Operation Support",
    metric: "24/7 Visibility",
    metricSub: "Sampling to Final Container",
    icon: FiHeadphones,
    image: "/img/banner/service.jpg",
    bullets: ["Dedicated Merchandisers", "Weekly Milestone Reports", "Seamless Export Logistics"],
    text: "Our dedicated merchandising team supports you with all the necessary information and updates throughout the production process. From sampling to final shipment, we keep you informed and in control every step of the way.",
  },
  {
    number: "04",
    shortTitle: "Quality Control",
    title: "Quality Assurance",
    metric: "4-Stage AQL",
    metricSub: "Cutting, Sewing, Inline & Final",
    icon: FiShield,
    image: "/img/banner/service-two.jpg",
    bullets: ["Fabric & Cutting Audits", "In-Line Sewing Checks", "Pre-Final & Final AQL"],
    text: "Our dedicated quality team is actively involved at every stage—from cutting and sewing to inline, pre-final, and final inspections—to ensure a consistently high-quality end product.",
  },
];

const OurService = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = services[activeIndex];

  useEffect(() => {
    AOS.init({ duration: 900, once: true });
  }, []);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? services.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % services.length);
  };

  const progressWidth = `${((activeIndex + 1) / services.length) * 100}%`;

  return (
    <section className="focus-pipeline-section">
      <div className="container">
        {/* Section Header */}
        <div className="focus-header" data-aos="fade-up">
          <div className="section-eyebrow">
            <span className="eyebrow-dot" />
            <span>How We Deliver</span>
          </div>
          <h2 className="section-title">
            Our Operational <span className="title-accent">Focus</span>
          </h2>
          <p className="section-subtitle">
            From initial R&amp;D and flexible 500-unit minimums to on-ground merchandising
            and final inspection—built for seamless global execution.
          </p>
        </div>

        {/* Horizontal Interactive Step Pipeline */}
        <div className="pipeline-nav-wrapper" data-aos="fade-up" data-aos-delay="100">
          <div className="pipeline-track" aria-hidden="true">
            <div className="pipeline-track-fill" style={{ width: progressWidth }} />
          </div>

          <div className="pipeline-steps" role="tablist" aria-label="Our Focus Stages">
            {services.map((step, idx) => {
              const Icon = step.icon;
              const isActive = idx === activeIndex;
              const isCompleted = idx <= activeIndex;

              return (
                <button
                  key={step.number}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`pipeline-step ${isActive ? "active" : ""} ${
                    isCompleted ? "completed" : ""
                  }`}
                  onClick={() => setActiveIndex(idx)}
                >
                  <div className="step-node">
                    <Icon />
                  </div>
                  <div className="step-meta">
                    <span className="step-num">Step {step.number}</span>
                    <span className="step-name">{step.shortTitle}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Featured Spotlight Stage */}
        <div
          key={current.number}
          className="focus-spotlight-card"
          data-aos="fade-up"
          data-aos-delay="160"
        >
          {/* Left: High-Impact Brand Gradient Blueprint Panel */}
          <div className="spotlight-content">
            <div className="watermark-num" aria-hidden="true">
              {current.number}
            </div>

            <div className="spotlight-top-row">
              <span className="stage-pill">
                Stage {current.number} of 04
              </span>

              <div className="stage-controls">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous Focus Area"
                  className="nav-circle-btn"
                >
                  <FiArrowLeft />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next Focus Area"
                  className="nav-circle-btn"
                >
                  <FiArrowRight />
                </button>
              </div>
            </div>

            <div className="spotlight-body">
              <h3 className="spotlight-title">{current.title}</h3>
              <p className="spotlight-desc">{current.text}</p>

              <div className="spotlight-bullets">
                {current.bullets.map((b) => (
                  <div key={b} className="bullet-item">
                    <span className="bullet-check">
                      <FiCheck />
                    </span>
                    <span>{b}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Visual Frame + Floating Proof Metric */}
          <div className="spotlight-media">
            <img
              src={current.image}
              alt={current.title}
              className="spotlight-img"
            />
            <div className="media-scrim" />

            {/* Floating Glass Metric Badge */}
            <div className="floating-metric-card">
              <div className="metric-badge-icon">
                {React.createElement(current.icon)}
              </div>
              <div className="metric-text">
                <strong>{current.metric}</strong>
                <span>{current.metricSub}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurService;