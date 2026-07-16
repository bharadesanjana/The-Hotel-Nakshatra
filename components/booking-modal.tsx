"use client"

/**
 * BookingModal
 * ─────────────
 * Opens as a centred overlay when the user clicks "Book Now" on a room page.
 *
 * How it works:
 *  1. User fills: Name, Phone, Check-in, Check-out.
 *  2. Nights and Total Price are calculated automatically.
 *  3. On "Send Booking Request", the browser opens WhatsApp (wa.me) with a
 *     pre-filled message to +91 7019466169.
 *  4. A pending-confirmation notice is shown — the booking is only confirmed
 *     once the owner replies on WhatsApp.
 */

import { useState, useEffect } from "react"
import { X, CalendarCheck, MessageCircle, Info } from "lucide-react"

interface Props {
  roomName: string
  pricePerNight: number   // numeric, e.g. 800
  priceLabel: string      // display, e.g. "₹800"
  onClose: () => void
}

const OWNER_WHATSAPP = "917019466169"   // country code + number, no +

function formatDate(dateStr: string) {
  if (!dateStr) return ""
  const d = new Date(dateStr)
  return d.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })
}

function calcNights(checkIn: string, checkOut: string): number {
  if (!checkIn || !checkOut) return 0
  const diff = new Date(checkOut).getTime() - new Date(checkIn).getTime()
  return Math.max(0, Math.floor(diff / (1000 * 60 * 60 * 24)))
}

