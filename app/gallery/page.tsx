"use client"

import { useState, useEffect, useCallback } from "react"
import { ChevronLeft, ChevronRight, X } from "lucide-react"

const galleryImages = [
  { src: "/images/budget-room.jpeg",              alt: "Budget Room – main view",          category: "Rooms" },
  { src: "/images/budget-room1.jpeg",             alt: "Budget Room – alternate angle",    category: "Rooms" },
  { src: "/images/budget-room-bathroom.jpeg",     alt: "Budget Room Bathroom",             category: "Rooms" },
  { src: "/images/budget-room-and-bathroom.jpeg", alt: "Budget Room & Bathroom",           category: "Rooms" },
  { src: "/images/budget-room-bathroom-2.jpeg",   alt: "Budget Room – blue bathroom",      category: "Rooms" },
  { src: "/images/deluxe-room.jpeg",              alt: "Deluxe Non AC Room",               category: "Rooms" },
  { src: "/images/deluxe-room1.jpeg",             alt: "Deluxe Room – double bed",         category: "Rooms" },
  { src: "/images/deluxe-room3.jpeg",             alt: "Deluxe Room – dining area",        category: "Rooms" },
  { src: "/images/deluxe-room-bathroom.jpeg",     alt: "Deluxe Room Bathroom",             category: "Rooms" },
  { src: "/images/triple-bed-room.jpeg",          alt: "Triple Bed Room – TV wall",        category: "Rooms" },
  { src: "/images/triple-bed-room1.jpeg",         alt: "Triple Bed Room – main view",      category: "Rooms" },
  { src: "/images/triple-bed-room2.jpeg",         alt: "Triple Bed Room – two beds",       category: "Rooms" },
  { src: "/images/triple-bed-room4.jpeg",         alt: "Triple Bed Room – desk area",      category: "Rooms" },
  { src: "/images/passage.jpeg",                  alt: "Hotel Passage with Balcony",       category: "Hotel" },
  { src: "/images/passage1.jpeg",                 alt: "Hotel Corridor",                   category: "Hotel" },
  { src: "/images/front-view.jpeg",               alt: "Hotel Front View",                 category: "Hotel" },
  { src: "/images/front-view1.jpeg",              alt: "Hotel Exterior",                   category: "Hotel" },
  { src: "/images/about-us.jpg",                  alt: "The Nakshatra Lodge building",     category: "Hotel" },
  { src: "/images/out-view.jpeg",                 alt: "View from Hotel Balcony",          category: "Views" },
  { src: "/images/chitradurga.jpg",               alt: "Chitradurga Fort",                 category: "Attractions" },
  { src: "/images/virupaksha-temple.jpg",         alt: "Virupaksha Temple",                category: "Attractions" },
  { src: "/images/vittala-temple.jpg",            alt: "Vittala Temple",                   category: "Attractions" },
  { src: "/images/tungabhadra-river.jpg",         alt: "Tungabhadra River",                category: "Attractions" },
]

const CATEGORY_COLORS: Record<string, string> = {
  Rooms:       "#C9A84C",
  Hotel:       "#4A7A8A",
  Views:       "#5A7A5A",
  Attractions: "#7C6F4A",
}

