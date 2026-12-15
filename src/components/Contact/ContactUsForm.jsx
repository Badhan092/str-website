"use client";

import React, { useState, useEffect, useRef } from "react";
import emailjs from "emailjs-com";
import {
  FiSend,
  FiUploadCloud,
  FiCheckCircle,
  FiAlertCircle,
  FiFile,
  FiX,
  FiBriefcase,
  FiUser,
  FiMail,
  FiGlobe,
  FiClock,
  FiArrowUpRight,
  FiPlus,
  FiCheck,
} from "react-icons/fi";
import AOS from "aos";
import "aos/dist/aos.css";

const sourcingCategories = [
  "Apparels",
  "Denim & Knitwear",
  "Home Textiles",
  "Workwear",
  "Footwear & Leather",
  "Jute & Eco-Crafts",
];

const ContactUsForm = () => {
  const fileInputRef = useRef(null);

  const [formData, setFormData] = useState({
    company: "",
    contact: "",
    service: "",
    email: "",
    website: "",
    file: null,
  });

  const [selectedTags, setSelectedTags] = useState([]);
  const [isDragging, setIsDragging] = useState(false);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [sendError, setSendError] = useState("");

  useEffect(() => {
    AOS.init({ duration: 900, once: true });
  }, []);

  const handleTagToggle = (tag) => {
    const exists = selectedTags.includes(tag);
    const updatedTags = exists
      ? selectedTags.filter((t) => t !== tag)
      : [...selectedTags, tag];

    setSelectedTags(updatedTags);

    // Sync selected pills smoothly with the service textarea
    const currentLines = formData.service
      .split(",")
      .map((s) => s.trim())
      .filter((s) => s && !sourcingCategories.includes(s));

    const merged = [...updatedTags, ...currentLines].join(", ");
    setFormData((prev) => ({ ...prev, service: merged }));

    if (errors.service && merged.trim()) {
      setErrors((prev) => ({ ...prev, service: "" }));
    }
  };

  const handleChange = (e) => {
    const { id, value, files } = e.target;
    if (files) {
      setFormData((prev) => ({ ...prev, [id]: files[0] || null }));
    } else {
      setFormData((prev) => ({ ...prev, [id]: value }));
    }

    if (errors[id]) {
      setErrors((prev) => ({ ...prev, [id]: "" }));
    }
    if (submitted) setSubmitted(false);
    if (sendError) setSendError("");
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const droppedFile = e.dataTransfer.files?.[0];
    if (droppedFile) {
      setFormData((prev) => ({ ...prev, file: droppedFile }));
    }
  };

  const handleClearFile = () => {
    setFormData((prev) => ({ ...prev, file: null }));
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.company.trim()) newErrors.company = "Company name is required";
    if (!formData.contact.trim())
      newErrors.contact = "Contact person is required";
    if (!formData.service.trim()) newErrors.service = "Service is required";
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Invalid email format";
    }
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      setIsSending(true);
      setSendError("");

      const templateParams = {
        company: formData.company,
        contact: formData.contact,
        service: formData.service,
        email: formData.email,
        website: formData.website,
        file: formData.file ? formData.file.name : "No file uploaded",
      };

      emailjs
        .send(
          "service_t0tsnjb",
          "template_7uldamk",
          templateParams,
          "9DbgdUuq08ZURVimu"
        )
        .then(() => {
          setSubmitted(true);
          setIsSending(false);
          setSelectedTags([]);
          setFormData({
            company: "",
            contact: "",
            service: "",
            email: "",
            website: "",
            file: null,
          });
          if (fileInputRef.current) {
            fileInputRef.current.value = "";
          }
        })
        .catch((err) => {
          console.error("Email sending failed:", err);
          setIsSending(false);
          setSendError(
            "Unable to send your message right now. Please try again or email info@strsourcing.com directly."
          );
        });
    }
  };

  return (
    <section className="relative overflow-hidden bg-[linear-gradient(180deg,#ffffff_0%,#f4f8ff_100%)] py-14 md:py-24">
      {/* Ambient Radial Mesh Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-16 h-[420px] w-[420px] rounded-full bg-[rgb(0_35_201/7%)] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-28 bottom-12 h-[420px] w-[420px] rounded-full bg-[#38bdf8]/12 blur-3xl"
      />

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-7">
        {/* Main Bento Surface */}
        <div
          data-aos="fade-up"
          className="grid grid-cols-1 gap-7 lg:grid-cols-12 lg:gap-8"
        >
          {/* LEFT 5 COLS: Full-Bleed Glassmorphic Visual Card */}
          <div className="relative flex min-h-[420px] flex-col justify-between overflow-hidden rounded-[32px] border border-[#1658ff]/15 bg-[#030e3d] p-7 text-white shadow-[0_28px_64px_-18px_rgba(3,14,64,0.24)] sm:p-9 lg:col-span-5 lg:min-h-[640px]">
            {/* Full-Bleed Background Photography */}
            <img
              src="/img/banner/contact-us.jpg"
              alt="STR Sourcing Merchandising & Client Support"
              className="absolute inset-0 h-full w-full object-cover object-center opacity-85 transition-transform duration-700 hover:scale-105"
            />

            {/* Multi-Stop Midnight-Cobalt Gradient Scrim */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, rgba(3, 14, 64, 0.55) 0%, rgba(3, 14, 64, 0.25) 40%, rgba(2, 11, 52, 0.94) 100%)",
              }}
            />

            {/* Top Glass Status Pill */}
            <div className="relative z-10 flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/12 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-wider text-white backdrop-blur-md">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                <span>Merchandising Desk Active</span>
              </span>

              <span className="rounded-full border border-white/15 bg-[#030e3d]/50 px-3 py-1 text-[11px] font-semibold text-blue-200 backdrop-blur-md">
                Dhaka • USA • EU
              </span>
            </div>

            {/* Bottom Frosted Glass Bento Metrics */}
            <div className="relative z-10 mt-auto space-y-4">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-[0.12em] text-blue-300">
                  Direct OEM &amp; ODM Partner
                </p>
                <h3 className="mt-1.5 text-2xl font-extrabold leading-snug tracking-tight text-white sm:text-[26px]">
                  From Tech Pack to Global Shipment
                </h3>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-md">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-blue-200">
                    <FiClock className="text-sm" />
                    <span>Sample Lead Time</span>
                  </div>
                  <p className="mt-1 text-lg font-extrabold text-white">
                    ~2 Weeks
                  </p>
                </div>

                <div className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-md">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-blue-200">
                    <FiCheckCircle className="text-sm" />
                    <span>Order Flexibility</span>
                  </div>
                  <p className="mt-1 text-lg font-extrabold text-white">
                    Low MOQ Ready
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT 7 COLS: Modern Floating-Label Inquiry Card */}
          <div className="rounded-[32px] border border-[#1658ff]/15 bg-white/95 p-6 shadow-[0_24px_60px_-18px_rgba(3,14,64,0.09)] backdrop-blur-xl sm:p-9 lg:col-span-7 lg:p-11">
            {/* Header */}
            <div className="mb-8 flex flex-col justify-between gap-3 border-b border-slate-100 pb-6 sm:flex-row sm:items-end">
              <div>
                <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.1em] text-[#0023c9]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#1658ff]" />
                  <span>Project &amp; Sourcing Brief</span>
                </span>
                <h2 className="mt-2 text-[clamp(1.75rem,2.7vw,2.3rem)] font-extrabold leading-tight tracking-[-0.025em] text-slate-900">
                  Get In{" "}
                  <span className="bg-[linear-gradient(95deg,rgb(0_35_201/94%)_0%,#1658ff_85%)] bg-clip-text text-transparent">
                    Touch
                  </span>
                </h2>
              </div>

              <p className="max-w-xs text-xs leading-relaxed text-slate-500 sm:text-right">
                Fill out the details below and our sourcing specialist will
                reach out shortly.
              </p>
            </div>

            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              {/* Row 1: Floating Label Inputs — Company & Contact Person */}
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {/* Company */}
                <div>
                  <div className="relative">
                    <input
                      type="text"
                      id="company"
                      value={formData.company}
                      onChange={handleChange}
                      placeholder=" "
                      className={`peer w-full rounded-2xl border bg-slate-50/70 pb-2.5 pl-11 pr-4 pt-6 text-sm font-semibold text-slate-900 transition-all focus:bg-white focus:outline-none focus:ring-4 ${
                        errors.company
                          ? "border-rose-400 focus:border-rose-500 focus:ring-rose-500/10"
                          : "border-slate-200/90 focus:border-[rgb(0_35_201/94%)] focus:ring-[rgb(0_35_201/8%)]"
                      }`}
                    />
                    <FiBriefcase className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-base text-slate-400 transition-colors peer-focus:text-[#0023c9]" />
                    <label
                      htmlFor="company"
                      className="pointer-events-none absolute left-11 top-2 text-[10.5px] font-extrabold uppercase tracking-wider text-slate-500 transition-all peer-placeholder-shown:top-1/2 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:text-xs peer-placeholder-shown:font-semibold peer-placeholder-shown:normal-case peer-placeholder-shown:tracking-normal peer-placeholder-shown:text-slate-400 peer-focus:top-2 peer-focus:translate-y-0 peer-focus:text-[10.5px] peer-focus:font-extrabold peer-focus:uppercase peer-focus:tracking-wider peer-focus:text-[#0023c9]"
                    >
                      Name of Company *
                    </label>
                  </div>
                  {errors.company && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs font-semibold text-rose-600">
                      <FiAlertCircle className="shrink-0" />
                      <span>{errors.company}</span>
                    </p>
                  )}
                </div>

                {/* Contact Person */}
                <div>
                  <div className="relative">
                    <input
                      type="text"
                      id="contact"
                      value={formData.contact}
                      onChange={handleChange}
                      placeholder=" "
                      className={`peer w-full rounded-2xl border bg-slate-50/70 pb-2.5 pl-11 pr-4 pt-6 text-sm font-semibold text-slate-900 transition-all focus:bg-white focus:outline-none focus:ring-4 ${
                        errors.contact
                          ? "border-rose-400 focus:border-rose-500 focus:ring-rose-500/10"
                          : "border-slate-200/90 focus:border-[rgb(0_35_201/94%)] focus:ring-[rgb(0_35_201/8%)]"
                      }`}
                    />
                    <FiUser className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-base text-slate-400 transition-colors peer-focus:text-[#0023c9]" />
                    <label
                      htmlFor="contact"
                      className="pointer-events-none absolute left-11 top-2 text-[10.5px] font-extrabold uppercase tracking-wider text-slate-500 transition-all peer-placeholder-shown:top-1/2 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:text-xs peer-placeholder-shown:font-semibold peer-placeholder-shown:normal-case peer-placeholder-shown:tracking-normal peer-placeholder-shown:text-slate-400 peer-focus:top-2 peer-focus:translate-y-0 peer-focus:text-[10.5px] peer-focus:font-extrabold peer-focus:uppercase peer-focus:tracking-wider peer-focus:text-[#0023c9]"
                    >
                      Contact Person *
                    </label>
                  </div>
                  {errors.contact && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs font-semibold text-rose-600">
                      <FiAlertCircle className="shrink-0" />
                      <span>{errors.contact}</span>
                    </p>
                  )}
                </div>
              </div>

              {/* Row 2: Floating Label Inputs — Email & Website */}
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {/* Email */}
                <div>
                  <div className="relative">
                    <input
                      type="email"
                      id="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder=" "
                      className={`peer w-full rounded-2xl border bg-slate-50/70 pb-2.5 pl-11 pr-4 pt-6 text-sm font-semibold text-slate-900 transition-all focus:bg-white focus:outline-none focus:ring-4 ${
                        errors.email
                          ? "border-rose-400 focus:border-rose-500 focus:ring-rose-500/10"
                          : "border-slate-200/90 focus:border-[rgb(0_35_201/94%)] focus:ring-[rgb(0_35_201/8%)]"
                      }`}
                    />
                    <FiMail className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-base text-slate-400 transition-colors peer-focus:text-[#0023c9]" />
                    <label
                      htmlFor="email"
                      className="pointer-events-none absolute left-11 top-2 text-[10.5px] font-extrabold uppercase tracking-wider text-slate-500 transition-all peer-placeholder-shown:top-1/2 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:text-xs peer-placeholder-shown:font-semibold peer-placeholder-shown:normal-case peer-placeholder-shown:tracking-normal peer-placeholder-shown:text-slate-400 peer-focus:top-2 peer-focus:translate-y-0 peer-focus:text-[10.5px] peer-focus:font-extrabold peer-focus:uppercase peer-focus:tracking-wider peer-focus:text-[#0023c9]"
                    >
                      Business Email *
                    </label>
                  </div>
                  {errors.email && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs font-semibold text-rose-600">
                      <FiAlertCircle className="shrink-0" />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>

                {/* Website */}
                <div>
                  <div className="relative">
                    <input
                      type="text"
                      id="website"
                      value={formData.website}
                      onChange={handleChange}
                      placeholder=" "
                      className="peer w-full rounded-2xl border border-slate-200/90 bg-slate-50/70 pb-2.5 pl-11 pr-4 pt-6 text-sm font-semibold text-slate-900 transition-all focus:border-[rgb(0_35_201/94%)] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[rgb(0_35_201/8%)]"
                    />
                    <FiGlobe className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-base text-slate-400 transition-colors peer-focus:text-[#0023c9]" />
                    <label
                      htmlFor="website"
                      className="pointer-events-none absolute left-11 top-2 text-[10.5px] font-extrabold uppercase tracking-wider text-slate-500 transition-all peer-placeholder-shown:top-1/2 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:text-xs peer-placeholder-shown:font-semibold peer-placeholder-shown:normal-case peer-placeholder-shown:tracking-normal peer-placeholder-shown:text-slate-400 peer-focus:top-2 peer-focus:translate-y-0 peer-focus:text-[10.5px] peer-focus:font-extrabold peer-focus:uppercase peer-focus:tracking-wider peer-focus:text-[#0023c9]"
                    >
                      Website (Optional)
                    </label>
                  </div>
                </div>
              </div>

              {/* Row 3: Interactive Quick-Select Category Pills + Service Textarea */}
              <div>
                <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
                  <label
                    htmlFor="service"
                    className="text-xs font-extrabold uppercase tracking-wider text-slate-700"
                  >
                    What service you need from STR Sourcing?{" "}
                    <span className="text-rose-500">*</span>
                  </label>
                  <span className="text-[11px] font-medium text-slate-400">
                    Tap to quick-add categories
                  </span>
                </div>

                {/* Quick-Select Interactive Pills */}
                <div className="mb-3 flex flex-wrap gap-2">
                  {sourcingCategories.map((cat) => {
                    const active = selectedTags.includes(cat);
                    return (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => handleTagToggle(cat)}
                        className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold transition-all duration-200 ${
                          active
                            ? "bg-[rgb(0_35_201/94%)] text-white shadow-[0_6px_16px_-4px_rgba(0,35,201,0.4)]"
                            : "border border-slate-200 bg-slate-50/80 text-slate-600 hover:border-[#1658ff]/40 hover:bg-[#f4f8ff] hover:text-[#0023c9]"
                        }`}
                      >
                        {active ? (
                          <FiCheck className="text-xs" />
                        ) : (
                          <FiPlus className="text-xs text-slate-400" />
                        )}
                        <span>{cat}</span>
                      </button>
                    );
                  })}
                </div>

                <textarea
                  id="service"
                  rows="3"
                  value={formData.service}
                  onChange={handleChange}
                  placeholder="Describe your product requirements, target quantities, fabrics, or custom specifications..."
                  className={`w-full rounded-2xl border bg-slate-50/70 px-4 py-3 text-sm font-medium leading-relaxed text-slate-900 placeholder-slate-400 transition-all focus:bg-white focus:outline-none focus:ring-4 ${
                    errors.service
                      ? "border-rose-400 focus:border-rose-500 focus:ring-rose-500/10"
                      : "border-slate-200/90 focus:border-[rgb(0_35_201/94%)] focus:ring-[rgb(0_35_201/8%)]"
                  }`}
                />
                {errors.service && (
                  <p className="mt-1.5 flex items-center gap-1 text-xs font-semibold text-rose-600">
                    <FiAlertCircle className="shrink-0" />
                    <span>{errors.service}</span>
                  </p>
                )}
              </div>

              {/* Row 4: Drag-and-Drop Tech Pack Upload Zone */}
              <div>
                <input
                  ref={fileInputRef}
                  type="file"
                  id="file"
                  onChange={handleChange}
                  className="sr-only"
                />

                {formData.file ? (
                  <div className="flex items-center justify-between gap-3 rounded-2xl border border-[#1658ff]/30 bg-[#f2f6ff] px-4 py-3.5">
                    <div className="flex min-w-0 items-center gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[linear-gradient(135deg,rgb(0_35_201/94%)_0%,#1658ff_100%)] text-base text-white shadow-xs">
                        <FiFile />
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-bold text-slate-900">
                          {formData.file.name}
                        </p>
                        <p className="text-xs font-medium text-slate-500">
                          {(formData.file.size / 1024).toFixed(1)} KB • Ready to
                          attach
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={handleClearFile}
                      aria-label="Remove attached file"
                      className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500 transition-colors hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600"
                    >
                      <FiX />
                    </button>
                  </div>
                ) : (
                  <label
                    htmlFor="file"
                    onDragOver={(e) => {
                      e.preventDefault();
                      setIsDragging(true);
                    }}
                    onDragLeave={() => setIsDragging(false)}
                    onDrop={handleDrop}
                    className={`group flex cursor-pointer items-center justify-between gap-4 rounded-2xl border border-dashed px-4 py-3.5 transition-all ${
                      isDragging
                        ? "border-[rgb(0_35_201/94%)] bg-[#eef4ff] ring-4 ring-[rgb(0_35_201/8%)]"
                        : "border-slate-300 bg-slate-50/60 hover:border-[#1658ff]/50 hover:bg-[#f6f9ff]"
                    }`}
                  >
                    <div className="flex items-center gap-3.5">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#1658ff]/15 bg-white text-lg text-[#0023c9] shadow-2xs transition-transform duration-200 group-hover:-translate-y-0.5">
                        <FiUploadCloud />
                      </span>
                      <div>
                        <p className="text-sm font-bold text-slate-800 group-hover:text-[#0023c9]">
                          Drop tech pack here or{" "}
                          <span className="underline decoration-[#1658ff]/50 underline-offset-2">
                            browse file
                          </span>
                        </p>
                        <p className="text-xs text-slate-500">
                          Optional • Supports PDF, XLSX, DOCX, or reference
                          images
                        </p>
                      </div>
                    </div>

                    <FiArrowUpRight className="hidden shrink-0 text-base text-slate-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#0023c9] sm:block" />
                  </label>
                )}
              </div>

              {/* Submit Row */}
              <div className="flex flex-col items-start justify-between gap-4 pt-2 sm:flex-row sm:items-center">
                <button
                  type="submit"
                  disabled={isSending}
                  className="group inline-flex w-full cursor-pointer items-center justify-center gap-3 rounded-full bg-[linear-gradient(95deg,rgb(0_35_201/94%)_0%,#1658ff_85%)] py-3 pl-7 pr-3 text-xs font-extrabold uppercase tracking-wider text-white shadow-[0_14px_30px_-6px_rgba(0,35,201,0.42)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_36px_-6px_rgba(0,35,201,0.52)] disabled:cursor-not-allowed disabled:opacity-65 sm:w-auto"
                >
                  <span>
                    {isSending ? "Sending Inquiry..." : "Send Inquiry"}
                  </span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-sm text-[#0023c9] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                    <FiSend />
                  </span>
                </button>

                <span className="text-xs font-medium text-slate-400">
                  Direct dispatch to{" "}
                  <strong className="font-semibold text-slate-600">
                    info@strsourcing.com
                  </strong>
                </span>
              </div>

              {/* Status Alerts */}
              {submitted && (
                <div
                  role="status"
                  className="flex items-center gap-3 rounded-2xl border border-emerald-200 bg-emerald-50/90 px-4 py-3.5 text-sm font-bold text-emerald-800"
                >
                  <FiCheckCircle className="shrink-0 text-lg text-emerald-600" />
                  <span>Thank you! Your information was sent.</span>
                </div>
              )}

              {sendError && (
                <div
                  role="alert"
                  className="flex items-center gap-3 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3.5 text-sm font-semibold text-rose-700"
                >
                  <FiAlertCircle className="shrink-0 text-lg text-rose-600" />
                  <span>{sendError}</span>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactUsForm;