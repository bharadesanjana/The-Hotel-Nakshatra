"use client"

import { useState } from "react"
import { Phone, Mail, MapPin, Send, CheckCircle } from "lucide-react"

export default function ContactPage() {
  const [sent, setSent] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <>
      {/* ── Page Hero ─────────────────────────────────────────── */}
      <section className="page-hero">
        <div className="section-container">
          <span className="page-hero__eyebrow">Get In Touch</span>
          <h1 className="page-hero__title">Contact Us</h1>
          <p className="page-hero__desc">
            Have a question, need a booking, or want to know more? We're always
            here to help — reach out via any channel below.
          </p>
        </div>
      </section>

      {/* ── Main Content ─────────────────────────────────────── */}
      <section className="page-section">
        <div className="section-container">
          <div className="contact-page-grid">

            {/* LEFT – Contact Form */}
            <div>
              <h2 className="inner-section-title">Send Us a Message</h2>

              {sent ? (
                <div className="form-success">
                  <CheckCircle size={36} color="#C9A84C" />
                  <h3 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: "1.25rem", fontWeight: 600, color: "#1C1C1E", margin: "0.75rem 0 0.5rem" }}>
                    Message Sent!
                  </h3>
                  <p style={{ color: "#6B6B70", fontSize: "0.95rem" }}>
                    Thank you for contacting The Nakshatra Lodge. We’ll get back to you
                    within 24 hours.
                  </p>
                  <button className="btn btn-gold" style={{ marginTop: "1.25rem" }} onClick={() => setSent(false)}>
                    Send Another
                  </button>
                </div>
              ) : (
                <form className="contact-form" onSubmit={handleSubmit} noValidate>
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="name" className="form-label">
                        Full Name <span className="form-required">*</span>
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        className="form-input"
                        placeholder="Your full name"
                        autoComplete="name"
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="phone" className="form-label">
                        Phone <span className="form-required">*</span>
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        required
                        className="form-input"
                        placeholder="+91 98765 43210"
                        autoComplete="tel"
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="email" className="form-label">
                      Email Address <span className="form-required">*</span>
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      className="form-input"
                      placeholder="your.email@example.com"
                      autoComplete="email"
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="subject" className="form-label">
                      Subject
                    </label>
                    <select id="subject" name="subject" className="form-input">
                      <option value="">Select a topic…</option>
                      <option value="booking">Room Booking</option>
                      <option value="rates">Room Rates</option>
                      <option value="directions">Directions &amp; Location</option>
                      <option value="other">Other Inquiry</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label htmlFor="message" className="form-label">
                      Message <span className="form-required">*</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      required
                      className="form-input form-textarea"
                      placeholder="How can we help you?"
                    />
                  </div>

                  <p className="form-note">
                    <span className="form-required">*</span> required fields
                  </p>

                  <button type="submit" className="btn btn-gold" style={{ gap: "0.5rem" }}>
                    <Send size={16} /> Send Message
                  </button>
                </form>
              )}
            </div>

            {/* RIGHT – Contact Info + Map */}
            <div>
              <h2 className="inner-section-title">How to Reach Us</h2>

              <div className="contact-info-list">
                <div className="contact-info-card">
                  <div className="contact-info-card__icon"><Phone size={20} /></div>
                  <div>
                    <div className="contact-info-card__label">Phone</div>
                    <a href="tel:7019466169" className="contact-info-card__value">
                      +91 7019466169
                    </a>
                  </div>
                </div>

                <div className="contact-info-card">
                  <div className="contact-info-card__icon"><Mail size={20} /></div>
                  <div>
                    <div className="contact-info-card__label">Email</div>
                    <a href="mailto:nakshatralodgehpt@gmail.com" className="contact-info-card__value" style={{ wordBreak: "break-all" }}>
                      nakshatralodgehpt@gmail.com
                    </a>
                  </div>
                </div>

                <div className="contact-info-card">
                  <div className="contact-info-card__icon"><MapPin size={20} /></div>
                  <div>
                    <div className="contact-info-card__label">Address</div>
                    <div className="contact-info-card__value">
                      Beside Axis Bank, Near More Super Market,<br />
                      College Road, Basaveshwara Extension,<br />
                      Hosapete, Karnataka 583201
                    </div>
                  </div>
                </div>
              </div>

              {/* Map */}
              <div className="contact-map-wrap">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3849.3730598503845!2d76.380041!3d15.2748178!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bb9d5001ccf2303%3A0xc6e2f8caf5fd757!2sThe%20Nakshatra%20Lodge!5e0!3m2!1sen!2sin!4v1712903975123!5m2!1sen!2sin"
                  width="100%"
                  height="280"
                  style={{ border: 0, display: "block" }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="The Nakshatra Lodge on Google Maps"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

