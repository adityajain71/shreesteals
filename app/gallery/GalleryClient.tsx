"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import { galleryImages } from "@/lib/data";
import Lightbox from "@/components/Lightbox";

export default function GalleryClient() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const categories = useMemo(() => {
    const cats = Array.from(new Set(galleryImages.map((img) => img.category)));
    return ["All", ...cats];
  }, []);

  const filtered = useMemo(() => {
    if (activeCategory === "All") return galleryImages;
    return galleryImages.filter((img) => img.category === activeCategory);
  }, [activeCategory]);

  return (
    <>
      {/* ── Filter Tabs ──────────────────────────────────────────── */}
      <div className="gallery-tabs">
        {categories.map((cat) => (
          <button
            key={cat}
            className={`gallery-tab${activeCategory === cat ? " gallery-tab-active" : ""}`}
            onClick={() => setActiveCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* ── Image Grid ───────────────────────────────────────────── */}
      <div className="gallery-grid">
        {filtered.map((img, i) => (
          <button
            key={`${img.src}-${i}`}
            className="gallery-item"
            onClick={() => setLightboxIndex(i)}
            aria-label={`View ${img.alt}`}
          >
            <Image src={img.src} alt={img.alt} fill className="object-cover" unoptimized />
            <div className="gallery-item-overlay">
              <span className="material-symbols-outlined" style={{ fontSize: "32px" }}>zoom_in</span>
              <span className="gallery-item-category">{img.category}</span>
            </div>
          </button>
        ))}
      </div>

      {/* ── Lightbox ─────────────────────────────────────────────── */}
      {lightboxIndex !== null && (
        <Lightbox
          images={filtered.map((img) => ({ src: img.src, alt: img.alt }))}
          currentIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
        />
      )}
    </>
  );
}
