"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useRef, useEffect } from "react";
import { services } from "@/lib/data";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services", hasDropdown: true },
  { label: "Industries", href: "/industries" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Gallery", href: "/gallery" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const isActive = (href: string) => {
    if (href === "#") return false;
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setServicesOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Close mobile nav on route change
  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link href="/" className="navbar-logo">
          SHREE STEEL
        </Link>

        <nav className="navbar-links">
          {navLinks.map((link) =>
            link.hasDropdown ? (
              <div key={link.label} ref={dropdownRef} className="nav-dropdown-wrapper">
                <button
                  className={`navbar-link nav-dropdown-trigger${isActive(link.href) ? " active" : ""}`}
                  onClick={() => setServicesOpen(!servicesOpen)}
                  aria-expanded={servicesOpen}
                >
                  {link.label}
                  <span className="material-symbols-outlined" style={{ fontSize: "18px", marginLeft: "2px", transition: "transform 0.2s", transform: servicesOpen ? "rotate(180deg)" : "rotate(0)" }}>
                    expand_more
                  </span>
                </button>
                {servicesOpen && (
                  <div className="nav-dropdown">
                    <Link href="/services" className="nav-dropdown-item nav-dropdown-overview" onClick={() => setServicesOpen(false)}>
                      <span className="material-symbols-outlined">apps</span>
                      All Services
                    </Link>
                    <div className="nav-dropdown-divider" />
                    {services.map((s) => (
                      <Link key={s.slug} href={`/services/${s.slug}`} className="nav-dropdown-item" onClick={() => setServicesOpen(false)}>
                        <span className="material-symbols-outlined">{s.icon}</span>
                        {s.shortTitle}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <Link
                key={link.label}
                href={link.href}
                className={`navbar-link${isActive(link.href) ? " active" : ""}`}
              >
                {link.label}
              </Link>
            )
          )}
        </nav>

        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <Link href="/contact" className="navbar-cta">
            Get a Quote
          </Link>
          <button
            className="hamburger"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            <span className="material-symbols-outlined" style={{ fontSize: "28px", color: "#1c1b1b" }}>
              {mobileOpen ? "close" : "menu"}
            </span>
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav className="mobile-nav">
          {navLinks.map((link) => (
            <div key={link.label}>
              <Link
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`navbar-link${isActive(link.href) ? " active" : ""}`}
              >
                {link.label}
              </Link>
              {link.hasDropdown && (
                <div className="mobile-services-sub">
                  {services.map((s) => (
                    <Link
                      key={s.slug}
                      href={`/services/${s.slug}`}
                      className="mobile-sub-link"
                      onClick={() => setMobileOpen(false)}
                    >
                      <span className="material-symbols-outlined" style={{ fontSize: "16px" }}>{s.icon}</span>
                      {s.shortTitle}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>
      )}
    </header>
  );
}
