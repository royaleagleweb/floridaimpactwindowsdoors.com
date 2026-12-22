"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

const navigation = [
  {
    name: "Services",
    href: "/services/impact-windows/",
    children: [
      { name: "Impact Windows", href: "/services/impact-windows/" },
      { name: "Impact Doors", href: "/services/impact-doors/" },
      { name: "Hurricane Shutters", href: "/services/hurricane-shutters/" },
      { name: "Energy Efficient Windows", href: "/services/energy-efficient-windows/" },
      { name: "Window Replacement", href: "/services/window-replacement/" },
      { name: "Door Replacement", href: "/services/door-replacement/" },
      { name: "Commercial Services", href: "/services/commercial-services/" },
    ],
  },
  {
    name: "Window Types",
    href: "/services/window-types/",
    children: [
      { name: "Single Hung Windows", href: "/services/window-types/single-hung/" },
      { name: "Double Hung Windows", href: "/services/window-types/double-hung/" },
      { name: "Casement Windows", href: "/services/window-types/casement/" },
      { name: "Awning Windows", href: "/services/window-types/awning/" },
      { name: "Sliding Windows", href: "/services/window-types/sliding/" },
      { name: "Picture Windows", href: "/services/window-types/picture/" },
      { name: "Bay Windows", href: "/services/window-types/bay/" },
      { name: "Bow Windows", href: "/services/window-types/bow/" },
      { name: "Hopper Windows", href: "/services/window-types/hopper/" },
    ],
  },
  {
    name: "Door Types",
    href: "/services/door-types/",
    children: [
      { name: "Sliding Glass Doors", href: "/services/door-types/sliding-glass/" },
      { name: "French Doors", href: "/services/door-types/french/" },
      { name: "Entry Doors", href: "/services/door-types/entry/" },
      { name: "Patio Doors", href: "/services/door-types/patio/" },
      { name: "Pivot Doors", href: "/services/door-types/pivot/" },
      { name: "Garage Doors", href: "/services/door-types/garage/" },
      { name: "Storm Doors", href: "/services/door-types/storm/" },
    ],
  },
  {
    name: "Brands",
    href: "/brands/",
    children: [
      { name: "PGT Windows & Doors", href: "/brands/pgt/" },
      { name: "CGI Windows & Doors", href: "/brands/cgi/" },
      { name: "ES Windows", href: "/brands/es-windows/" },
      { name: "Custom Window Systems", href: "/brands/custom-window-systems/" },
    ],
  },
  {
    name: "Areas",
    href: "/areas/",
    children: [
      { name: "Miami-Dade County", href: "/areas/miami/" },
      { name: "Broward County", href: "/areas/fort-lauderdale/" },
      { name: "Palm Beach County", href: "/areas/west-palm-beach/" },
      { name: "View All Cities", href: "/areas/" },
    ],
  },
  {
    name: "Reviews",
    href: "/reviews/",
  },
  {
    name: "Contact",
    href: "/contact/",
  },
];

