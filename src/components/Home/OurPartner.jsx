"use client";
import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import { FiShield } from "react-icons/fi";
import "swiper/css";

// Partner logo data
const partnerLogos = [
  { id: 1, src: "/img/partner/partner1.png", alt: "OEKO-TEX Standard 100" },
  { id: 2, src: "/img/partner/partner3.png", alt: "Organic Content Standard" },
  { id: 3, src: "/img/partner/partner6.png", alt: "Higg Index" },
  { id: 4, src: "/img/partner/partner2.png", alt: "GOTS Certified" },
  { id: 5, src: "/img/partner/partner4.png", alt: "ISO Certified" },
  { id: 6, src: "/img/partner/partner5.png", alt: "amfori BSCI" },
  { id: 7, src: "/img/partner/partner7.png", alt: "WRAP Certified" },
  { id: 8, src: "/img/partner/partner8.png", alt: "Sedex Member" },
  { id: 9, src: "/img/partner/partner9.png", alt: "Compliance Standard" },
];

const OurPartner = () => {
  useEffect(() => {
    AOS.init({ duration: 900, once: true });
  }, []);

  return (
    <section className="our-partner-section">
      <div className="container">
        {/* Editorial Header */}
        <div className="partner-header" data-aos="fade-up">
          <div className="header-left">
            <div className="section-eyebrow">
              <FiShield className="eyebrow-icon" />
              <span>Certifications &amp; Compliance</span>
            </div>

            <h2 className="section-title">
              Compliant With{" "}
              <span className="title-accent">International Standards</span>
            </h2>

            <p className="section-subtitle">
              Our manufacturing partners adhere strictly to globally recognized social,
              environmental, and quality codes of conduct.
            </p>
          </div>

          <div className="compliance-trust-pill">
            <span className="pulse-dot" />
            <div className="pill-copy">
              <strong>Audited Facilities</strong>
              <span>Social, Safety &amp; Eco Verified</span>
            </div>
          </div>
        </div>

        {/* Continuous Smooth Logo Marquee */}
        <div className="partner-marquee-wrap" data-aos="fade-up" data-aos-delay="120">
          <Swiper
            modules={[Autoplay]}
            spaceBetween={20}
            slidesPerView={2}
            speed={3200}
            autoplay={{
              delay: 0,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            loop={true}
            allowTouchMove={true}
            breakpoints={{
              360: { slidesPerView: 2.5, spaceBetween: 14 },
              576: { slidesPerView: 3.5, spaceBetween: 16 },
              768: { slidesPerView: 4.5, spaceBetween: 20 },
              1024: { slidesPerView: 6, spaceBetween: 22 },
            }}
            className="partner-swiper"
          >
            {partnerLogos.map((logo) => (
              <SwiperSlide key={logo.id}>
                <div className="partner-card" title={logo.alt}>
                  <img src={logo.src} alt={logo.alt} loading="lazy" />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
};

export default OurPartner;