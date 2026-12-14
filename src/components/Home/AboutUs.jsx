import React, { useEffect } from "react";
import { IoIosArrowForward } from "react-icons/io";
import { useRouter } from "next/router";
import AOS from "aos";
import "aos/dist/aos.css";

const AboutUs = () => {
  const router = useRouter();

  useEffect(() => {
    AOS.init({ duration: 900, once: true });
  }, []);

  const handleClick = () => {
    router.push("/we");
  };

  return (
    <section className="aboutus-wrapper">
      <div className="container">
        <div className="aboutus-section">
          {/* Left Column: Editorial Story & CTA */}
          <div className="aboutus-content" data-aos="fade-up">
            <div className="section-eyebrow">
              <span className="eyebrow-dot" />
              <span>About STR Sourcing</span>
            </div>

            <h2 className="section-title">
              Global Sourcing Built on{" "}
              <span className="title-accent">Integrity &amp; Excellence</span>
            </h2>

            <p className="section-description">
              At STR Sourcing, we are a global sourcing and export company anchored by
              three core values:{" "}
              <strong>Sustainability</strong>, <strong>Trustworthy</strong>{" "}
              execution, and social <strong>Responsibility</strong>. These principles
              define who we are and how we work—delivering world-class products with
              transparency and long-term impact.
            </p>

            <div className="mission-quote">
              <p>“Together, let’s craft a future woven with excellence.”</p>
            </div>

            <div className="aboutus-highlights">
              <div className="highlight-pill">
                <span className="check-badge">✓</span>
                <span>End-to-End Export &amp; QA</span>
              </div>
              <div className="highlight-pill">
                <span className="check-badge">✓</span>
                <span>Audited Global Partners</span>
              </div>
            </div>

            <button
              type="button"
              className="aboutus-btn"
              onClick={handleClick}
            >
              <span>Read More</span>
              <span className="btn-icon">
                <IoIosArrowForward />
              </span>
            </button>
          </div>

          {/* Right Column: Clean Bento Grid (Zero Overlap) */}
          <div className="aboutus-bento" data-aos="fade-up" data-aos-delay="150">
            {/* Left Tall Image Card (Full Height, Uncropped) */}
            <div className="bento-poster-card">
              <img
                src="/img/banner/about-us-font.jpg"
                alt="Design Your Destiny"
                className="poster-img"
              />
            </div>

            {/* Right Stacked Cards */}
            <div className="bento-right-stack">
              {/* Top Brand Journey Card */}
              <div className="bento-journey-card">
                <img
                  src="/img/banner/about-us-back.jpg"
                  alt="STR Global Operations"
                  className="journey-bg"
                />
                <div className="journey-overlay" />
                <div className="journey-content">
                  <span className="eyebrow-mini">Begin Your</span>
                  <h3 className="title">Journey</h3>
                  <span className="sub-mini">With Our Company</span>
                </div>
              </div>

              {/* Bottom S-T-R Pillars Card */}
              <div className="bento-pillars-card">
                <div className="pillars-top">
                  <div className="badge-letters">
                    <span>S</span>
                    <span>T</span>
                    <span>R</span>
                  </div>
                  <span className="pillars-tag">Core Values</span>
                </div>
                <p className="pillars-list">
                  Sustainability • Trustworthy • Responsibility
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;