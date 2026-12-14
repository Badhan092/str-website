"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  FiMapPin,
  FiMail,
  FiCopy,
  FiCheck,
  FiGlobe,
  FiArrowUpRight,
} from "react-icons/fi";
import Aos from "aos";
import "aos/dist/aos.css";

const locations = [
  {
    id: "bd",
    badge: "Head Office • South Asia",
    country: "Bangladesh (Head Office)",
    address: "House# 1/B, Road# 10, Nikunja 2, Khilket, Dhaka-1229",
    email: "info@strsourcing.com",
    isHQ: true,
  },
  {
    id: "usa",
    badge: "North America Hub",
    country: "USA (Contact Address)",
    address: "7829 Cardinal Cove North, Indianapolis, IN-46256",
    email: "usa.info@strsourcing.com",
    isHQ: false,
  },
  {
    id: "de",
    badge: "European Hub",
    country: "Germany (Contact Address)",
    address: "Adam-Opel-Straße 24, 60386, Frankfurt am Main",
    email: "germany.info@strsourcing.com",
    isHQ: false,
  },
];

const ContactUs = () => {
  const [copiedEmail, setCopiedEmail] = useState("");
  const [selectedHub, setSelectedHub] = useState("bd");

  useEffect(() => {
    Aos.init({ duration: 900, once: true });
  }, []);

  const handleCopyEmail = (e, email) => {
    e.stopPropagation();
    navigator.clipboard?.writeText(email);
    setCopiedEmail(email);
    setTimeout(() => setCopiedEmail(""), 2200);
  };

  return (
    <section className="contactus-wrapper">
      <div className="container">
        {/* Editorial Header */}
        <div className="contact-header" data-aos="fade-up">
          <div className="header-left">
            <div className="section-eyebrow">
              <FiGlobe className="eyebrow-icon" />
              <span>Global Presence</span>
            </div>

            <h2 className="section-title">
              Contact <span className="title-accent">Us</span>
            </h2>

            <p className="section-description">
              Have questions or want to collaborate? Reach out to any of our regional
              offices — we’re here to support you every step of the way.
            </p>
          </div>

          <Link href="/contact-us" className="inquiry-pill-btn">
            <span>Send Direct Inquiry</span>
            <span className="btn-circle">
              <FiArrowUpRight />
            </span>
          </Link>
        </div>

        {/* Main Split Layout */}
        <div className="contactus-section">
          {/* Left: Interactive Office Location Cards */}
          <div className="office-locations-list" data-aos="fade-up" data-aos-delay="100">
            {locations.map((loc) => {
              const isSelected = selectedHub === loc.id;
              const isCopied = copiedEmail === loc.email;

              return (
                <article
                  key={loc.id}
                  className={`office-card ${isSelected ? "active" : ""}`}
                  onClick={() => setSelectedHub(loc.id)}
                >
                  <div className="card-top">
                    <span className={`region-badge ${loc.isHQ ? "hq" : ""}`}>
                      {loc.badge}
                    </span>

                    <button
                      type="button"
                      className={`copy-email-btn ${isCopied ? "copied" : ""}`}
                      onClick={(e) => handleCopyEmail(e, loc.email)}
                      title="Copy email address"
                    >
                      {isCopied ? (
                        <>
                          <FiCheck />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <FiCopy />
                          <span>Copy Email</span>
                        </>
                      )}
                    </button>
                  </div>

                  <h3 className="office-title">{loc.country}</h3>

                  <div className="office-details">
                    <div className="detail-row">
                      <FiMapPin className="detail-icon" />
                      <span>{loc.address}</span>
                    </div>

                    <div className="detail-row">
                      <FiMail className="detail-icon" />
                      <a
                        href={`mailto:${loc.email}?subject=Inquiry&body=Hello, I’d like to...`}
                        onClick={(e) => e.stopPropagation()}
                      >
                        {loc.email}
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Right: Framed Global Network Map */}
          <div className="office-map-card" data-aos="fade-up" data-aos-delay="180">
            <div className="map-top-bar">
              <div className="map-status">
                <span className="live-dot" />
                <span>Connected Global Supply Network</span>
              </div>
              <span className="hubs-count">3 Regional Hubs</span>
            </div>

            <div className="map-frame">
              <img
                src="/img/banner/map-location.png"
                alt="STR Global Office Locations Map — USA, Germany, Bangladesh"
              />
            </div>

            <div className="map-bottom-bar">
              <div className="hub-tags">
                {locations.map((loc) => (
                  <button
                    key={loc.id}
                    type="button"
                    className={`hub-chip ${selectedHub === loc.id ? "active" : ""}`}
                    onClick={() => setSelectedHub(loc.id)}
                  >
                    <span className="chip-dot" />
                    <span>{loc.country.split(" ")[0]}</span>
                  </button>
                ))}
              </div>

              <span className="timezone-note">Dhaka • Frankfurt • Indiana</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactUs;