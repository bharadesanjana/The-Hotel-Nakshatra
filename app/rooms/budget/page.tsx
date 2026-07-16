"use client"

import Link from "next/link"
import { ArrowLeft, Droplets, Tv, ShieldCheck, Star } from "lucide-react"
import RoomGallery from "@/components/room-gallery"
import BookingModal from "@/components/booking-modal"
import { useState } from "react"

const images = [
  { src: "/images/budget-room.jpeg",              alt: "Budget Room – main view" },
  { src: "/images/budget-room1.jpeg",             alt: "Budget Room – alternate angle" },
  { src: "/images/budget-room-bathroom.jpeg",     alt: "Budget Room – bathroom" },
  { src: "/images/budget-room-and-bathroom.jpeg", alt: "Budget Room – room & bathroom" },
]

const amenities = [
  "Double Bed",
  "Private Bathroom",
  "Ceiling Fan",
  "Television",
  "Clean Linens",
  "Daily Housekeeping",
  "24/7 Hot Water",
  "Mirror & Wardrobe",
]

export default function BudgetRoomPage() {
  const [showBooking, setShowBooking] = useState(false)
  return (
    <>
      {showBooking && (
        <BookingModal
          roomName="Budget Room"
          pricePerNight={800}
          priceLabel="₹800"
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
            <h1 className="room-detail-hero__title">Budget Room</h1>
            <span className="room-detail-hero__tag">Best Value</span>
          </div>
          <div style={{ display: "flex", gap: "4px", marginTop: "0.5rem" }}>
            {[1,2,3,4,5].map((s) => (
              <Star key={s} size={14} fill="#E4C472" color="#E4C472" />
            ))}
            <span style={{ fontSize: "0.8rem", color: "rgba(255,255,255,0.6)", marginLeft: "6px" }}>Guest Favourite</span>
          </div>
        </div>
      </section>

      {/* ── Main Content ─────────────────────────────────────── */}
      <section className="page-section">
        <div className="section-container">
          <div className="room-detail-layout">
            {/* Left column: gallery + description */}
            <div>
              {/* Gallery with lightbox — click any image to see constrained modal */}
              <RoomGallery images={images} />

              {/* Description */}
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
                  Our Budget Rooms offer everything you need for a comfortable and
                  relaxing stay — at a price that won't break your holiday budget.
                  Each room is thoughtfully arranged with a quality double bed,
                  private en-suite bathroom, and all essential amenities.
                </p>
                <p style={{ color: "#6B6B70", lineHeight: 1.8 }}>
                  Perfect for solo travellers or couples looking for a clean,
                  affordable base to explore the UNESCO World Heritage Site of Hampi,
                  just minutes away from the hotel.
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

              {/* Why choose this room */}
              <div
                style={{
                  marginTop: "2.5rem", padding: "1.5rem",
                  background: "#FAF6EF", borderRadius: "14px",
                  border: "1px solid #E5DDD0",
                }}
              >
                <h3 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontWeight: 600, color: "#1C1C1E", marginBottom: "1rem" }}>
                  Why Guests Love This Room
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
                  <span className="booking-sidebar__value">Budget</span>
                </div>
                <div className="booking-sidebar__row">
                  <span className="booking-sidebar__label">Bed Type</span>
                  <span className="booking-sidebar__value">1 Double Bed</span>
                </div>
                <div className="booking-sidebar__row">
                  <span className="booking-sidebar__label">Max Occupancy</span>
                  <span className="booking-sidebar__value">2 Persons</span>
                </div>
                <div className="booking-sidebar__row">
                  <span className="booking-sidebar__label">Room Size</span>
                  <span className="booking-sidebar__value">Standard</span>
                </div>
                <div className="booking-sidebar__row">
                  <span className="booking-sidebar__label">AC</span>
                  <span className="booking-sidebar__value">Non-AC (Fan)</span>
                </div>

                <div className="booking-sidebar__price-row">
                  <div className="booking-sidebar__from">Starting from</div>
                  <div className="booking-sidebar__amount">₹800</div>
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

