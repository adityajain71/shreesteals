import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { industrySectors } from "@/lib/data";

export const metadata: Metadata = {
  title: "Industries Served",
  description: "Shree Steel Processors delivers precision-engineered PEB and structural steel solutions across logistics, manufacturing, aviation, commercial, cold storage, sports, and more.",
};

export default function IndustriesPage() {
  return (
    <>
      {/* ── Banner Hero ─────────────────────────────────────────────────── */}
      <header className="industries-banner">
        <div className="structural-grid absolute inset-0" style={{ opacity: 0.2 }} />
        <div className="industries-banner-inner">
          <div style={{ flex: "0 0 66%" }}>
            <span style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: "12px", letterSpacing: "0.2em", textTransform: "uppercase", color: "#a6c8ff", display: "block", marginBottom: "16px" }}>
              Engineered Excellence
            </span>
            <h1 className="t-display" style={{ color: "#fff", marginBottom: "32px" }}>
              INDUSTRIES <br /><span style={{ color: "#d5e3ff" }}>SERVED.</span>
            </h1>
            <p className="t-body-lg" style={{ color: "#e5e2e1", maxWidth: "640px" }}>
              Shree Steel Processors delivers precision-engineered Pre-Engineered Buildings (PEB) and structural steel solutions across a diverse spectrum of sectors. Our structures are designed to withstand the rigors of heavy industrial use while maintaining architectural flexibility and rapid deployment capabilities.
            </p>
          </div>
          <div style={{ borderLeft: "2px solid #747878", paddingLeft: "32px", paddingBottom: "16px", flexShrink: 0 }}>
            <div style={{ color: "#fff", marginBottom: "16px", display: "flex", alignItems: "center", gap: "8px" }}>
              <span className="material-symbols-outlined" style={{ color: "#d5e3ff" }}>verified</span>
              <span className="t-label-md">ISO 9001:2015 CERTIFIED</span>
            </div>
            <div style={{ color: "#fff", display: "flex", alignItems: "center", gap: "8px" }}>
              <span className="material-symbols-outlined" style={{ color: "#d5e3ff" }}>construction</span>
              <span className="t-label-md">500+ PROJECTS COMPLETED</span>
            </div>
          </div>
        </div>
      </header>

      {/* ── 8-Sector Card Grid ─────────────────────────────────────────── */}
      <div className="blueprint-card-grid">
        {industrySectors.map((sector) => (
          <div key={sector.id} className="bp-card">
            <div className="bp-card-img-wrap">
              <Image src={sector.src} alt={sector.alt} fill className="object-cover" unoptimized />
              <div className="bp-card-badge">{sector.number}</div>
            </div>
            <div className="bp-card-body">
              <div>
                <h3 className="bp-card-title">{sector.title}</h3>
                <p className="bp-card-desc">{sector.description}</p>
              </div>
              <Link href="/contact" className="bp-card-link">
                ENQUIRE NOW <span className="material-symbols-outlined">arrow_right_alt</span>
              </Link>
            </div>
          </div>
        ))}
      </div>

      {/* ── CTA Strip ───────────────────────────────────────────────────── */}
      <section className="cta-strip">
        <div className="cta-strip-inner">
          <div style={{ flex: "0 0 60%" }}>
            <h2 className="t-headline-lg" style={{ marginBottom: "24px" }}>
              Don&apos;t see your sector?{" "}
              <br /><span style={{ color: "#385f94" }}>We build custom.</span>
            </h2>
            <p className="t-body-lg" style={{ color: "#444748", maxWidth: "540px" }}>
              Our engineering team specializes in solving complex structural challenges. Contact us for a technical consultation on your specific industrial requirements.
            </p>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "16px", minWidth: "280px", width: "100%" }}>
            <Link href="/contact" className="btn-primary" style={{ textDecoration: "none", justifyContent: "center", background: "#0b3c6f" }}>
              <span className="material-symbols-outlined">email</span>
              Consult an Engineer
            </Link>
            <Link href="/services" className="btn-dark-outline" style={{ justifyContent: "center", textDecoration: "none" }}>
              <span className="material-symbols-outlined">engineering</span>
              Explore Our Services
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
