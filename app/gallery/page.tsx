import type { Metadata } from "next";
import GalleryClient from "./GalleryClient";

export const metadata: Metadata = {
  title: "Image Gallery",
  description: "Browse Shree Steel Processors' image gallery — facility, fabrication, PEB, solar mounting, crane girders, and completed project photographs.",
};

export default function GalleryPage() {
  return (
    <>
      {/* ── Hero ──────────────────────────────────────────────────── */}
      <header className="gallery-hero">
        <div className="structural-grid absolute inset-0" style={{ opacity: 0.15 }} />
        <div className="gallery-hero-inner">
          <span className="section-label" style={{ color: "#a6c8ff" }}>Visual Showcase</span>
          <h1 className="t-display" style={{ color: "#fff", marginBottom: "24px" }}>
            IMAGE <span style={{ color: "#d5e3ff" }}>GALLERY</span>
          </h1>
          <p className="t-body-lg" style={{ color: "#e5e2e1", maxWidth: "720px" }}>
            Explore our facility, fabrication processes, and completed projects through our photo gallery. Click any image to view it in full size.
          </p>
        </div>
      </header>

      {/* ── Gallery Content ──────────────────────────────────────── */}
      <section className="gallery-section">
        <GalleryClient />
      </section>
    </>
  );
}
