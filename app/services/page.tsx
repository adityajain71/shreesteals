import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { services } from "@/lib/data";

export const metadata: Metadata = {
  title: "Our Services",
  description: "Shree Steel Processors offers 7 specialized steel fabrication services — PEB, Parking Structures, Material Handling, Auto Components, Shipbuilding, Solar Mounting, and General Engineering.",
};

export default function ServicesPage() {
  return (
    <>
      {/* ── Hero ──────────────────────────────────────────────────── */}
      <header className="services-hero">
        <div className="structural-grid absolute inset-0" style={{ opacity: 0.15 }} />
        <div className="services-hero-inner">
          <span className="section-label" style={{ color: "#a6c8ff" }}>What We Do</span>
          <h1 className="t-display" style={{ color: "#fff", marginBottom: "24px" }}>
            OUR <span style={{ color: "#d5e3ff" }}>SERVICES</span>
          </h1>
          <p className="t-body-lg" style={{ color: "#e5e2e1", maxWidth: "720px" }}>
            From pre-engineered buildings to marine-grade fabrication, Shree Steel Processors delivers end-to-end structural steel solutions across 7 specialized service verticals.
          </p>
        </div>
      </header>

      {/* ── Services Grid ─────────────────────────────────────────── */}
      <section className="services-grid-section">
        <div className="services-cards-grid">
          {services.map((service) => (
            <Link key={service.slug} href={`/services/${service.slug}`} className="service-overview-card">
              <div className="service-overview-img">
                <Image src={service.heroImage} alt={service.title} fill className="object-cover" unoptimized />
                <div className="service-overview-icon-badge">
                  <span className="material-symbols-outlined">{service.icon}</span>
                </div>
              </div>
              <div className="service-overview-body">
                <h2 className="service-overview-title">{service.title}</h2>
                <p className="service-overview-excerpt">{service.excerpt}</p>
                <span className="service-overview-link">
                  Learn More <span className="material-symbols-outlined" style={{ fontSize: "18px" }}>arrow_right_alt</span>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────────── */}
      <section className="dark-cta">
        <h2 className="t-headline-lg" style={{ color: "#fcf9f8", textTransform: "uppercase" }}>Need a Custom Solution?</h2>
        <p className="t-body-lg" style={{ color: "#e5e2e1", maxWidth: "640px", margin: "24px auto 0" }}>
          Our engineering team can design and fabricate steel solutions tailored to your exact specifications. Get in touch for a technical consultation.
        </p>
        <div className="dark-cta-buttons">
          <Link href="/contact" className="btn-primary" style={{ textDecoration: "none", background: "#385f94" }}>
            Contact Us
          </Link>
          <Link href="/portfolio" className="btn-secondary-outline" style={{ textDecoration: "none" }}>
            View Our Work
          </Link>
        </div>
      </section>
    </>
  );
}
