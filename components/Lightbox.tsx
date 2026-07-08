"use client";

import { useState, useCallback, useEffect } from "react";
import Image from "next/image";

interface LightboxProps {
  images: { src: string; alt: string }[];
  currentIndex: number;
  onClose: () => void;
}

export default function Lightbox({ images, currentIndex, onClose }: LightboxProps) {
  const [index, setIndex] = useState(currentIndex);

  const prev = useCallback(() => {
    setIndex((i) => (i === 0 ? images.length - 1 : i - 1));
  }, [images.length]);

  const next = useCallback(() => {
    setIndex((i) => (i === images.length - 1 ? 0 : i + 1));
  }, [images.length]);

  // Keyboard navigation
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [onClose, prev, next]);

  return (
    <div className="lightbox-overlay" onClick={onClose}>
      <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
        <button className="lightbox-close" onClick={onClose} aria-label="Close lightbox">
          <span className="material-symbols-outlined">close</span>
        </button>

        <button className="lightbox-nav lightbox-prev" onClick={prev} aria-label="Previous image">
          <span className="material-symbols-outlined">chevron_left</span>
        </button>

        <div className="lightbox-image-wrapper">
          <Image
            src={images[index].src}
            alt={images[index].alt}
            fill
            className="object-contain"
            unoptimized
          />
        </div>

        <button className="lightbox-nav lightbox-next" onClick={next} aria-label="Next image">
          <span className="material-symbols-outlined">chevron_right</span>
        </button>

        <div className="lightbox-caption">
          <p className="t-body-md" style={{ color: "#fff" }}>{images[index].alt}</p>
          <p className="t-label-sm" style={{ color: "#a6c8ff" }}>{index + 1} / {images.length}</p>
        </div>
      </div>
    </div>
  );
}