export default function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const overlay = isHome && !scrolled && !mobileMenuOpen;

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setActiveDropdown(null);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    function handleResize() {
      if (window.innerWidth >= 1024) {
        setMobileMenuOpen(false);
        setMobileExpanded(null);
      }
    }
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    if (!isHome) {
      setScrolled(false);
      return;
    }
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isHome]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileMenuOpen(false);
        setMobileExpanded(null);
      }
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  const handleMouseEnter = (name: string) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setActiveDropdown(name);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setActiveDropdown(null);
    }, 150);
  };

  const navLink = overlay
    ? "text-white hover:text-[#F4D9C8]"
    : "text-[#10242E] hover:text-[#A9553A]";

  return (
    <>
      <header
        className={`${isHome ? "fixed" : "sticky"} top-0 z-50 w-full transition-colors ${
          overlay
            ? "bg-transparent"
            : "border-b border-[#E1D8C9] bg-white"
        }`}
      >
        <div className="mx-auto max-w-7xl px-4">
          <div className="flex h-[4.5rem] items-center justify-between gap-3 lg:h-20">
            <Link href="/" className="flex min-h-11 items-center">
              <span className={`flex items-center ${overlay ? "bg-white px-2 py-1" : ""}`}>
                <Image
                  src="/images/logo.webp"
                  alt="Florida Impact Windows & Doors"
                  width={72}
                  height={72}
                  className="h-12 w-12 object-contain lg:h-14 lg:w-14"
                  loading="eager"
                  fetchPriority="low"
                />
                <span className="ml-2 hidden sm:block">
                  <span className="block font-display text-base font-semibold leading-tight text-[#07384D]">
                    Florida Impact
                  </span>
                  <span className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-[#4D616B]">
                    Windows &amp; Doors
                  </span>
                </span>
              </span>
            </Link>

            <nav ref={navRef} className="hidden items-center gap-0.5 lg:flex">
              {navigation.map((item) => (
                <div
                  key={item.name}
                  className="relative"
                  onMouseEnter={() => handleMouseEnter(item.name)}
                  onMouseLeave={handleMouseLeave}
                >
                  <a
                    href={item.href}
                    className={`flex min-h-11 items-center gap-1 px-2.5 py-2 text-[13px] font-medium transition-colors ${navLink}`}
                    onClick={(e) => {
                      if (item.children) {
                        e.preventDefault();
                        setActiveDropdown(activeDropdown === item.name ? null : item.name);
                      }
                    }}
                  >
                    {item.name}
                    {item.children && (
                      <svg className={`h-3.5 w-3.5 transition-transform ${activeDropdown === item.name ? "rotate-180" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                    )}
                  </a>
                  {item.children && activeDropdown === item.name && (
                    <div className="absolute left-0 top-full z-50 pt-1">
                      <div className="min-w-[240px] overflow-hidden border border-[#E1D8C9] bg-white py-2">
                        <a
                          href={item.href}
                          className="block border-b border-[#E1D8C9] px-4 py-2.5 text-sm font-semibold text-[#A9553A] hover:bg-[#F6EFE4]"
                        >
                          View All {item.name} →
                        </a>
                        {item.children.map((child) => (
                          <a
                            key={child.name}
                            href={child.href}
                            className="block px-4 py-2.5 text-sm text-[#4D616B] hover:bg-[#F6EFE4] hover:text-[#A9553A]"
                          >
                            {child.name}
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </nav>

            <div className="flex items-center gap-2 sm:gap-3">
              <a
                href="tel:+17546004876"
                className={`hidden min-h-11 items-center text-sm font-semibold lg:inline-flex ${
                  overlay ? "text-white hover:text-[#F4D9C8]" : "text-[#07384D] hover:text-[#A9553A]"
                }`}
              >
                (754) 600-4876
              </a>
              <Link href="/get-estimate/" className="btn-terra hidden text-sm sm:inline-flex">
                Free Estimate
              </Link>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(!mobileMenuOpen);
                  if (mobileMenuOpen) setMobileExpanded(null);
                }}
                className={`inline-flex h-11 w-11 items-center justify-center lg:hidden ${
                  overlay ? "bg-white text-[#07384D]" : "text-[#07384D]"
                }`}
                aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
                aria-expanded={mobileMenuOpen}
                aria-controls="mobile-nav-drawer"
              >
                {mobileMenuOpen ? (
                  <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                ) : (
                  <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {mobileMenuOpen && (
        <div className="fixed inset-0 z-[60] lg:hidden">
          <button
            type="button"
            className="absolute inset-0 bg-[#07384D]/50"
            aria-label="Close menu"
            onClick={() => {
              setMobileMenuOpen(false);
              setMobileExpanded(null);
            }}
          />
          <div
            id="mobile-nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            className="absolute right-0 top-0 flex h-full w-[min(22rem,88vw)] flex-col bg-white shadow-[-12px_0_32px_rgba(7,56,77,0.16)]"
          >
            <div className="flex items-center justify-between border-b border-[#E1D8C9] px-4 py-3">
              <span className="font-display text-lg text-[#07384D]">Menu</span>
              <button
                type="button"
                className="inline-flex h-11 w-11 items-center justify-center text-[#07384D]"
                aria-label="Close menu"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setMobileExpanded(null);
                }}
              >
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
            </div>
            <div className="flex-1 overflow-y-auto px-3 py-3">
              {navigation.map((item) => (
                <div key={item.name} className="border-b border-[#E1D8C9]">
                  {item.children ? (
                    <>
                      <button
                        type="button"
                        onClick={() => setMobileExpanded(mobileExpanded === item.name ? null : item.name)}
                        className="flex min-h-12 w-full items-center justify-between px-3 py-3 text-left text-base font-medium text-[#10242E]"
                      >
                        {item.name}
                        <svg className={`h-4 w-4 transition-transform ${mobileExpanded === item.name ? "rotate-180" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                      </button>
                      {mobileExpanded === item.name && (
                        <div className="space-y-1 pb-3 pl-3">
                          <a
                            href={item.href}
                            className="flex min-h-11 items-center px-3 text-sm font-semibold text-[#A9553A]"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            View All {item.name} →
                          </a>
                          {item.children.map((child) => (
                            <a
                              key={child.name}
                              href={child.href}
                              className="flex min-h-11 items-center px-3 text-sm text-[#4D616B]"
                              onClick={() => setMobileMenuOpen(false)}
                            >
                              {child.name}
                            </a>
                          ))}
                        </div>
                      )}
                    </>
                  ) : (
                    <a
                      href={item.href}
                      className="flex min-h-12 items-center px-3 py-3 text-base font-medium text-[#10242E]"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {item.name}
                    </a>
                  )}
                </div>
              ))}
              <a
                href="tel:+17546004876"
                className="mt-4 flex min-h-12 items-center px-3 text-base font-semibold text-[#07384D]"
              >
                (754) 600-4876
              </a>
              <a
                href="/get-estimate/"
                className="btn-terra mt-3 w-full"
                onClick={() => setMobileMenuOpen(false)}
              >
                Free Estimate
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
