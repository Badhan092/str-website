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
    <header
      className={`fixed left-0 top-0 z-[1000] w-full transition-[padding] duration-300 ease-out ${
        isScrolled ? "px-3 pt-2 xl:px-6 xl:pt-3" : "p-0"
      }`}
    >
      {/* Main Header Bar */}
      <div
        className={`mx-auto flex w-full items-center transition-all duration-300 ease-out ${
          isScrolled
            ? "h-[68px] max-w-[1380px] rounded-[14px] border border-white/25 bg-[linear-gradient(90deg,rgba(0,35,201,0.94)_0%,rgba(22,88,255,0.92)_70%)] shadow-[0_14px_34px_-8px_rgba(0,25,150,0.42),inset_0_1px_0_rgba(255,255,255,0.25)] backdrop-blur-md xl:rounded-[18px]"
            : "h-[80px] max-w-full border-b border-white/15 bg-[linear-gradient(90deg,#0023c9_0%,#1658ff_70%)] shadow-[inset_0_1px_0_rgba(255,255,255,0.18)]"
        }`}
      >
        <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between gap-5 px-[18px] xl:px-7">
          {/* Brand Logo */}
          <Link
            href="/"
            aria-label="STR Home"
            className="inline-flex shrink-0 items-center transition-all duration-200 hover:-translate-y-0.5 hover:opacity-95"
          >
            <img
              src="/img/logo-white.png"
              alt="STR Logo"
              className="h-auto w-[94px] object-contain"
            />
          </Link>

          {/* Segmented Glass Pill Navigation (Desktop xl+) */}
          <nav className="hidden xl:block" aria-label="Primary Navigation">
            <ul className="m-0 flex list-none items-center gap-1 rounded-full border border-white/15 bg-white/10 p-[5px] backdrop-blur-sm">
              {navItems.map((item) => {
                const isActive = currentPath === item.path;
                return (
                  <li key={item.name}>
                    <Link
                      href={item.path}
                      className={`inline-block whitespace-nowrap rounded-full px-3.5 py-[7px] text-[15px] tracking-[0.01em] no-underline transition-all duration-200 ${
                        isActive
                          ? "bg-white font-semibold text-[#0023c9] shadow-[0_3px_10px_rgba(0,18,110,0.22)]"
                          : "font-medium text-white/90 hover:bg-white/15 hover:text-white"
                      }`}
                    >
                      {item.name}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Right CTA & Mobile Toggle */}
          <div className="flex shrink-0 items-center gap-3">
            <Link
              href="/contact-us"
              className={`group inline-flex items-center gap-2.5 rounded-full py-[5px] pl-3.5 pr-1.5 text-[13px] font-semibold no-underline transition-all duration-200 xl:py-1.5 xl:pl-[18px] xl:pr-2 xl:text-[13.5px] ${
                currentPath === "/contact-us"
                  ? "border border-white/55 bg-white/15 text-white"
                  : "bg-white text-[#0023c9] shadow-[0_4px_16px_rgba(0,18,110,0.24)] hover:-translate-y-0.5 hover:shadow-[0_8px_22px_rgba(0,18,110,0.32)]"
              }`}
            >
              <span>Find Us</span>
              <span
                aria-hidden="true"
                className={`flex h-6 w-6 items-center justify-center rounded-full transition-transform duration-200 group-hover:rotate-45 xl:h-7 xl:w-7 ${
                  currentPath === "/contact-us"
                    ? "bg-white text-[#0023c9]"
                    : "bg-gradient-to-br from-[#0023c9] to-[#1658ff] text-white"
                }`}
              >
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

            {/* Mobile Hamburger Button */}
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle Menu"
              aria-expanded={isMobileMenuOpen}
              className="flex h-10 w-10 cursor-pointer flex-col items-center justify-center gap-[5px] rounded-xl border border-white/20 bg-white/10 p-0 transition-colors duration-200 hover:bg-white/20 xl:hidden"
            >
              <span
                className={`h-[2px] w-[19px] rounded-sm bg-white transition-all duration-300 ${
                  isMobileMenuOpen ? "translate-y-[7px] rotate-45" : ""
                }`}
              />
              <span
                className={`h-[2px] w-[19px] rounded-sm bg-white transition-all duration-200 ${
                  isMobileMenuOpen ? "opacity-0" : ""
                }`}
              />
              <span
                className={`h-[2px] w-[19px] rounded-sm bg-white transition-all duration-300 ${
                  isMobileMenuOpen ? "-translate-y-[7px] -rotate-45" : ""
                }`}
              />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Backdrop */}
      <div
        onClick={() => setIsMobileMenuOpen(false)}
        className={`fixed inset-0 z-[1001] h-dvh bg-[#00125f]/55 backdrop-blur-sm transition-all duration-300 ${
          isMobileMenuOpen ? "visible opacity-100" : "invisible opacity-0"
        }`}
      />

      {/* Slide-in Mobile Drawer */}
      <aside
        className={`fixed right-3 top-3 z-[1002] flex h-[calc(100dvh-24px)] w-[min(320px,calc(100vw-24px))] flex-col rounded-[20px] border border-white/20 bg-gradient-to-b from-[#0023c9] to-[#1658ff] shadow-[-12px_12px_40px_rgba(0,20,120,0.4)] transition-transform duration-300 ease-out ${
          isMobileMenuOpen ? "translate-x-0" : "translate-x-[calc(100%+24px)]"
        }`}
      >
        <div className="flex items-center justify-between border-b border-white/15 px-[22px] py-5">
          <img
            src="/img/logo-white.png"
            alt="STR Logo"
            className="h-auto w-[86px]"
          />
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(false)}
            aria-label="Close Menu"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-[10px] border border-white/20 bg-white/10 text-2xl leading-none text-white transition-colors hover:bg-white/20"
          >
            &times;
          </button>
        </div>

        <ul className="m-0 flex flex-1 list-none flex-col gap-1.5 overflow-y-auto px-3.5 py-[18px]">
          {navItems.map((item) => {
            const isActive = currentPath === item.path;
            return (
              <li key={item.name}>
                <Link
                  href={item.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`flex items-center justify-between rounded-xl px-4 py-3 text-[15px] no-underline transition-all duration-200 ${
                    isActive
                      ? "bg-white font-semibold text-[#0023c9] shadow-[0_4px_12px_rgba(0,18,110,0.2)]"
                      : "font-medium text-white/90 hover:bg-white/15 hover:text-white"
                  }`}
                >
                  <span>{item.name}</span>
                  {isActive && (
                    <span className="h-[7px] w-[7px] rounded-full bg-[#1658ff]" />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="border-t border-white/15 px-5 py-[18px]">
          <Link
            href="/contact-us"
            onClick={() => setIsMobileMenuOpen(false)}
            className="block w-full rounded-full bg-white px-4 py-[13px] text-center text-sm font-bold text-[#0023c9] no-underline shadow-[0_4px_14px_rgba(0,18,110,0.22)] transition-colors hover:bg-blue-50"
          >
            Find Us &amp; Global Offices
          </Link>
        </div>
      </aside>
    </header>
  );
};

export default Header;