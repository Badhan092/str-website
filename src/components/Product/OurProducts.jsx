"use client";

import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import Link from "next/link";
import { FiArrowUpRight } from "react-icons/fi";
import products from "@/data/products";

const OurProducts = () => {
  useEffect(() => {
    AOS.init({ duration: 900, once: true });
  }, []);

  return (
    <section className="relative overflow-hidden bg-[linear-gradient(180deg,#f6f9ff_0%,#ffffff_100%)] py-16 md:py-24">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-7">
        {/* Split Editorial Header */}
        <div
          className="mb-12 flex flex-col items-start justify-between gap-8 md:mb-14 lg:flex-row lg:items-end"
          data-aos="fade-up"
        >
          <div>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#1658ff]/20 bg-white px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.08em] text-[#0023c9] shadow-[0_2px_10px_rgba(0,35,201,0.06)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#1658ff]" />
              <span>Product Portfolio</span>
            </div>

            <h2 className="text-[clamp(2rem,3.3vw,2.85rem)] font-extrabold leading-[1.14] tracking-[-0.02em] text-slate-900">
              Our{" "}
              <span className="bg-[linear-gradient(90deg,rgb(0_35_201/94%)_0%,#1658ff_85%)] bg-clip-text text-transparent">
                Products
              </span>
            </h2>
          </div>

          <div className="flex max-w-[540px] flex-col items-start gap-5 sm:flex-row sm:items-center lg:max-w-[660px]">
            <p className="text-[15px] leading-[1.68] text-slate-600">
              Explore our diverse apparel, workwear, home textile, and
              eco-artisanal sourcing categories crafted to international
              compliance standards.
            </p>

            <Link
              href="/products"
              className="group inline-flex shrink-0 items-center gap-3 rounded-full bg-[linear-gradient(95deg,rgb(0_35_201/94%)_0%,#1658ff_85%)] py-2 pl-5 pr-2 text-xs font-bold uppercase tracking-wider text-white no-underline shadow-[0_12px_28px_-6px_rgba(0,35,201,0.38)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_34px_-6px_rgba(0,35,201,0.48)]"
            >
              <span>Explore All</span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-sm text-[#0023c9] transition-transform duration-300 group-hover:rotate-45">
                <FiArrowUpRight />
              </span>
            </Link>
          </div>
        </div>

        {/* 4-Column Full-Bleed Lookbook Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product, index) => {
            const itemNum = String(index + 1).padStart(2, "0");

            return (
              <Link
                href={`/products/${product.id}`}
                key={product.id}
                data-aos="fade-up"
                data-aos-delay={(index % 4) * 90}
                className="group block no-underline"
              >
                <article className="relative h-[410px] w-full overflow-hidden rounded-[26px]  border-[#1658ff]/15 bg-[#030e3d] shadow-[0_20px_46px_-16px_rgba(3,14,64,0.2)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#1658ff]/40 hover:shadow-[0_28px_56px_-14px_rgba(0,35,201,0.3)] sm:h-[440px]">
                  {/* Full-Bleed Image */}
                  <img
                    src={product.image}
                    alt={product.title}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />

                  {/* Deep Midnight-Cobalt Gradient Scrim */}
                  <div
                    className="absolute inset-0 z-[1] transition-opacity duration-300"
                    style={{
                      background:"linear-gradient(180deg, rgba(3, 14, 64, 0.22) 0%, rgba(3, 14, 64, 0.25) 38%, rgba(2, 11, 52, 0.94) 100%)",
                    }}
                  />

                  {/* Subtle Cobalt Hover Glow Overlay */}
                  <div
                    className="pointer-events-none absolute inset-0 z-[1] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    style={{
                      background:
                        "linear-gradient(180deg, transparent 35%, rgba(0, 35, 201, 0.55) 100%)",
                    }}
                  />

                  {/* Top Floating Index & Action Arrow */}
                  <div className="absolute left-5 right-5 top-5 z-[2] flex items-center justify-between">
                    <span className="rounded-full border border-white/25 bg-[#030e3d]/55 px-3.5 py-1 text-xs font-extrabold tracking-wider text-white backdrop-blur-md">
                      {itemNum}
                    </span>

                    <span
                      aria-hidden="true"
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-white/15 text-base text-white backdrop-blur-md transition-all duration-300 group-hover:rotate-45 group-hover:border-white group-hover:bg-white group-hover:text-[#0023c9]"
                    >
                      <FiArrowUpRight />
                    </span>
                  </div>

                  {/* Bottom Content Overlay */}
                  <div className="absolute bottom-0 left-0 right-0 z-[2] p-6 text-white">
                    <h3 className="text-xl font-extrabold leading-snug tracking-tight text-white transition-colors group-hover:text-blue-100">
                      {product.title}
                    </h3>

                    {product.description && (
                      <p className="mt-2 line-clamp-2 text-[13.5px] leading-relaxed text-slate-200/90">
                        {product.description}
                      </p>
                    )}

                    <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-blue-200 transition-colors group-hover:text-white">
                      <span>View Collection</span>
                      <FiArrowUpRight className="text-sm transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </div>
                </article>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default OurProducts;