export default function BookingModal({ roomName, pricePerNight, priceLabel, onClose }: Props) {
  const [name,     setName]     = useState("")
  const [phone,    setPhone]    = useState("")
  const [checkIn,  setCheckIn]  = useState("")
  const [checkOut, setCheckOut] = useState("")
  const [guests,   setGuests]   = useState("1")
  const [sent,     setSent]     = useState(false)

  const nights    = calcNights(checkIn, checkOut)
  const totalPrice = nights * pricePerNight

  // Prevent body scroll while modal is open
  useEffect(() => {
    document.body.style.overflow = "hidden"
    return () => { document.body.style.overflow = "" }
  }, [])

  // Close on Escape key
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose() }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [onClose])

  // Today's date in YYYY-MM-DD for min attribute
  const today = new Date().toISOString().split("T")[0]

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (nights <= 0) return

    // Build the WhatsApp message
    const msg = [
      `🏨 *Booking Request – The Nakshatra Lodge*`,
      ``,
      `*Room:* ${roomName}`,
      `*Guest Name:* ${name}`,
      `*Phone:* ${phone}`,
      `*Check-in:* ${formatDate(checkIn)}`,
      `*Check-out:* ${formatDate(checkOut)}`,
      `*Nights:* ${nights}`,
      `*Guests:* ${guests}`,
      ``,
      `*Rate:* ${priceLabel} / night`,
      `*Estimated Total:* ₹${totalPrice.toLocaleString("en-IN")}`,
      ``,
      `Please confirm availability. Thank you!`,
    ].join("\n")

    // Copy message to clipboard as backup
    navigator.clipboard?.writeText(msg).catch(() => {})

    // Detect mobile vs desktop
    const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent)

    // Use whatsapp:// deep link for mobile, web.whatsapp.com for desktop
    const url = isMobile
      ? `whatsapp://send?phone=${OWNER_WHATSAPP}&text=${encodeURIComponent(msg)}`
      : `https://web.whatsapp.com/send?phone=${OWNER_WHATSAPP}&text=${encodeURIComponent(msg)}`

    window.open(url, "_blank")
    setSent(true)
  }

  return (
    <div className="booking-modal-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label="Book a room">
      <div className="booking-modal" onClick={(e) => e.stopPropagation()}>

        {/* Header */}
        <div className="booking-modal__header">
          <div>
            <div className="booking-modal__tag">Book via WhatsApp</div>
            <h2 className="booking-modal__title">{roomName}</h2>
          </div>
          <button className="booking-modal__close" onClick={onClose} aria-label="Close">
            <X size={20} />
          </button>
        </div>

        {sent ? (
          /* ── Sent state ── */
          <div className="booking-modal__sent">
            <MessageCircle size={44} color="#25D366" />
            <h3 style={{ fontFamily: "'Playfair Display',Georgia,serif", fontSize: "1.2rem", fontWeight: 600, color: "#1C1C1E", margin: "0.75rem 0 0.4rem" }}>
              Request Sent on WhatsApp!
            </h3>
            <p style={{ color: "#6B6B70", fontSize: "0.9rem", lineHeight: 1.6, maxWidth: "320px", textAlign: "center" }}>
              Your booking request has been sent to the owner. You will receive a
              confirmation message on WhatsApp once the owner approves your booking.
            </p>
            <div className="booking-modal__pending-badge">
              <Info size={13} /> Pending owner confirmation
            </div>
            <button className="btn btn-gold" style={{ marginTop: "1.25rem" }} onClick={onClose}>
              Close
            </button>
          </div>
        ) : (
          /* ── Form ── */
          <form className="booking-modal__form" onSubmit={handleSubmit} noValidate>

            {/* Notice */}
            <div className="booking-modal__notice">
              <Info size={14} />
              Booking is confirmed only after the owner approves via WhatsApp.
            </div>

            {/* Name + Phone */}
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="bm-name" className="form-label">
                  Full Name <span className="form-required">*</span>
                </label>
                <input
                  id="bm-name" type="text" required
                  className="form-input"
                  placeholder="Your name"
                  value={name} onChange={(e) => setName(e.target.value)}
                />
              </div>
              <div className="form-group">
                <label htmlFor="bm-phone" className="form-label">
                  Phone <span className="form-required">*</span>
                </label>
                <input
                  id="bm-phone" type="tel" required
                  className="form-input"
                  placeholder="+91 98765 43210"
                  value={phone} onChange={(e) => setPhone(e.target.value)}
                />
              </div>
            </div>

            {/* Dates */}
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="bm-checkin" className="form-label">
                  Check-in <span className="form-required">*</span>
                </label>
                <input
                  id="bm-checkin" type="date" required
                  className="form-input"
                  min={today}
                  value={checkIn}
                  onChange={(e) => {
                    setCheckIn(e.target.value)
                    if (checkOut && e.target.value >= checkOut) setCheckOut("")
                  }}
                />
              </div>
              <div className="form-group">
                <label htmlFor="bm-checkout" className="form-label">
                  Check-out <span className="form-required">*</span>
                </label>
                <input
                  id="bm-checkout" type="date" required
                  className="form-input"
                  min={checkIn || today}
                  value={checkOut}
                  onChange={(e) => setCheckOut(e.target.value)}
                />
              </div>
            </div>

            {/* Guests */}
            <div className="form-group">
              <label htmlFor="bm-guests" className="form-label">Number of Guests</label>
              <select id="bm-guests" className="form-input" value={guests} onChange={(e) => setGuests(e.target.value)}>
                <option value="1">1 Guest</option>
                <option value="2">2 Guests</option>
                <option value="3">3 Guests</option>
              </select>
            </div>

            {/* Price summary */}
            <div className="booking-modal__summary">
              <div className="booking-modal__summary-row">
                <span>Rate per night</span>
                <span>{priceLabel}</span>
              </div>
              <div className="booking-modal__summary-row">
                <span>Nights</span>
                <span>{nights > 0 ? nights : "—"}</span>
              </div>
              <div className="booking-modal__summary-row booking-modal__summary-row--total">
                <span>Estimated Total</span>
                <span>
                  {nights > 0
                    ? `₹${totalPrice.toLocaleString("en-IN")}`
                    : "—"}
                </span>
              </div>
            </div>

            {nights === 0 && checkIn && checkOut && (
              <p style={{ color: "#c0392b", fontSize: "0.8rem", marginTop: "-0.5rem" }}>
                Check-out must be after check-in.
              </p>
            )}

            <button
              type="submit"
              className="btn btn-whatsapp"
              disabled={!name || !phone || nights <= 0}
              style={{ width: "100%", justifyContent: "center", gap: "0.6rem", marginTop: "0.25rem" }}
            >
              <MessageCircle size={18} />
              Send Booking Request on WhatsApp
            </button>

            <p style={{ textAlign: "center", fontSize: "0.75rem", color: "#6B6B70", marginTop: "0.5rem" }}>
              This will open WhatsApp on your device
            </p>
          </form>
        )}
      </div>
    </div>
  )
}