const categories = ["All", ...Array.from(new Set(galleryImages.map((i) => i.category)))]

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState("All")
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)

  const filtered = activeCategory === "All"
    ? galleryImages
    : galleryImages.filter((i) => i.category === activeCategory)

  const openLightbox = (index: number) => {
    setLightboxIndex(index)
    document.body.style.overflow = "hidden"
  }

  const closeLightbox = () => {
    setLightboxIndex(null)
    document.body.style.overflow = ""
  }

  const lbPrev = useCallback(() => {
    setLightboxIndex((i) => (i === null || i === 0 ? filtered.length - 1 : i - 1))
  }, [filtered.length])

  const lbNext = useCallback(() => {
    setLightboxIndex((i) => (i === null ? 0 : (i + 1) % filtered.length))
  }, [filtered.length])

  useEffect(() => {
    if (lightboxIndex === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape")      closeLightbox()
      if (e.key === "ArrowLeft")   lbPrev()
      if (e.key === "ArrowRight")  lbNext()
    }
    window.addEventListener("keydown", onKey)
    return () => {
      window.removeEventListener("keydown", onKey)
      document.body.style.overflow = ""
    }
  }, [lightboxIndex, lbPrev, lbNext])

  return (
    <>
      {/* ── Page Hero ─────────────────────────────────────────── */}
      <section className="page-hero">
        <div className="section-container">
          <span className="page-hero__eyebrow">Visual Tour</span>
          <h1 className="page-hero__title">Our Gallery</h1>
          <p className="page-hero__desc">
            A glimpse into life at The Nakshatra Lodge — our rooms, corridors,
            views, and the stunning heritage of Hosapete &amp; Hampi.
          </p>
        </div>
      </section>

      {/* ── Gallery ──────────────────────────────────────────── */}
      <section className="page-section">
        <div className="section-container">

          {/* Category filter pills */}
          <div className="gallery-filters">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  setActiveCategory(cat)
                  setLightboxIndex(null)
                }}
                className="gallery-filter-btn"
                style={
                  activeCategory === cat
                    ? { background: "#C9A84C", color: "#fff", borderColor: "#C9A84C" }
                    : {}
                }
              >
                {cat}
                <span className="gallery-filter-count">
                  {cat === "All" ? galleryImages.length : galleryImages.filter((i) => i.category === cat).length}
                </span>
              </button>
            ))}
          </div>

          {/* Masonry-style responsive grid */}
          <div className="gallery-page-grid">
            {filtered.map((img, index) => (
              <div
                key={`${img.src}-${index}`}
                className="gallery-page-item"
                onClick={() => openLightbox(index)}
                role="button"
                tabIndex={0}
                aria-label={`Open ${img.alt} in lightbox`}
                onKeyDown={(e) => e.key === "Enter" && openLightbox(index)}
              >
                <img src={img.src} alt={img.alt} loading="lazy" />
                <div className="gallery-page-item__overlay">
                  <span
                    className="gallery-page-item__cat"
                    style={{ background: CATEGORY_COLORS[img.category] ?? "#C9A84C" }}
                  >
                    {img.category}
                  </span>
                  <p className="gallery-page-item__label">{img.alt}</p>
                </div>
              </div>
            ))}
          </div>

          {filtered.length === 0 && (
            <p style={{ textAlign: "center", color: "#6B6B70", padding: "3rem 0" }}>
              No images in this category.
            </p>
          )}
        </div>
      </section>

      {/* ── Lightbox ─────────────────────────────────────────── */}
      {lightboxIndex !== null && (
        <div
          className="lightbox-backdrop"
          onClick={closeLightbox}
          role="dialog"
          aria-modal="true"
          aria-label="Image lightbox"
        >
          <div className="lightbox-panel" onClick={(e) => e.stopPropagation()}>
            <button className="lightbox-close" onClick={closeLightbox} aria-label="Close">
              <X size={18} />
            </button>

            <button className="lightbox-nav lightbox-nav--prev" onClick={lbPrev} aria-label="Previous">
              <ChevronLeft size={22} />
            </button>

            <img
              src={filtered[lightboxIndex].src}
              alt={filtered[lightboxIndex].alt}
            />

            <button className="lightbox-nav lightbox-nav--next" onClick={lbNext} aria-label="Next">
              <ChevronRight size={22} />
            </button>

            <div className="lightbox-caption">
              {filtered[lightboxIndex].alt}
              &ensp;·&ensp;
              {lightboxIndex + 1} / {filtered.length}
            </div>
          </div>
        </div>
      )}
    </>
  )
}

