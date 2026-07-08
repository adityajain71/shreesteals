import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { services, projects } from "@/lib/data";
import { notFound } from "next/navigation";

// Generate all 7 service pages at build time
export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

// Dynamic metadata per service page
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) return { title: "Service Not Found" };
  return {
    title: service.title,
    description: service.excerpt,
  };
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) notFound();

  const relatedProjects = projects.filter((p) => p.serviceSlug === slug);
  const otherServices = services.filter((s) => s.slug !== slug).slice(0, 3);

  return (
    <>
      {/* ── Hero ─────────────────────────────────────────────────── */}
      <header className="service-detail-hero">
        <Image src={service.heroImage} alt={service.title} fill className="object-cover" unoptimized style={{ opacity: 0.25 }} />
        <div className="service-detail-hero-inner">
          <span className="section-label" style={{ color: "#a6c8ff" }}>
            <span className="material-symbols-outlined" style={{ fontSize: "18px", verticalAlign: "text-bottom" }}>{service.icon}</span>
            &nbsp;{service.shortTitle}
          </span>
          <h1 className="t-display" style={{ color: "#fff", marginBottom: "24px" }}>
            {service.title.toUpperCase()}
          </h1>
          <p className="t-body-lg" style={{ color: "#e5e2e1", maxWidth: "720px" }}>
            {service.excerpt}
          </p>
          <Link href="/contact" className="btn-primary" style={{ marginTop: "32px", display: "inline-flex", textDecoration: "none", background: "#385f94" }}>
            Get a Quote <span className="material-symbols-outlined">arrow_forward</span>
          </Link>
        </div>
      </header>

      {/* ── Description + Features ────────────────────────────────── */}
      <section className="service-detail-content">
        <div className="service-detail-grid">
          <div>
            <h2 className="t-headline-md" style={{ marginBottom: "24px" }}>Overview</h2>
            <p className="t-body-lg" style={{ color: "#444748", lineHeight: "1.8" }}>
              {service.description}
            </p>
          </div>
          <div>
            <div className="service-features-card">
              <h3 className="t-headline-sm" style={{ marginBottom: "24px" }}>Key Features</h3>
              <ul className="service-features-list">
                {service.features.map((f) => (
                  <li key={f} className="service-feature-item">
                    <span className="material-symbols-outlined" style={{ color: "#385f94", fontSize: "20px", fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                    <span className="t-body-md">{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ── Applications ──────────────────────────────────────────── */}
      <section className="service-applications">
        <div className="section-header-row">
          <div>
            <span className="section-label">Use Cases</span>
            <h2 className="t-headline-lg section-heading-inline">Applications</h2>
          </div>
          <div className="section-divider-line" />
        </div>
        <div className="service-apps-grid">
          {service.applications.map((app) => (
            <div key={app} className="service-app-chip">
              <span className="material-symbols-outlined" style={{ fontSize: "20px", color: "#385f94" }}>arrow_right</span>
              <span className="t-body-md">{app}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── Related Projects ──────────────────────────────────────── */}
      {relatedProjects.length > 0 && (
        <section className="service-related-projects">
          <div className="section-header-row">
            <div>
              <span className="section-label">Track Record</span>
              <h2 className="t-headline-lg section-heading-inline">Related Projects</h2>
            </div>
            <div className="section-divider-line" />
          </div>
          <div className="portfolio-teaser-grid">
            {relatedProjects.map((project) => (
              <div key={project.id} className="portfolio-teaser-card">
                <div className="portfolio-teaser-img">
                  <Image src={project.image} alt={project.title} fill className="object-cover" unoptimized />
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
        </section>
      )}

      {/* ── Other Services ────────────────────────────────────────── */}
      <section className="service-other">
        <div className="section-header-row">
          <div>
            <span className="section-label">Explore More</span>
            <h2 className="t-headline-lg section-heading-inline">Other Services</h2>
          </div>
          <div className="section-divider-line" />
        </div>
        <div className="service-other-grid">
          {otherServices.map((s) => (
            <Link key={s.slug} href={`/services/${s.slug}`} className="service-other-card">
              <div className="service-other-icon">
                <span className="material-symbols-outlined">{s.icon}</span>
              </div>
              <h3 className="service-other-title">{s.shortTitle}</h3>
              <p className="service-other-desc">{s.excerpt}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────────── */}
      <section className="dark-cta">
        <h2 className="t-headline-lg" style={{ color: "#fcf9f8", textTransform: "uppercase" }}>
          Interested in {service.shortTitle}?
        </h2>
        <p className="t-body-lg" style={{ color: "#e5e2e1", maxWidth: "640px", margin: "24px auto 0" }}>
          Contact our engineering team for a detailed technical consultation and competitive quote.
        </p>
        <div className="dark-cta-buttons">
          <Link href="/contact" className="btn-primary" style={{ textDecoration: "none", background: "#385f94" }}>
            Request a Quote
          </Link>
          <Link href="/services" className="btn-secondary-outline" style={{ textDecoration: "none" }}>
            All Services
          </Link>
        </div>
      </section>
    </>
  );
}
