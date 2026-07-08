import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { projects } from "@/lib/data";

export const metadata: Metadata = {
  title: "Portfolio — Past Projects",
  description: "Explore Shree Steel Processors' portfolio of completed projects — PEB warehouses, solar farms, crane girders, refinery structures, and more.",
};

export default function PortfolioPage() {
  return (
    <>
      {/* ── Hero ──────────────────────────────────────────────────── */}
      <header className="portfolio-hero">
        <div className="structural-grid absolute inset-0" style={{ opacity: 0.15 }} />
        <div className="portfolio-hero-inner">
          <span className="section-label" style={{ color: "#a6c8ff" }}>Our Track Record</span>
          <h1 className="t-display" style={{ color: "#fff", marginBottom: "24px" }}>
            PROJECT <span style={{ color: "#d5e3ff" }}>PORTFOLIO</span>
          </h1>
          <p className="t-body-lg" style={{ color: "#e5e2e1", maxWidth: "720px" }}>
            A showcase of our completed projects across PEB, solar, material handling, auto components, and general engineering — spanning locations across India.
          </p>
        </div>
      </header>

      {/* ── Project Grid ─────────────────────────────────────────── */}
      <section className="portfolio-grid-section">
        <div className="portfolio-full-grid">
          {projects.map((project) => (
            <div key={project.id} className="portfolio-card">
              <div className="portfolio-card-img">
                <Image src={project.image} alt={project.title} fill className="object-cover" unoptimized />
                <div className="portfolio-card-overlay">
                  <span className="portfolio-card-service">{project.service}</span>
                </div>
              </div>
              <div className="portfolio-card-body">
                <h3 className="portfolio-card-title">{project.title}</h3>
                <div className="portfolio-card-meta">
                  <div className="portfolio-meta-item">
                    <span className="material-symbols-outlined" style={{ fontSize: "16px" }}>location_on</span>
                    {project.location}
                  </div>
                  <div className="portfolio-meta-item">
                    <span className="material-symbols-outlined" style={{ fontSize: "16px" }}>scale</span>
                    {project.tonnage}
                  </div>
                  <div className="portfolio-meta-item">
                    <span className="material-symbols-outlined" style={{ fontSize: "16px" }}>business</span>
                    {project.client}
                  </div>
                </div>
                <p className="portfolio-card-desc">{project.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────────── */}
      <section className="dark-cta">
        <h2 className="t-headline-lg" style={{ color: "#fcf9f8", textTransform: "uppercase" }}>Have a Similar Project?</h2>
        <p className="t-body-lg" style={{ color: "#e5e2e1", maxWidth: "640px", margin: "24px auto 0" }}>
          Let our engineering team assess your requirements and deliver a competitive quote within 48 hours.
        </p>
        <div className="dark-cta-buttons">
          <Link href="/contact" className="btn-primary" style={{ textDecoration: "none", background: "#385f94" }}>
            Request a Quote
          </Link>
          <Link href="/services" className="btn-secondary-outline" style={{ textDecoration: "none" }}>
            Explore Services
          </Link>
        </div>
      </section>
    </>
  );
}
