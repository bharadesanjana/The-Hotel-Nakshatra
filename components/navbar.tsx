"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Menu, X, ChevronDown } from "lucide-react"

const navItems = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about" },
  { name: "Gallery", href: "/gallery" },
  {
    name: "Rooms",
    href: "/rooms",
    dropdown: [
      { name: "Budget Room", href: "/rooms/budget" },
      { name: "Deluxe Non AC Room", href: "/rooms/deluxe-non-ac" },
      { name: "Deluxe Non AC 3 Bed Room", href: "/rooms/deluxe-non-ac-3-bed" },
    ],
  },
  { name: "Explore City", href: "/explore" },
  { name: "Contact Us", href: "/contact" },
]

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [mobileDropdown, setMobileDropdown] = useState<string | null>(null)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // Close mobile menu on resize to desktop
  useEffect(() => {
    const onResize = () => { if (window.innerWidth >= 1024) setIsOpen(false) }
    window.addEventListener("resize", onResize)
    return () => window.removeEventListener("resize", onResize)
  }, [])

  const toggleMenu = () => setIsOpen((v) => !v)

  return (
    <header className={`navbar ${scrolled || isOpen ? "navbar--solid" : "navbar--transparent"}`}>
      <div className="navbar__inner">
        {/* Logo */}
        <Link href="/" className="navbar__logo">
          ❆ The Nakshatra Lodge
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="Main navigation">
          <ul className="navbar__links">
            {navItems.map((item) =>
              item.dropdown ? (
                <li key={item.name} className="navbar__dropdown-wrapper">
                  <Link href={item.href} className="navbar__link" style={{ display: "flex", alignItems: "center", gap: "4px" }}>
                    {item.name}
                    <ChevronDown size={14} />
                  </Link>
                  <div className="navbar__dropdown">
                    {item.dropdown.map((sub) => (
                      <Link key={sub.name} href={sub.href} className="navbar__dropdown-link">
                        {sub.name}
                      </Link>
                    ))}
                  </div>
                </li>
              ) : (
                <li key={item.name}>
                  <Link href={item.href} className="navbar__link">
                    {item.name}
                  </Link>
                </li>
              )
            )}
          </ul>
        </nav>

        {/* Desktop CTA */}
        <div className="navbar__cta">
          <Link
            href="https://www.asiatech.in/booking_engine/index3.php?token=MzgzOQ=="
            className="btn btn-gold navbar__book-btn"
            style={{ padding: 0 }}
          >
            <span className="navbar__book-line1">Book Now</span>
            <span className="navbar__book-line2">Check Availability →</span>
          </Link>
        </div>

        {/* Hamburger */}
        <button
          className="navbar__hamburger"
          onClick={toggleMenu}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
        >
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <nav className="navbar__mobile" aria-label="Mobile navigation">
          {navItems.map((item) =>
            item.dropdown ? (
              <div key={item.name}>
                <div
                  className="navbar__mobile-sublabel"
                  onClick={() =>
                    setMobileDropdown(mobileDropdown === item.name ? null : item.name)
                  }
                >
                  <span>{item.name}</span>
                  <ChevronDown
                    size={16}
                    style={{
                      transform: mobileDropdown === item.name ? "rotate(180deg)" : "rotate(0deg)",
                      transition: "transform 0.2s",
                    }}
                  />
                </div>
                {mobileDropdown === item.name && (
                  <div className="navbar__mobile-submenu">
                    {item.dropdown.map((sub) => (
                      <Link
                        key={sub.name}
                        href={sub.href}
                        className="navbar__mobile-link"
                        style={{ fontSize: "0.875rem" }}
                        onClick={() => setIsOpen(false)}
                      >
                        {sub.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <Link
                key={item.name}
                href={item.href}
                className="navbar__mobile-link"
                onClick={() => setIsOpen(false)}
              >
                {item.name}
              </Link>
            )
          )}
          <div style={{ paddingTop: "1rem" }}>
            <Link
              href="https://www.asiatech.in/booking_engine/index3.php?token=MzgzOQ=="
              className="btn btn-gold"
              style={{ width: "100%", justifyContent: "center" }}
              onClick={() => setIsOpen(false)}
            >
              Book Now
            </Link>
          </div>
        </nav>
      )}
    </header>
  )
}

