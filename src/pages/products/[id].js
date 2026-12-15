import React, { useEffect } from "react";
import Link from "next/link";
import {
  FiChevronRight,
  FiArrowLeft,
  FiArrowUpRight,
  FiCheck,
  FiLayers,
  FiSliders,
  FiShield,
  FiPackage,
  FiClock,
} from "react-icons/fi";
import AOS from "aos";
import "aos/dist/aos.css";
import products from "@/data/products";

const slugify = (str) => str.toLowerCase().replace(/\s+/g, "-");

// Pre-render paths
export async function getStaticPaths() {
  const paths = products.map((product) => ({
    params: { id: product.id.toString() },
  }));

  return {
    paths,
    fallback: false,
  };
}

// Fetch props for each path
export async function getStaticProps({ params }) {
  const product = products.find((p) => p.id.toString() === params.id) || null;

  return {
    props: {
      product,
    },
  };
}

const ProductSubCategoryPage = ({ product }) => {
  useEffect(() => {
    AOS.init({ duration: 900, once: true });
  }, []);

  if (!product) {
    return (
      <section className="flex min-h-[70vh] items-center justify-center bg-[linear-gradient(180deg,#eaf1ff_0%,#ffffff_100%)] px-5 pt-28">
        <div className="max-w-md rounded-[28px] border border-[#1658ff]/15 bg-white p-8 text-center shadow-[0_20px_50px_-16px_rgba(3,14,64,0.12)]">
          <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#f1f5ff] text-xl text-[#0023c9]">
            <FiPackage />
          </span>
          <h1 className="mt-4 text-2xl font-extrabold text-slate-900">
            Product Not Found
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            The requested product vertical could not be located.
          </p>
          <Link
            href="/products"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-[linear-gradient(95deg,rgb(0_35_201/94%)_0%,#1658ff_85%)] px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-white no-underline shadow-[0_10px_22px_-6px_rgba(0,35,201,0.38)]"
          >
            <FiArrowLeft />
            <span>Back to All Products</span>
          </Link>
        </div>
      </section>
    );
  }

  const hasCategories =
    Array.isArray(product.categories) && product.categories.length > 0;
  const totalCategories = hasCategories ? product.categories.length : 0;

  return (
    <main className="bg-white">
      {/* MONUMENTAL DAYLIGHT PRODUCT VERTICAL HEADER */}
      <section className="relative overflow-hidden bg-[linear-gradient(180deg,#eaf1ff_0%,#f7faff_58%,#ffffff_100%)] pb-14 pt-28 md:pb-20 md:pt-36">
        {/* Soft Ambient Pastel Cobalt & Sky Washes */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-8 h-[420px] w-[660px] -translate-x-1/2 rounded-full bg-[rgb(0_35_201/7%)] blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-24 h-80 w-80 rounded-full bg-[#38bdf8]/12 blur-3xl"
        />

        {/* Delicate Architectural Hairline Grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-55"
          style={{
            backgroundImage:
              "linear-gradient(rgba(0, 35, 201, 0.038) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 35, 201, 0.038) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
            maskImage:
              "radial-gradient(circle at 50% 30%, black 20%, transparent 80%)",
            WebkitMaskImage:
              "radial-gradient(circle at 50% 30%, black 20%, transparent 80%)",
          }}
        />

        <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-7">
          {/* Centered Editorial Monument */}
          <div className="mx-auto max-w-3xl text-center" data-aos="fade-up">
            {/* Breadcrumb Pill */}
            <nav
              aria-label="Breadcrumb"
              className="mb-7 inline-flex flex-wrap items-center justify-center gap-1.5 rounded-full border border-[#1658ff]/15 bg-white/85 px-4 py-1.5 text-xs font-semibold text-slate-500 shadow-[0_4px_14px_-4px_rgba(0,35,201,0.08)] backdrop-blur-md"
            >
              <Link
                href="/"
                className="text-slate-500 no-underline transition-colors hover:text-[#0023c9]"
              >
                Home
              </Link>
              <FiChevronRight className="text-slate-400" />
              <Link
                href="/products"
                className="text-slate-500 no-underline transition-colors hover:text-[#0023c9]"
              >
                Products
              </Link>
              <FiChevronRight className="text-slate-400" />
              <span className="font-bold text-[#0023c9]">{product.title}</span>
            </nav>

            {/* Main Product Vertical Title */}
            <h1 className="text-[clamp(2.35rem,4.5vw,3.85rem)] font-extrabold leading-[1.08] tracking-[-0.03em] text-slate-900">
              <span className="bg-[linear-gradient(95deg,rgb(0_35_201/94%)_0%,#1658ff_85%)] bg-clip-text text-transparent">
                {product.title}
              </span>
            </h1>

            {/* Subtitle */}
            <p className="mx-auto mt-4 max-w-2xl text-[15.5px] leading-[1.75] text-slate-600 sm:text-base">
              {product.description ||
                `Browse our ${product.title} sourcing divisions—manufactured across audited, compliance-certified facilities with custom OEM/ODM support and flexible low MOQs.`}
            </p>

            {/* Metadata Chips */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3 text-xs font-bold text-slate-600">
              {hasCategories && (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#1658ff]/15 bg-white/85 px-3.5 py-1.5 backdrop-blur-sm">
                  <FiLayers className="text-sm text-[#0023c9]" />
                  <span>
                    {String(totalCategories).padStart(2, "0")} Sub-Collections
                  </span>
                </span>
              )}
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#1658ff]/15 bg-white/85 px-3.5 py-1.5 backdrop-blur-sm">
                <FiSliders className="text-sm text-[#1658ff]" />
                <span>Custom OEM / ODM &amp; Low MOQ</span>
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#1658ff]/15 bg-white/85 px-3.5 py-1.5 backdrop-blur-sm">
                <FiShield className="text-sm text-[#0023c9]" />
                <span>AQL Quality Inspected</span>
              </span>
            </div>
          </div>

          {/* Single-Line Sibling Product Vertical Quick-Switcher Dock */}
          {products.length > 1 && (
            <div
              data-aos="fade-up"
              data-aos-delay="120"
              className="mx-auto mt-10 flex w-fit max-w-full flex-nowrap items-center gap-1.5 overflow-x-auto whitespace-nowrap rounded-full border border-[#1658ff]/15 bg-white/90 p-2 shadow-[0_18px_42px_-16px_rgba(0,35,201,0.1)] backdrop-blur-xl [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              <Link
                href="/products"
                className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1.5 text-xs font-bold text-slate-600 no-underline transition-colors hover:border-[#1658ff]/30 hover:text-[#0023c9]"
              >
                <FiArrowLeft className="text-xs" />
                <span>All Verticals</span>
              </Link>

              <span
                aria-hidden="true"
                className="mx-0.5 h-4 w-px shrink-0 bg-slate-200"
              />

              {products.map((item) => {
                const isCurrent =
                  item.id.toString() === product.id.toString();
                return (
                  <Link
                    key={item.id}
                    href={`/products/${item.id}`}
                    className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-bold no-underline transition-all duration-200 ${
                      isCurrent
                        ? "bg-[linear-gradient(95deg,rgb(0_35_201/94%)_0%,#1658ff_85%)] text-white shadow-[0_8px_18px_-4px_rgba(0,35,201,0.38)]"
                        : "border border-transparent bg-transparent text-slate-600 hover:border-[#1658ff]/20 hover:bg-[#f5f9ff] hover:text-[#0023c9]"
                    }`}
                  >
                    {item.title}
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* SUB-COLLECTIONS GRID OR COMING SOON STATE */}
      <section className="relative overflow-hidden bg-[linear-gradient(180deg,#ffffff_0%,#f6f9ff_100%)] pb-20 pt-4 md:pb-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-7">
          {hasCategories ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {product.categories.map((cat, index) => {
                const hasSubCategories =
                  Array.isArray(cat.subCategories) &&
                  cat.subCategories.length > 0;
                const subcategorySlug = slugify(cat.name);
                const itemNum = String(index + 1).padStart(2, "0");
                const hasBulletSpecs = cat.description?.includes("*");
                const specItems = cat.description
                  ? cat.description
                      .split(/\s*\*\s*/)
                      .map((part) => part.trim())
                      .filter(Boolean)
                  : [];

                const cardInner = (
                  <article
                    data-aos="fade-up"
                    data-aos-delay={(index % 4) * 85}
                    className="group flex h-full flex-col justify-between overflow-hidden rounded-[26px] border border-[#1658ff]/15 bg-white shadow-[0_18px_42px_-16px_rgba(3,14,64,0.1)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[rgb(0_35_201/38%)] hover:shadow-[0_28px_56px_-14px_rgba(0,35,201,0.2)]"
                  >
                    <div>
                      {/* Category Image Frame */}
                      <div className="relative h-[290px] w-full overflow-hidden bg-[#f4f8ff] sm:h-[310px]">
                        <img
                          src={cat.image}
                          alt={cat.name}
                          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                        />

                        {/* Subtle Bottom Scrim */}
                        <div
                          className="pointer-events-none absolute inset-0"
                          style={{
                            background:
                              "linear-gradient(180deg, rgba(3, 14, 64, 0.14) 0%, transparent 45%, rgba(3, 14, 64, 0.52) 100%)",
                          }}
                        />

                        {/* Top Floating Index & Subcategory Count Badge */}
                        <div className="absolute left-4 right-4 top-4 flex items-center justify-between gap-2">
                          <span className="rounded-full border border-white/30 bg-[#030e3d]/60 px-3 py-1 text-[11px] font-black tracking-wider text-white backdrop-blur-md">
                            {itemNum}
                          </span>

                          {hasSubCategories && (
                            <span className="rounded-full border border-white/25 bg-white/90 px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-[#0023c9] shadow-xs backdrop-blur-sm">
                              {cat.subCategories.length}{" "}
                              {cat.subCategories.length === 1
                                ? "Style"
                                : "Styles"}
                            </span>
                          )}
                        </div>

                        {/* Bottom Parent Vertical Tag */}
                        <span className="absolute bottom-3.5 left-4 rounded-full border border-white/25 bg-[#030e3d]/60 px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-blue-100 backdrop-blur-md">
                          {product.title}
                        </span>
                      </div>

                      {/* Category Details & Specs */}
                      <div className="p-6">
                        <h2 className="text-lg font-extrabold leading-snug tracking-tight text-slate-900 transition-colors group-hover:text-[#0023c9]">
                          {cat.name}
                        </h2>

                        {specItems.length > 0 && (
                          <div className="mt-3.5 border-t border-slate-100 pt-3.5">
                            {hasBulletSpecs ? (
                              <ul className="space-y-2">
                                {specItems.map((part, idx) => (
                                  <li
                                    key={idx}
                                    className="flex items-start gap-2.5 text-[13.5px] leading-relaxed text-slate-600"
                                  >
                                    <span className="mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#eef4ff] text-[10px] text-[#0023c9]">
                                      <FiCheck />
                                    </span>
                                    <span>{part}</span>
                                  </li>
                                ))}
                              </ul>
                            ) : (
                              <p className="text-[13.5px] leading-relaxed text-slate-600">
                                {specItems[0]}
                              </p>
                            )}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Card Footer Action */}
                    <div className="px-6 pb-6 pt-1">
                      {hasSubCategories ? (
                        <div className="flex w-full items-center justify-between rounded-2xl border border-[#1658ff]/15 bg-[#f7faff] px-4 py-2.5 text-xs font-extrabold uppercase tracking-wider text-[#0023c9] transition-all duration-200 group-hover:border-transparent group-hover:bg-[linear-gradient(95deg,rgb(0_35_201/94%)_0%,#1658ff_85%)] group-hover:text-white">
                          <span>Explore Styles</span>
                          <FiArrowUpRight className="text-sm transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </div>
                      ) : (
                        <Link
                          href="/contact-us"
                          className="flex w-full items-center justify-between rounded-2xl border border-[#1658ff]/15 bg-[#f7faff] px-4 py-2.5 text-xs font-extrabold uppercase tracking-wider text-[#0023c9] no-underline transition-all duration-200 group-hover:border-transparent group-hover:bg-[linear-gradient(95deg,rgb(0_35_201/94%)_0%,#1658ff_85%)] group-hover:text-white"
                        >
                          <span>Inquire Category</span>
                          <FiArrowUpRight className="text-sm transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </Link>
                      )}
                    </div>
                  </article>
                );

                return hasSubCategories ? (
                  <Link
                    href={`/products/${product.id}/${encodeURIComponent(subcategorySlug)}`}
                    key={index}
                    className="block h-full no-underline"
                  >
                    {cardInner}
                  </Link>
                ) : (
                  <div key={index} className="h-full">
                    {cardInner}
                  </div>
                );
              })}
            </div>
          ) : (
            /* Refined Editorial "Coming Soon" State */
            <div
              data-aos="fade-up"
              className="mx-auto max-w-2xl rounded-[30px] border border-[#1658ff]/15 bg-white p-10 text-center shadow-[0_22px_54px_-18px_rgba(3,14,64,0.1)] sm:p-14"
            >
              <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,rgb(0_35_201/94%)_0%,#1658ff_100%)] text-2xl text-white shadow-[0_12px_24px_-6px_rgba(0,35,201,0.38)]">
                <FiClock />
              </span>

              <span className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#1658ff]/20 bg-[#f6f9ff] px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-widest text-[#0023c9]">
                Catalog Update In Progress
              </span>

              <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                {product.title} Showcase Coming Soon
              </h2>

              <p className="mx-auto mt-3 max-w-lg text-[15px] leading-relaxed text-slate-600">
                We are currently curating digital lookbooks for{" "}
                <strong className="font-semibold text-slate-800">
                  {product.title}
                </strong>
                . Our sourcing and merchandising team is actively fulfilling
                custom orders in this vertical—reach out directly for our
                latest line sheets and swatches.
              </p>

              <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                <Link
                  href="/contact-us"
                  className="group inline-flex items-center gap-2.5 rounded-full bg-[linear-gradient(95deg,rgb(0_35_201/94%)_0%,#1658ff_85%)] py-2.5 pl-5 pr-2.5 text-xs font-bold uppercase tracking-wider text-white no-underline shadow-[0_12px_26px_-6px_rgba(0,35,201,0.36)] transition-all duration-300 hover:-translate-y-0.5"
                >
                  <span>Request Line Sheet</span>
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-sm text-[#0023c9] transition-transform duration-300 group-hover:rotate-45">
                    <FiArrowUpRight />
                  </span>
                </Link>

                <Link
                  href="/products"
                  className="inline-flex items-center gap-2 rounded-full border border-[#1658ff]/20 bg-[#f6f9ff] px-5 py-3 text-xs font-bold uppercase tracking-wider text-[#0023c9] no-underline transition-colors hover:bg-[#eef4ff]"
                >
                  <FiArrowLeft className="text-sm" />
                  <span>All Categories</span>
                </Link>
              </div>
            </div>
          )}

          {/* Bottom Custom Sourcing CTA Strip */}
          {hasCategories && (
            <div
              data-aos="fade-up"
              className="mt-16 flex flex-col items-start justify-between gap-6 rounded-[28px] border border-[#1658ff]/15 bg-white p-7 shadow-[0_20px_50px_-18px_rgba(3,14,64,0.1)] sm:p-9 lg:flex-row lg:items-center"
            >
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.1em] text-[#0023c9]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#1658ff]" />
                  <span>Custom Tech Packs &amp; Private Label</span>
                </span>

                <h3 className="mt-2 text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">
                  Looking for Custom Specifications in {product.title}?
                </h3>

                <p className="mt-2 text-[14.5px] leading-relaxed text-slate-600">
                  Our merchandising and R&amp;D team develops custom samples
                  within two working weeks with flexible low-MOQ production
                  options.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href="/contact-us"
                  className="group inline-flex shrink-0 items-center gap-2.5 rounded-full bg-[linear-gradient(95deg,rgb(0_35_201/94%)_0%,#1658ff_85%)] py-2.5 pl-5 pr-2.5 text-xs font-bold uppercase tracking-wider text-white no-underline shadow-[0_12px_26px_-6px_rgba(0,35,201,0.36)] transition-all duration-300 hover:-translate-y-0.5"
                >
                  <span>Request Custom Quote</span>
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-sm text-[#0023c9] transition-transform duration-300 group-hover:rotate-45">
                    <FiArrowUpRight />
                  </span>
                </Link>

                <Link
                  href="/products"
                  className="inline-flex shrink-0 items-center gap-2 rounded-full border border-[#1658ff]/20 bg-[#f6f9ff] px-5 py-3 text-xs font-bold uppercase tracking-wider text-[#0023c9] no-underline transition-colors hover:bg-[#eef4ff]"
                >
                  <FiArrowLeft className="text-sm" />
                  <span>All Verticals</span>
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>
    </main>
  );
};

export default ProductSubCategoryPage;