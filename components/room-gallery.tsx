"use client"

/**
 * RoomGallery – shared component used on every individual room detail page.
 *
 * WHY THE GIANT IMAGE BUG HAPPENED:
 * The old code used a plain <img> tag with only `w-full` applied. When a user
 * clicked on the image it was set as the active image with no size constraints,
 * allowing the browser to render it at its natural pixel dimensions (sometimes
 * 3000 × 2000 px), which broke the entire page layout.
 *
 * HOW THIS FIX PREVENTS IT:
 * 1. The carousel container uses `aspect-ratio: 16/9` + `overflow: hidden` so
 *    the image slot NEVER grows beyond its container.
 * 2. `object-fit: cover` keeps images uniformly sized regardless of resolution.
 * 3. The lightbox uses `max-width: 90vw` + `max-height: 80vh` + `object-fit:
 *    contain` so even a 6000 px wide raw image is safely constrained to the
 *    viewport and never shifts the page layout.
 * 4. `document.body.style.overflow = "hidden"` is set when the modal opens and
 *    restored on close — preventing background scroll and layout shifts.
 */

import { useState, useEffect, useCallback } from "react"
import { ChevronLeft, ChevronRight, X, ZoomIn } from "lucide-react"

export interface GalleryImage {
  src: string
  alt: string
}

interface Props {
  images: GalleryImage[]
}

export default function RoomGallery({ images }: Props) {
  const [current, setCurrent] = useState(0)
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)

  /* ── carousel navigation ─────────────────────────────────── */
  const prev = () => setCurrent((i) => (i === 0 ? images.length - 1 : i - 1))
  const next = () => setCurrent((i) => (i === images.length - 1 ? 0 : i + 1))

  /* ── lightbox open/close ─────────────────────────────────── */
  const openLightbox = (index: number) => {
    setLightboxIndex(index)
    // Prevent background scrolling and layout shift when modal is open
    document.body.style.overflow = "hidden"
  }

  const closeLightbox = () => {
    setLightboxIndex(null)
    document.body.style.overflow = ""
  }

  const lbPrev = useCallback(() => {
    setLightboxIndex((i) => (i === null ? 0 : i === 0 ? images.length - 1 : i - 1))
  }, [images.length])

  const lbNext = useCallback(() => {
    setLightboxIndex((i) => (i === null ? 0 : i === images.length - 1 ? 0 : i + 1))
  }, [images.length])

  /* ── keyboard support ────────────────────────────────────── */
  useEffect(() => {
    if (lightboxIndex === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox()
      if (e.key === "ArrowLeft") lbPrev()
      if (e.key === "ArrowRight") lbNext()
    }
    window.addEventListener("keydown", onKey)
    return () => {
      window.removeEventListener("keydown", onKey)
      // Restore scroll on unmount just in case
      document.body.style.overflow = ""
    }
  }, [lightboxIndex, lbPrev, lbNext])

  return (
    <>
      {/* ── Main Carousel ─────────────────────────────────────── */}
      <div
        className="room-carousel"
        onClick={() => openLightbox(current)}
        title="Click to enlarge"
        role="button"
        aria-label={`View ${images[current].alt} in full screen`}
        tabIndex={0}
        onKeyDown={(e) => e.key === "Enter" && openLightbox(current)}
      >
        <img
          src={images[current].src}
          alt={images[current].alt}
          loading="eager"
        />

        {/* Nav buttons (stop propagation so they don't open lightbox) */}
        <button
          className="room-carousel__btn room-carousel__btn--prev"
          onClick={(e) => { e.stopPropagation(); prev() }}
          aria-label="Previous image"
        >
          <ChevronLeft size={20} />
        </button>
        <button
          className="room-carousel__btn room-carousel__btn--next"
          onClick={(e) => { e.stopPropagation(); next() }}
          aria-label="Next image"
        >
          <ChevronRight size={20} />
        </button>

        {/* Dot indicators */}
        <div className="room-carousel__dots" onClick={(e) => e.stopPropagation()}>
          {images.map((_, i) => (
            <button
              key={i}
              className={`room-carousel__dot ${i === current ? "room-carousel__dot--active" : ""}`}
              onClick={() => setCurrent(i)}
              aria-label={`Go to image ${i + 1}`}
            />
          ))}
        </div>

        {/* Zoom hint overlay */}
        <div
          style={{
            position: "absolute", inset: 0, display: "flex",
            alignItems: "center", justifyContent: "center",
            background: "rgba(0,0,0,0)", transition: "background 0.3s",
            zIndex: 4, pointerEvents: "none",
          }}
        >
          <div style={{
            display: "flex", alignItems: "center", gap: "0.4rem",
            background: "rgba(0,0,0,0.5)", color: "#fff",
            padding: "0.35rem 0.9rem", borderRadius: "100px",
            fontSize: "0.78rem", fontWeight: 600, letterSpacing: "0.08em",
            opacity: 0,
          }}>
            <ZoomIn size={14} /> Click to enlarge
          </div>
        </div>
      </div>

      {/* ── Thumbnail Strip ───────────────────────────────────── */}
      <div className="room-thumbnails">
        {images.map((img, i) => (
          <div
            key={i}
            className={`room-thumbnail ${i === current ? "room-thumbnail--active" : ""}`}
            onClick={() => setCurrent(i)}
            role="button"
            aria-label={`Select ${img.alt}`}
            tabIndex={0}
            onKeyDown={(e) => e.key === "Enter" && setCurrent(i)}
          >
            <img src={img.src} alt={img.alt} loading="lazy" />
          </div>
        ))}
      </div>

      {/* ── Lightbox Modal ────────────────────────────────────── */}
      {lightboxIndex !== null && (
        <div
          className="lightbox-backdrop"
          onClick={closeLightbox}
          role="dialog"
          aria-modal="true"
          aria-label="Image lightbox"
        >
          <div
            className="lightbox-panel"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close button */}
            <button className="lightbox-close" onClick={closeLightbox} aria-label="Close lightbox">
              <X size={18} />
            </button>

            {/* Prev / Next */}
            {images.length > 1 && (
              <button className="lightbox-nav lightbox-nav--prev" onClick={lbPrev} aria-label="Previous image">
                <ChevronLeft size={22} />
              </button>
            )}

            {/* The image — max-width: 90vw, max-height: 80vh prevents GIANT layout */}
            <img
              src={images[lightboxIndex].src}
              alt={images[lightboxIndex].alt}
            />

            {images.length > 1 && (
              <button className="lightbox-nav lightbox-nav--next" onClick={lbNext} aria-label="Next image">
                <ChevronRight size={22} />
              </button>
            )}

            {/* Caption + counter */}
            <div className="lightbox-caption">
              {images[lightboxIndex].alt}
              &ensp;·&ensp;
              {lightboxIndex + 1} / {images.length}
            </div>
          </div>
        </div>
      )}
    </>
  )
}

