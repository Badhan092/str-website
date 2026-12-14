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
    <section className="our-products-section">
      <div className="container">
        {/* Editorial Header */}
        <div className="products-header" data-aos="fade-up">
          <div className="header-left">
            <div className="section-eyebrow">
              <span className="eyebrow-dot" />
              <span>Product Portfolio</span>
            </div>
            <h2 className="section-title">
              Our <span className="title-accent">Products</span>
            </h2>
          </div>

          <div className="header-right">
            <p className="header-desc">
              Explore our diverse apparel, workwear, home textile, and eco-artisanal
              sourcing categories crafted to international compliance standards.
            </p>
            <Link href="/products" className="view-all-btn">
              <span>Explore All Categories</span>
              <span className="btn-icon">
                <FiArrowUpRight />
              </span>
            </Link>
          </div>
        </div>

        {/* 4-Column Full-Bleed Lookbook Grid */}
        <div className="product-section">
          <div className="product-cards">
            {products.map((product, index) => {
              const itemNum = String(index + 1).padStart(2, "0");
              return (
                <Link
                  href={`/products/${product.id}`}
                  key={product.id}
                  className="product-card-link"
                  data-aos="fade-up"
                  data-aos-delay={(index % 4) * 90}
                >
                  <article className="product-card">
                    {/* Full-Bleed Image */}
                    <img
                      className="product-img"
                      src={product.image}
                      alt={product.title}
                    />

                    {/* Subtle Gradient Overlay */}
                    <div className="card-scrim" />

                    {/* Top Floating Index & Action Arrow */}
                    <div className="card-top-bar">
                      <span className="card-index">{itemNum}</span>
                      <span className="card-arrow" aria-hidden="true">
                        <FiArrowUpRight />
                      </span>
                    </div>

                    {/* Bottom Content Overlay */}
                    <div className="product-content">
                      <h3 className="product-title">{product.title}</h3>
                      {product.description && (
                        <p className="product-text">{product.description}</p>
                      )}
                      <span className="explore-link-text">View Collection</span>
                    </div>
                  </article>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurProducts;