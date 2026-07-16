"use client"

import Link from "next/link"
import { ArrowLeft, Droplets, Tv, ShieldCheck, Star } from "lucide-react"
import RoomGallery from "@/components/room-gallery"
import BookingModal from "@/components/booking-modal"
import { useState } from "react"

const images = [
  { src: "/images/triple-bed-room1.jpeg",      alt: "Deluxe 3-Bed Room – main view" },
  { src: "/images/triple-bed-room2.jpeg",      alt: "Deluxe 3-Bed Room – two beds" },
  { src: "/images/triple-bed-room.jpeg",       alt: "Deluxe 3-Bed Room – TV & mirror wall" },
  { src: "/images/triple-bed-room4.jpeg",      alt: "Deluxe 3-Bed Room – desk area" },
  { src: "/images/deluxe-room-bathroom.jpeg",  alt: "Deluxe 3-Bed Room – bathroom" },
]

const amenities = [
  "3 Comfortable Beds",
  "Private Bathroom",
  "Ceiling Fan",
  "Television",
  "Desk & Chair",
  "Mirror",
  "Clean Linens",
  "Daily Housekeeping",
]

export default function TripleBedRoomPage() {
  const [showBooking, setShowBooking] = useState(false)
  return (
    <>
      {showBooking && (
        <BookingModal
          roomName="Deluxe Non AC 3 Bed Room"
          pricePerNight={1800}
          priceLabel="₹1,800"
          onClose={() => setShowBooking(false)}
        />
      )}
      {/* ── Dark Hero Banner ──────────────────────────────────── */}
      <section className="room-detail-hero">
        <div className="room-detail-hero__inner">
          <Link href="/rooms" className="room-detail-hero__back">
            <ArrowLeft size={15} /> All Rooms
          </Link>
          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", flexWrap: "wrap" }}>
            <h1 className="room-detail-hero__title">Deluxe Non AC 3 Bed Room</h1>
            <span className="room-detail-hero__tag">Family Choice</span>
          </div>
          <div style={{ display: "flex", gap: "4px", marginTop: "0.5rem" }}>
            {[1,2,3,4,5].map((s) => (
              <Star key={s} size={14} fill="#E4C472" color="#E4C472" />
            ))}
            <span style={{ fontSize: "0.8rem", color: "rgba(255,255,255,0.6)", marginLeft: "6px" }}>Perfect for Groups</span>
          </div>
        </div>
      </section>

      {/* ── Main Content ─────────────────────────────────────── */}
      <section className="page-section">
        <div className="section-container">
          <div className="room-detail-layout">
            {/* Left column: gallery + description */}
            <div>
              <RoomGallery images={images} />

              <div style={{ marginTop: "2.5rem" }}>
                <h2
                  style={{
                    fontFamily: "'Playfair Display', Georgia, serif",
                    fontSize: "1.5rem", fontWeight: 600,
                    color: "#1C1C1E", marginBottom: "1rem",
                  }}
                >
                  About This Room
                </h2>
                <p style={{ color: "#6B6B70", lineHeight: 1.8, marginBottom: "1rem" }}>
                  Our Deluxe Non AC Triple Bed Room is the ultimate choice for families,
                  friend groups, or small tour parties. This generously sized room
                  comfortably sleeps three guests across three individual beds, all with
                  quality linens and plenty of space to move around.
                </p>
                <p style={{ color: "#6B6B70", lineHeight: 1.8 }}>
                  Featuring bright and airy décor, a desk area for convenience, a wall-mounted
                  television, and a private bathroom, this room ensures everyone in the group
                  stays comfortable throughout their stay in Hosapete.
                </p>

                {/* Amenities */}
                <h3
                  style={{
                    fontFamily: "'Playfair Display', Georgia, serif",
                    fontSize: "1.15rem", fontWeight: 600,
                    color: "#1C1C1E", marginTop: "2rem", marginBottom: "0.25rem",
                  }}
                >
                  Room Amenities
                </h3>
                <div className="amenity-grid">
                  {amenities.map((a) => (
                    <span key={a} className="amenity-chip">
                      <span className="amenity-chip__dot" />
                      {a}
                    </span>
                  ))}
                </div>
              </div>

              {/* Highlights */}
              <div
                style={{
                  marginTop: "2.5rem", padding: "1.5rem",
                  background: "#FAF6EF", borderRadius: "14px",
                  border: "1px solid #E5DDD0",
                }}
              >
                <h3 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontWeight: 600, color: "#1C1C1E", marginBottom: "1rem" }}>
                  Why Groups Love This Room
                </h3>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: "1rem" }}>
                  {[
                    { icon: <ShieldCheck size={18} />, text: "Daily cleaned" },
                    { icon: <Droplets size={18} />,     text: "24/7 hot water" },
                    { icon: <Tv size={18} />,           text: "Cable TV" },
                    { icon: <ShieldCheck size={18} />,  text: "Private bathroom" },
                  ].map(({ icon, text }) => (
                    <div key={text} style={{ display: "flex", alignItems: "center", gap: "0.6rem", fontSize: "0.875rem", color: "#3A3A3C" }}>
                      <span style={{ color: "#C9A84C" }}>{icon}</span>
                      {text}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right column: booking sidebar */}
            <aside>
              <div className="booking-sidebar">
                <div className="booking-sidebar__title">Room Summary</div>

                <div className="booking-sidebar__row">
                  <span className="booking-sidebar__label">Room Type</span>
                  <span className="booking-sidebar__value">Deluxe 3-Bed</span>
                </div>
                <div className="booking-sidebar__row">
                  <span className="booking-sidebar__label">Bed Type</span>
                  <span className="booking-sidebar__value">3 Single Beds</span>
                </div>
                <div className="booking-sidebar__row">
                  <span className="booking-sidebar__label">Max Occupancy</span>
                  <span className="booking-sidebar__value">3 Persons</span>
                </div>
                <div className="booking-sidebar__row">
                  <span className="booking-sidebar__label">Room Size</span>
                  <span className="booking-sidebar__value">Spacious</span>
                </div>
                <div className="booking-sidebar__row">
                  <span className="booking-sidebar__label">AC</span>
                  <span className="booking-sidebar__value">Non-AC (Fan)</span>
                </div>

                <div className="booking-sidebar__price-row">
                  <div className="booking-sidebar__from">Starting from</div>
                  <div className="booking-sidebar__amount">₹1,800</div>
                  <div className="booking-sidebar__per">per night · taxes inclusive</div>
                </div>

                <button
                  className="btn btn-gold"
                  style={{ width: "100%", justifyContent: "center" }}
                  onClick={() => setShowBooking(true)}
                >
                  Book Now via WhatsApp
                </button>
                <p style={{ textAlign: "center", fontSize: "0.75rem", color: "#6B6B70", marginTop: "0.75rem" }}>
                  Or call <a href="tel:7019466169" style={{ color: "#9A6F1E", fontWeight: 600 }}>+91 7019466169</a>
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  )
}

