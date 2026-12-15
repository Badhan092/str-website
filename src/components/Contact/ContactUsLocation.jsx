"use client";

import React, { useEffect } from "react";
import { FiMapPin, FiArrowUpRight, FiNavigation } from "react-icons/fi";
import AOS from "aos";
import "aos/dist/aos.css";

const ContactUsLocation = () => {
  useEffect(() => {
    AOS.init({ duration: 900, once: true });
  }, []);

  return (
    <section className="relative overflow-hidden bg-[linear-gradient(180deg,#f4f8ff_0%,#ffffff_100%)] pb-20 pt-10 md:pb-28 md:pt-14">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-7">
        {/* Split Editorial Section Header */}
        <div
          className="mb-10 flex flex-col items-start justify-between gap-6 md:mb-12 lg:flex-row lg:items-end"
          data-aos="fade-up"
        >
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#1658ff]/20 bg-white px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.08em] text-[#0023c9] shadow-2xs">
              <FiMapPin className="text-sm text-[#1658ff]" />
              <span>Headquarters Map</span>
            </div>

            <h2 className="text-[clamp(1.95rem,3.2vw,2.75rem)] font-extrabold leading-[1.14] tracking-[-0.025em] text-slate-900">
              Our{" "}
              <span className="bg-[linear-gradient(95deg,rgb(0_35_201/94%)_0%,#1658ff_85%)] bg-clip-text text-transparent">
                Location
              </span>
            </h2>
          </div>

          <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
            <p className="max-w-md text-[15px] leading-[1.7] text-slate-600">
              We’re here! Check out our location below or open directions to
              visit our Dhaka office.
            </p>

            <a
              href="https://maps.google.com/?q=House+1/B+Road+10+Nikunja-2+Dhaka+1229+Bangladesh"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex shrink-0 items-center gap-2.5 rounded-full bg-[linear-gradient(95deg,rgb(0_35_201/94%)_0%,#1658ff_85%)] py-2 pl-5 pr-2 text-xs font-bold uppercase tracking-wider text-white no-underline shadow-[0_12px_26px_-6px_rgba(0,35,201,0.36)] transition-all duration-300 hover:-translate-y-0.5"
            >
              <span>Get Directions</span>
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-sm text-[#0023c9] transition-transform duration-300 group-hover:rotate-45">
                <FiArrowUpRight />
              </span>
            </a>
          </div>
        </div>

        {/* Framed Interactive Map Container */}
        <div
          data-aos="fade-up"
          data-aos-delay="100"
          className="overflow-hidden rounded-[32px] border border-[#1658ff]/15 bg-white p-3 shadow-[0_24px_60px_-18px_rgba(3,14,64,0.12)] sm:p-4"
        >
          <div className="relative overflow-hidden rounded-[24px] border border-slate-100 bg-[#eef4ff]">
            <iframe
              title="Office Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3651.9022640105146!2d90.39176331536418!3d23.750876794616173!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755b8940f207ed9%3A0x9c5f50fd2758b7a!2sSTR%20Sourcing!5e0!3m2!1sen!2sbd!4v1589876543210!5m2!1sen!2sbd"
              className="block h-[360px] w-full border-0 sm:h-[440px] lg:h-[480px]"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />

            {/* Floating Address & Quick-Navigation Pill Bar */}
            <div className="flex flex-col items-start justify-between gap-3 border-t border-slate-100 bg-white/95 px-5 py-4 backdrop-blur-md sm:flex-row sm:items-center sm:px-6">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#f1f5ff] text-base text-[#0023c9]">
                  <FiNavigation />
                </span>
                <div>
                  <p className="text-xs font-extrabold uppercase tracking-wider text-[#0023c9]">
                    STR Sourcing Corporate Office
                  </p>
                  <p className="text-sm font-medium text-slate-600">
                    House: 1/B (5th Floor), Road: 10, Nikunja-2, Dhaka-1229,
                    Bangladesh
                  </p>
                </div>
              </div>

              <a
                href="https://maps.google.com/?q=House+1/B+Road+10+Nikunja-2+Dhaka+1229+Bangladesh"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#1658ff]/20 bg-[#f6f9ff] px-4 py-2 text-xs font-extrabold uppercase tracking-wider text-[#0023c9] no-underline transition-colors hover:bg-[#eef4ff]"
              >
                <span>Open in Google Maps</span>
                <FiArrowUpRight className="text-sm" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactUsLocation;