"use client";
import React, { useEffect } from "react";
import Link from "next/link";
import { FiArrowUpRight, FiHeart, FiCheckCircle } from "react-icons/fi";
import AOS from "aos";
import "aos/dist/aos.css";

const causes = [
  {
    id: "farmer-fund",
    tag: "1% of Every Sale",
    title: "Fund for Cotton & Jute Farmers",
    icon: "/img/icons/farmer.png",
    alt: "Farmer Fund",
    highlights: ["1% Direct Sales Allocation", "Farming Family Livelihood Support"],
    description: (
      <>
        We have taken the initiative to establish a dedicated fund to support
        cotton-jute farmers and their families across cotton-jute growing regions.{" "}
        <strong>1% of the sales value</strong> of each product is contributed directly
        into this fund, ensuring every purchase supports a meaningful cause.
      </>
    ),
  },
  {
    id: "children-fund",
    tag: "Ages 5–12 Education",
    title: "Fund for Children",
    icon: "/img/icons/children.png",
    alt: "Children Education",
    highlights: ["School Renovation & Building", "Essential Learning Equipment"],
    description: (
      <>
        This project aims to empower underserved children between the{" "}
        <strong>ages of 5 and 12</strong> to achieve better education through local
        schools—funding the construction or renovation of classrooms and providing
        essential learning equipment.
      </>
    ),
  },
];

const Donation = () => {
  useEffect(() => {
    AOS.init({ duration: 900, once: true });
  }, []);

  return (
    <section className="donation-section">
      <div className="container">
        {/* Editorial Header */}
        <div className="donation-header" data-aos="fade-up">
          <div className="section-eyebrow">
            <FiHeart className="eyebrow-heart" />
            <span>Social Responsibility &amp; CSR</span>
          </div>
          <h2 className="section-title">
            Support Through <span className="title-accent">Every Purchase</span>
          </h2>
          <p className="section-description">
            Every product you source with STR contributes directly to grassroots farming
            communities and primary education initiatives.
          </p>
        </div>

        {/* Twin Editorial Cause Cards */}
        <div className="donation-cards">
          {causes.map((cause, idx) => (
            <article
              key={cause.id}
              className="donation-card"
              data-aos="fade-up"
              data-aos-delay={idx * 120}
            >
              {/* Top Row: Icon Badge + Impact Metric Pill */}
              <div className="card-top-row">
                <div className="icon-frame">
                  <img src={cause.icon} alt={cause.alt} />
                </div>

                <span className="impact-pill">{cause.tag}</span>
              </div>

              {/* Main Copy */}
              <div className="card-body">
                <h3>{cause.title}</h3>
                <p>{cause.description}</p>
              </div>

              {/* Bottom Key Deliverables */}
              <div className="card-footer-tags">
                {cause.highlights.map((item) => (
                  <div key={item} className="highlight-tag">
                    <FiCheckCircle className="check-icon" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>

        {/* Bottom Brand CSR Strip */}
        <div className="csr-banner-strip" data-aos="fade-up" data-aos-delay="180">
          <div className="strip-left">
            <span className="strip-badge">STR CSR Pledge</span>
            <p>
              Committed to measurable social impact across our supply chain communities.
            </p>
          </div>

          <Link href="/csr" className="strip-cta">
            <span>Explore Our CSR Initiatives</span>
            <span className="cta-circle">
              <FiArrowUpRight />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Donation;