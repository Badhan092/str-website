"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/router";

const Header = () => {
  const router = useRouter();
  const currentPath = router.pathname;
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const navItems = [
    { name: "Home", path: "/" },
    { name: "Explore Us", path: "/we" },
    { name: "Story & History", path: "/story-history" },
    { name: "Responsibilities", path: "/responsibilities" },
    { name: "Products", path: "/products" },
    { name: "CSR", path: "/csr" },
    { name: "News & Events", path: "/news" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [currentPath]);

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  return (
    <header className={`header-wrapper ${isScrolled ? "scrolled" : ""}`}>
      <div className="header-bar">
        <div className="header-content">
          {/* Brand Logo */}
          <Link href="/" className="logo" aria-label="STR Home">
            <img src="/img/logo-white.png" alt="STR Logo" className="logo-image" />
          </Link>

          {/* Segmented Glass Pill Navigation */}
          <nav className="desktop-nav" aria-label="Primary Navigation">
            <ul className="menu-list">
              {navItems.map((item) => {
                const isActive = currentPath === item.path;
                return (
                  <li key={item.name} className="menu-item">
                    <Link
                      href={item.path}
                      className={`nav-link ${isActive ? "active" : ""}`}
                    >
                      {item.name}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Right CTA & Mobile Toggle */}
          <div className="header-actions">
            <Link
              href="/contact-us"
              className={`cta-button ${currentPath === "/contact-us" ? "active" : ""}`}
            >
              <span>Find Us</span>
              <span className="cta-icon" aria-hidden="true">
                <svg
                  width="13"
                  height="13"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M7 17L17 7" />
                  <path d="M7 7h10v10" />
                </svg>
              </span>
            </Link>

            <button
              type="button"
              className={`mobile-menu-btn ${isMobileMenuOpen ? "open" : ""}`}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle Menu"
              aria-expanded={isMobileMenuOpen}
            >
              <span className="bar" />
              <span className="bar" />
              <span className="bar" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Backdrop */}
      <div
        className={`mobile-backdrop ${isMobileMenuOpen ? "open" : ""}`}
        onClick={() => setIsMobileMenuOpen(false)}
      />

      {/* Slide-in Mobile Drawer */}
      <aside className={`mobile-drawer ${isMobileMenuOpen ? "open" : ""}`}>
        <div className="drawer-header">
          <img src="/img/logo-white.png" alt="STR Logo" className="drawer-logo" />
          <button
            type="button"
            className="drawer-close"
            onClick={() => setIsMobileMenuOpen(false)}
            aria-label="Close Menu"
          >
            &times;
          </button>
        </div>

        <ul className="mobile-menu-list">
          {navItems.map((item) => {
            const isActive = currentPath === item.path;
            return (
              <li key={item.name}>
                <Link
                  href={item.path}
                  className={`mobile-nav-link ${isActive ? "active" : ""}`}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <span>{item.name}</span>
                  {isActive && <span className="active-dot" />}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="drawer-footer">
          <Link
            href="/contact-us"
            className="mobile-cta-btn"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Find Us &amp; Global Offices
          </Link>
        </div>
      </aside>
    </header>
  );
};

export default Header;