import type { Metadata } from "next";
import { aboutData } from "@/lib/data";

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn about Shree Steel Processors — our vision, mission, state-of-the-art facilities, technologies, and 19+ years of precision steel fabrication excellence.",
};

export default function AboutPage() {
  return (
    <>
      {/* ── Hero ─────────────────────────────────────────────────── */}
      <header className="about-hero">
        <div className="structural-grid absolute inset-0" style={{ opacity: 0.15 }} />
        <div className="about-hero-inner">
          <span className="section-label" style={{ color: "#a6c8ff" }}>Who We Are</span>
          <h1 className="t-display" style={{ color: "#fff", marginBottom: "24px" }}>
            ABOUT <span style={{ color: "#d5e3ff" }}>SHREE STEEL</span>
          </h1>
          <p className="t-body-lg" style={{ color: "#e5e2e1", maxWidth: "720px" }}>
            For over 19 years, Shree Steel Processors has been delivering precision-engineered steel structures that power India&apos;s industrial growth — from warehouses and factories to solar farms, metro systems, and beyond.
          </p>
        </div>
      </header>

      {/* ── Vision & Mission ──────────────────────────────────────── */}
      <section className="about-vm-section">
        <div className="about-vm-grid">
          <div className="about-vm-card">
            <div className="about-vm-icon">
              <span className="material-symbols-outlined" style={{ fontSize: "32px", fontVariationSettings: "'FILL' 1" }}>visibility</span>
            </div>
            <h2 className="t-headline-sm">Our Vision</h2>
            <p className="t-body-lg" style={{ color: "#444748" }}>{aboutData.vision}</p>
          </div>
          <div className="about-vm-card">
            <div className="about-vm-icon">
              <span className="material-symbols-outlined" style={{ fontSize: "32px", fontVariationSettings: "'FILL' 1" }}>rocket_launch</span>
            </div>
            <h2 className="t-headline-sm">Our Mission</h2>
            <p className="t-body-lg" style={{ color: "#444748" }}>{aboutData.mission}</p>
          </div>
        </div>
      </section>

      {/* ── Core Values ───────────────────────────────────────────── */}
      <section className="about-values-section">
        <div className="section-header-row">
          <div>
            <span className="section-label">What Drives Us</span>
            <h2 className="t-headline-lg section-heading-inline">Core Values</h2>
          </div>
          <div className="section-divider-line" />
        </div>
        <div className="about-values-grid">
          {aboutData.values.map((v) => (
            <div key={v.title} className="about-value-card">
              <span className="material-symbols-outlined about-value-icon" style={{ fontVariationSettings: "'FILL' 1" }}>{v.icon}</span>
              <h3 className="about-value-title">{v.title}</h3>
              <p className="about-value-desc">{v.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Company Milestones ─────────────────────────────────────── */}
      <section className="about-milestones-section">
        <div className="section-header-row">
          <div>
            <span className="section-label">Our Journey</span>
            <h2 className="t-headline-lg section-heading-inline">Key Milestones</h2>
          </div>
          <div className="section-divider-line" />
        </div>
        <div className="milestones-timeline">
          {aboutData.milestones.map((m, i) => (
            <div key={m.year} className={`milestone-item${i % 2 === 0 ? "" : " milestone-alt"}`}>
              <div className="milestone-year">{m.year}</div>
              <div className="milestone-dot" />
              <div className="milestone-content">
                <p className="t-body-md">{m.event}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Facilities & Technologies ──────────────────────────────── */}
      <section className="about-facilities-section">
        <div className="about-facilities-inner">
          <div>
            <h2 className="t-headline-md" style={{ marginBottom: "32px" }}>Our Facility</h2>
            <div className="about-facilities-grid">
              {aboutData.facilities.map((f) => (
                <div key={f.label} className="about-facility-card">
                  <span className="material-symbols-outlined" style={{ color: "#385f94", fontSize: "28px" }}>{f.icon}</span>
                  <div className="about-facility-stat">{f.stat}</div>
                  <div className="about-facility-label">{f.label}</div>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h2 className="t-headline-md" style={{ marginBottom: "32px" }}>Technologies We Use</h2>
            <ul className="about-tech-list">
              {aboutData.technologies.map((tech) => (
                <li key={tech} className="about-tech-item">
                  <span className="material-symbols-outlined" style={{ color: "#385f94", fontSize: "20px" }}>check_circle</span>
                  <span className="t-body-md">{tech}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
