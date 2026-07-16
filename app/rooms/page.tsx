/**
 * /rooms  –  Room Listing Page
 * Server component (no "use client" needed – no interactivity here).
 */

import Link from "next/link"

const rooms = [
  {
    name:        "Budget Room",
    badge:       "Best Value",
    description: "Comfortable accommodation at an affordable price. Includes a double bed, private bathroom, ceiling fan, and TV. Ideal for solo travellers and budget-conscious guests.",
    image:       "/images/budget-room.jpeg",
    href:        "/rooms/budget",
    price:       "₹800",
    beds:        "1 Double Bed",
    occupancy:   "Up to 2 Guests",
  },
  {
    name:        "Deluxe Non AC Room",
    badge:       "Popular",
    description: "Spacious, freshly furnished room with vibrant décor and a dining area. Perfect for couples or small families who want extra space and comfort.",
    image:       "/images/deluxe-room.jpeg",
    href:        "/rooms/deluxe-non-ac",
    price:       "₹1,200",
    beds:        "1 Double Bed",
    occupancy:   "Up to 2 Guests",
  },
  {
    name:        "Deluxe Non AC 3 Bed Room",
    badge:       "Family Choice",
    description: "Generously sized room with three comfortable beds. Great for families or groups of friends who want to stay together without compromise.",
    image:       "/images/triple-bed-room1.jpeg",
    href:        "/rooms/deluxe-non-ac-3-bed",
    price:       "₹1,800",
    beds:        "3 Single Beds",
    occupancy:   "Up to 3 Guests",
  },
]

export const metadata = {
  title:       "Our Rooms – The Nakshatra Lodge",
  description: "Browse Budget, Deluxe, and Family rooms at The Nakshatra Lodge, Hosapete — clean, affordable rooms near the Hampi UNESCO heritage site.",
}

export default function RoomsPage() {
  return (
    <>
      {/* ── Page Hero ──────────────────────────────────────────────────── */}
      <section className="rooms-hero">
        <div className="section-container">
          <span className="rooms-hero__eyebrow">Accommodation</span>
          <h1 className="rooms-hero__title">Our Rooms</h1>
          <p className="rooms-hero__desc">
            Each room at The Nakshatra Lodge is designed to give you the perfect
            balance of comfort, cleanliness, and value — near the heart of Hampi.
          </p>
        </div>
      </section>

      {/* ── Room Cards Grid ───────────────────────────────────── */}
      <section className="page-section">
        <div className="section-container">
          <div className="rooms-grid">
            {rooms.map((room) => (
              <article key={room.name} className="room-card">
                {/* Image wrapper — aspect-ratio box prevents giant images */}
                <div className="room-card__image-wrap">
                  <img src={room.image} alt={room.name} loading="lazy" />
                  <span className="room-card__badge">{room.badge}</span>
                  {/* Zoom hint */}
                  <div className="room-card__zoom-hint">
                    <span>View Gallery</span>
                  </div>
                </div>

                {/* Body */}
                <div className="room-card__body">
                  <h2 className="room-card__title">{room.name}</h2>
                  <p className="room-card__desc">{room.description}</p>

                  {/* Quick info chips */}
                  <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap", marginBottom: "1rem" }}>
                    {[room.beds, room.occupancy].map((tag) => (
                      <span
                        key={tag}
                        style={{
                          fontSize: "0.75rem", fontWeight: 500,
                          background: "#FAF6EF", border: "1px solid #E5DDD0",
                          padding: "0.2rem 0.7rem", borderRadius: "100px",
                          color: "#3A3A3C",
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="room-card__footer">
                    <div className="room-card__price">
                      <strong>{room.price}</strong>per night
                    </div>
                    <Link href={room.href} className="btn btn-gold" style={{ padding: "0.55rem 1.25rem", fontSize: "0.82rem" }}>
                      View Details
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

