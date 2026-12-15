"use client";

import React, { useEffect } from "react";
import { LuMapPinCheck, LuPhoneCall, LuTimer } from "react-icons/lu";
import AOS from "aos";
import "aos/dist/aos.css";

const ContactItem = ({ number, eyebrow, Icon, title, texts, index }) => (
  <article
    data-aos="fade-up"
    data-aos-delay={index * 95}
    className="group relative flex flex-col justify-between overflow-hidden rounded-[28px] border border-[#1658ff]/15 bg-white p-7 shadow-[0_20px_48px_-16px_rgba(3,14,64,0.1)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[rgb(0_35_201/38%)] hover:shadow-[0_28px_58px_-14px_rgba(0,35,201,0.2)] sm:p-8"
  >
    {/* Top Hover Gradient Accent Line */}
    <div
      aria-hidden="true"
      className="absolute left-0 right-0 top-0 h-1 bg-[linear-gradient(90deg,rgb(0_35_201/94%)_0%,#1658ff_100%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
    />

    {/* Oversized Subtle Background Numeral */}
    <span
      aria-hidden="true"
      className="pointer-events-none absolute -bottom-3 right-5 select-none text-7xl font-black leading-none text-[#0023c9]/[0.045] transition-colors duration-300 group-hover:text-[#0023c9]/[0.08]"
    >
      {number}
    </span>

    <div className="relative z-10">
      {/* Header Row: Cobalt Icon Box + Eyebrow Pill */}
      <div className="flex items-center justify-between gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#1658ff]/15 bg-[#f4f8ff] text-xl text-[#0023c9] transition-all duration-300 group-hover:scale-105 group-hover:border-transparent group-hover:bg-[linear-gradient(135deg,rgb(0_35_201/94%)_0%,#1658ff_100%)] group-hover:text-white group-hover:shadow-[0_10px_22px_-6px_rgba(0,35,201,0.42)]">
          <Icon />
        </div>

        <span className="rounded-full border border-[#1658ff]/15 bg-[#f7faff] px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#0023c9]">
          {number} • {eyebrow}
        </span>
      </div>

      {/* Card Title */}
      <h3 className="mt-6 text-xl font-extrabold tracking-tight text-slate-900 transition-colors group-hover:text-[#0023c9]">
        {title}
      </h3>

      {/* Contact Details */}
      <div className="mt-4 space-y-2.5 border-t border-slate-100 pt-4 text-[14.5px] leading-[1.74] text-slate-600">
        {texts.map((text, idx) => (
          <div key={idx}>
            {typeof text === "string" ? (
              <p>{text}</p>
            ) : text.href ? (
              <p>
                {text.label && (
                  <strong className="font-bold text-slate-800">
                    {text.label}
                  </strong>
                )}
                <a
                  href={text.href}
                  className="font-semibold text-[#0023c9] no-underline transition-colors hover:text-[#1658ff]"
                >
                  {text.value}
                </a>
              </p>
            ) : (
              <p>
                {text.label && (
                  <strong className="font-bold text-slate-800">
                    {text.label}
                  </strong>
                )}
                <span>{text.value}</span>
              </p>
            )}
          </div>
        ))}
      </div>
    </div>

    {/* Bottom Micro Accent Bar */}
    <div className="relative z-10 mt-7 flex items-center gap-2 pt-1">
      <span className="h-1 w-7 rounded-full bg-[#1658ff]/25 transition-all duration-300 group-hover:w-14 group-hover:bg-[rgb(0_35_201/94%)]" />
      <span className="h-1 w-1.5 rounded-full bg-[#1658ff]/20" />
    </div>
  </article>
);

const ContactUsList = () => {
  useEffect(() => {
    AOS.init({ duration: 900, once: true });
  }, []);

  const contactItems = [
    {
      number: "01",
      eyebrow: "Headquarters",
      Icon: LuMapPinCheck,
      title: "Our Address",
      texts: [
        "House: 1/B (5th Floor), Road: 10, Nikunja-2, Dhaka-1229, Bangladesh",
      ],
    },
    {
      number: "02",
      eyebrow: "Direct Desk",
      Icon: LuPhoneCall,
      title: "Contact",
      texts: [
        { label: "Mobile: ", value: "+880 1672916863, +880 1787794547" },
        {
          label: "Email: ",
          value: "info@strsourcing.com",
          href: "mailto:info@strsourcing.com",
        },
      ],
    },
    {
      number: "03",
      eyebrow: "Schedule",
      Icon: LuTimer,
      title: "Hours Of Operations",
      texts: ["Mon - Fri: 9am - 5pm", "Sat - Sun: 10am - 2pm"],
    },
  ];

  return (
    <section className="relative overflow-hidden bg-white py-12 md:py-16">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-7">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-7">
          {contactItems.map((item, index) => (
            <ContactItem key={item.number} index={index} {...item} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ContactUsList;