import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { processCards, facilityHighlights, certifications, techSpecs } from "@/lib/data";

export const metadata: Metadata = {
  title: "Manufacturing Capabilities",
  description: "Shree Steel Processors — state-of-the-art steel fabrication with automatic blasting, industrial coating, CNC fabrication, and certified quality management.",
};

export default function CapabilitiesPage() {
  return (
    <>
      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <header className="caps-page-hero">
        <span className="section-label">Precision Engineering & Fabrication</span>
        <h1 className="t-display" style={{ marginBottom: "32px" }}>Manufacturing Capabilities</h1>
        <p className="t-body-lg" style={{ color: "#444748", maxWidth: "640px" }}>
          Our state-of-the-art 50,000 sq ft facility is equipped with industrial-grade machinery and managed by expert engineers to deliver structural steel components that exceed Indian and international standards.
        </p>
      </header>

      {/* ── Process Cards ─────────────────────────────────────────────────── */}
      <div className="process-grid">
        {processCards.map((card) => (
          <div key={card.badge} className="process-card">
            <div className="process-card-img">
              <Image src={card.src} alt={card.alt} fill className="object-cover" unoptimized />
              <div className="process-badge">{card.badge}</div>
            </div>
            <div className="process-card-body">
              <h3 className="process-card-title">{card.title}</h3>
              <p className="process-card-desc">{card.description}</p>
              <div className="process-standards">
                <span className="process-standards-label">Quality Standards</span>
                {card.standards.map((std) => (
                  <div key={std} className="process-std-item">
                    <span className="material-symbols-outlined">check_circle</span>
                    {std}
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* ── Facility + Certifications ──────────────────────────────────── */}
      <section className="facility-section">
        <div className="facility-inner">
          <div>
            <div className="section-heading">Facility Highlights</div>
            <div className="facility-highlights-grid">
              {facilityHighlights.map((f) => (
                <div key={f.stat} className="facility-highlight-card">
                  <span className="material-symbols-outlined">{f.icon}</span>
                  <div className="facility-highlight-stat">{f.stat}</div>
                  <p style={{ fontSize: "13px", color: "#444748" }}>{f.label}</p>
                </div>
              ))}
            </div>
          </div>
          <div>
            <div className="section-heading">Certifications</div>
            {certifications.map((cert) => (
              <div key={cert.name} className="cert-item">
                <div className="cert-icon-box">
                  <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>{cert.icon}</span>
                </div>
                <div>
                  <div className="cert-name">{cert.name}</div>
                  <div className="cert-desc">{cert.description}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Technical Specs Table ─────────────────────────────────────── */}
      <section className="specs-section">
        <div className="section-heading">Technical Specifications</div>
        <div style={{ overflowX: "auto" }}>
          <table className="specs-table">
            <thead>
              <tr>
                <th>Machine Category</th>
                <th>Technical Spec</th>
                <th>Application</th>
              </tr>
            </thead>
            <tbody>
              {techSpecs.map((row) => (
                <tr key={row.machine}>
                  <td>{row.machine}</td>
                  <td>{row.spec}</td>
                  <td>{row.application}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* ── Dark CTA ─────────────────────────────────────────────────── */}
      <section className="dark-cta">
        <h2 className="t-headline-lg" style={{ color: "#fcf9f8", textTransform: "uppercase" }}>Ready to Start Your Project?</h2>
        <p className="t-body-lg" style={{ color: "#e5e2e1", maxWidth: "640px", margin: "24px auto 0" }}>
          Consult with our technical engineers to discuss your structural requirements and get a detailed quote for your fabrication needs.
        </p>
        <div className="dark-cta-buttons">
          <Link href="/contact" className="btn-primary" style={{ textDecoration: "none", background: "#385f94" }}>
            Request Technical Quote
          </Link>
          <Link href="/services" className="btn-secondary-outline" style={{ textDecoration: "none" }}>
            Explore Services
          </Link>
        </div>
      </section>
    </>
  );
}
