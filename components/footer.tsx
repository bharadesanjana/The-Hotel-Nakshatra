"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Cloud, CloudRain, Sun, Phone, Mail, MapPin } from "lucide-react"

const quickLinks = [
  { name: "Home",         href: "/" },
  { name: "About Us",     href: "/about" },
  { name: "Gallery",      href: "/gallery" },
  { name: "Rooms",        href: "/rooms" },
  { name: "Explore City", href: "/explore" },
  { name: "Contact Us",   href: "/contact" },
]

export default function Footer() {
  const [weather, setWeather] = useState({ temp: "--", condition: "Loading…", icon: <Cloud className="w-5 h-5" /> })

  useEffect(() => {
    const conditions = ["Sunny", "Partly Cloudy", "Cloudy", "Rainy"]
    const randomCondition = conditions[Math.floor(Math.random() * conditions.length)]
    const randomTemp = Math.floor(Math.random() * 15) + 25

    let icon = <Cloud className="w-5 h-5" />
    if (randomCondition === "Sunny") icon = <Sun className="w-5 h-5" />
    if (randomCondition === "Rainy") icon = <CloudRain className="w-5 h-5" />

    setWeather({ temp: randomTemp.toString(), condition: randomCondition, icon })
  }, [])

  return (
    <footer className="site-footer">
      <div className="section-container">
        <div className="site-footer__grid">

          {/* Brand + contact */}
          <div>
            <div
              style={{
                fontFamily: "'Playfair Display', Georgia, serif",
                fontSize: "1.6rem",
                fontWeight: 700,
                color: "#E4C472",
                marginBottom: "0.75rem",
                letterSpacing: "0.02em",
              }}
            >
              ❆ The Nakshatra Lodge
            </div>
            <p style={{ fontSize: "0.875rem", color: "rgba(255,255,255,0.55)", lineHeight: 1.75, marginBottom: "1.5rem", maxWidth: "320px" }}>
              Your home away from home in Hosapete — close to the timeless
              ruins of Hampi and the heart of Karnataka's heritage.
            </p>

            <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
              <a href="tel:7019466169" style={{ display: "flex", alignItems: "center", gap: "0.6rem", color: "rgba(255,255,255,0.65)", textDecoration: "none", fontSize: "0.875rem", transition: "color 0.2s" }}
                onMouseEnter={e => (e.currentTarget.style.color = "#E4C472")}
                onMouseLeave={e => (e.currentTarget.style.color = "rgba(255,255,255,0.65)")}
              >
                <Phone size={15} /> +91 7019466169
              </a>
              <a href="mailto:nakshatralodgehpt@gmail.com" style={{ display: "flex", alignItems: "center", gap: "0.6rem", color: "rgba(255,255,255,0.65)", textDecoration: "none", fontSize: "0.875rem", transition: "color 0.2s" }}
                onMouseEnter={e => (e.currentTarget.style.color = "#E4C472")}
                onMouseLeave={e => (e.currentTarget.style.color = "rgba(255,255,255,0.65)")}
              >
                <Mail size={15} /> nakshatralodgehpt@gmail.com
              </a>
              <div style={{ display: "flex", alignItems: "flex-start", gap: "0.6rem", color: "rgba(255,255,255,0.55)", fontSize: "0.875rem" }}>
                <MapPin size={15} style={{ marginTop: "2px", flexShrink: 0 }} />
                Beside Axis Bank, Near More Super Market, College Road, Basaveshwara Extension, Hosapete, Karnataka 583201
              </div>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="site-footer__heading">Quick Links</h3>
            <nav aria-label="Footer navigation">
              {quickLinks.map((l) => (
                <Link key={l.name} href={l.href} className="site-footer__link">
                  {l.name}
                </Link>
              ))}
            </nav>
          </div>

          {/* Weather + Book */}
          <div>
            <h3 className="site-footer__heading">Local Weather</h3>
            <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "0.5rem" }}>
              <div style={{ color: "#E4C472" }}>{weather.icon}</div>
              <span style={{ fontSize: "1.75rem", fontWeight: 700, color: "#fff", fontFamily: "'Playfair Display', Georgia, serif" }}>
                {weather.temp}°C
              </span>
            </div>
            <p style={{ fontSize: "0.875rem", color: "rgba(255,255,255,0.55)", marginBottom: "2rem" }}>
              {weather.condition} in Hosapete, KA
            </p>

            <Link
              href="https://www.asiatech.in/booking_engine/index3.php?token=MzgzOQ=="
              className="btn btn-gold"
              style={{ display: "inline-flex", width: "100%" }}
            >
              Book Your Stay
            </Link>
          </div>
        </div>

        <div className="site-footer__bottom">
          <p>© {new Date().getFullYear()} The Nakshatra Lodge, Hosapete. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

