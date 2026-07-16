"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { CalendarCheck } from "lucide-react"

export default function BookNowButtons() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const handleScroll = () => setVisible(window.scrollY > 400)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <div
      className="floating-book"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0) scale(1)" : "translateY(20px) scale(0.9)",
        transition: "opacity 0.35s ease, transform 0.35s ease",
        pointerEvents: visible ? "auto" : "none",
      }}
    >
      {/* Availability badge */}
      <div
        style={{
          position: "absolute",
          top: "-10px",
          left: "50%",
          transform: "translateX(-50%)",
          background: "#16a34a",
          color: "#fff",
          fontSize: "0.6rem",
          fontWeight: 700,
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          padding: "2px 10px",
          borderRadius: "100px",
          whiteSpace: "nowrap",
          boxShadow: "0 2px 8px rgba(22,163,74,0.45)",
          zIndex: 1,
        }}
      >
        ● Rooms Available
      </div>

      <Link
        href="https://www.asiatech.in/booking_engine/index3.php?token=MzgzOQ=="
        className="btn btn-gold"
        style={{
          borderRadius: "100px",
          padding: "1rem 2rem",
          gap: "0.6rem",
          fontSize: "1rem",
          fontWeight: 700,
          letterSpacing: "0.05em",
          textTransform: "uppercase",
        }}
        aria-label="Book your stay now"
      >
        <CalendarCheck size={20} />
        Book Now
      </Link>
    </div>
  )
}

