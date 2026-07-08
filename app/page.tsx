import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { marqueeImages, homeIndustries, capabilities, projects, siteConfig } from "@/lib/data";
import GroupCompanies from "@/components/GroupCompanies";

export const metadata: Metadata = {
  title: "Shree Steel Processors | Precision Steel Fabrication & PEB Solutions",
  description: "Shree Steel Processors — precision steel fabrication, PEB manufacturing, solar mounting structures, crane girders, and industrial structural solutions across India.",
};

export default function HomePage() {
  return (
    <>
      {/* ── Hero: Horizontal Marquee (Force Rebuild) ───────────────────── */}
      <section className="hero-section">
        <div className="marquee-track animate-marquee">
          {[...marqueeImages, ...marqueeImages].map((img, i) => (
            <div key={i} className="marquee-card">
              <Image src={img.src} alt={img.alt} fill className="marquee-img" unoptimized />
              <div className="marquee-card-overlay">
                <span className="marquee-card-label">{img.label}</span>
              </div>
            </div>
          ))}
        </div>
        <div className="hero-overlay-card">
          <div className="hero-text-box">
            <h1 className="t-display hero-headline">Built to Last.</h1>
            <p className="t-label-md hero-subline">
              Precision Engineering • Massive Scale • Absolute Integrity
            </p>
          </div>
        </div>
      </section>

      {/* ── Industries We Serve ────────────────────────────────────────── */}
      <section className="industries-section">
        <div className="section-header-row">
          <div>
            <span className="section-label">Our Expertise</span>
            <h2 className="t-headline-lg section-heading-inline">Industries We Serve</h2>
          </div>
          <div className="section-divider-line" />
        </div>

        <div className="industries-grid">
          {homeIndustries.map((ind, i) => (
            <div key={i} className={`industry-card${ind.span ? " span-2" : ""}`}>
              <Image src={ind.src} alt={ind.alt} fill unoptimized />
              <div className="industry-card-overlay">
                <h3 className="industry-card-title">{ind.title}</h3>
                <p className="industry-card-desc">{ind.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="view-all-row">
          <Link href="/industries" className="view-all-link">
            View All Industries <span className="material-symbols-outlined">arrow_right_alt</span>
          </Link>
        </div>
      </section>

      {/* ── Capabilities Strip ─────────────────────────────────────────── */}
      <section className="caps-strip">
        <div className="caps-strip-inner">
          {capabilities.map((cap) => (
            <div key={cap.icon} className="cap-item">
              <div className="cap-icon">
                <span className="material-symbols-outlined">{cap.icon}</span>
              </div>
              <div>
                <div className="cap-title">{cap.title}</div>
                <div className="cap-desc">{cap.description}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Stats Bar ─────────────────────────────────────────────────── */}
      <div className="stats-section">
        <div className="stats-grid">
          {[
            { value: "19+", label: "Years of Excellence" },
            { value: "500+", label: "Projects Completed" },
            { value: "30k+", label: "Tons Annual Capacity" },
          ].map((stat, i) => (
            <div key={i} className="stat-item">
              <span className="stat-value">{stat.value}</span>
              <span className="stat-label">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* ── Portfolio Teaser ──────────────────────────────────────────── */}
      <section className="portfolio-teaser">
        <div className="section-header-row">
          <div>
            <span className="section-label">Our Track Record</span>
            <h2 className="t-headline-lg section-heading-inline">Featured Projects</h2>
          </div>
          <div className="section-divider-line" />
        </div>
        <div className="portfolio-teaser-grid">
          {projects.slice(0, 3).map((project) => (
            <div key={project.id} className="portfolio-teaser-card">
              <div className="portfolio-teaser-img">
                <Image src={project.image} alt={project.title} fill className="object-cover" unoptimized />
                <div className="portfolio-teaser-badge">{project.service}</div>
              </div>
              <div className="portfolio-teaser-body">
                <h3 className="portfolio-teaser-title">{project.title}</h3>
                <p className="portfolio-teaser-meta">
                  <span className="material-symbols-outlined" style={{ fontSize: "16px" }}>location_on</span>
                  {project.location} &nbsp;·&nbsp; {project.tonnage}
                </p>
                <p className="portfolio-teaser-desc">{project.description}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="view-all-row">
          <Link href="/portfolio" className="view-all-link">
            View All Projects <span className="material-symbols-outlined">arrow_right_alt</span>
          </Link>
        </div>
      </section>

      {/* ── Group of Companies ─────────────────────────────────────────── */}
      <GroupCompanies />

      {/* ── Lead Gen CTA ──────────────────────────────────────────────── */}
      <section className="cta-section">
        <div className="cta-inner">
          <div>
            <h2 className="t-headline-lg cta-heading">
              Ready to start your next project?
            </h2>
            <p className="t-body-lg cta-desc">
              Submit your project requirements for a comprehensive engineering assessment and competitive quote. Our team reviews specifications within 48 hours.
            </p>
            {["Optimized Structural Weight Analysis", "Compliance with Indian & International Codes", "Detailed Material Specification Lists"].map((item) => (
              <div key={item} className="cta-check-item">
                <span className="material-symbols-outlined">check_circle</span>
                <span className="t-body-md">{item}</span>
              </div>
            ))}
          </div>
          <div className="cta-form-card">
            <h3 className="t-headline-sm cta-form-heading">Quick Enquiry</h3>
            <div className="space-y-6">
              <div>
                <label className="form-label">Full Name</label>
                <input type="text" placeholder="Your Name" className="form-input" />
              </div>
              <div>
                <label className="form-label">Company Email</label>
                <input type="email" placeholder="you@company.com" className="form-input" />
              </div>
              <div className="drop-zone">
                <span className="material-symbols-outlined drop-zone-icon">upload_file</span>
                <p className="t-label-sm drop-zone-text">Upload Technical Drawings (PDF/DWG)</p>
                <p className="drop-zone-hint">Maximum file size: 25MB</p>
              </div>
              <Link href="/contact" className="btn-primary btn-full-w">
                Submit Enquiry
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
