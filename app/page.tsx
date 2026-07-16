import Link from "next/link"
import { MapPin, Phone, Mail, Droplets, Car, Tv, Shield } from "lucide-react"

/* ──────────────────────────────────────────────
   HOME PAGE  –  The Nakshatra Lodge
   ────────────────────────────────────────────── */
export default function Home() {
  return (
    <>
      {/* ══════════ HERO ══════════ */}
      <section className="hero" aria-label="Hotel hero banner">
        <div className="hero__bg" />
        <div className="hero__overlay" />

        <div className="hero__content">
          <span className="hero__eyebrow">Welcome to Hosapete</span>

          <h1 className="hero__title">
            A Comfortable Stay
            <em> Near Hampi</em>
          </h1>

          <p className="hero__subtitle">
            The Nakshatra Lodge — a clean, affordable lodge in Hosapete,
            close to Hampi's UNESCO heritage wonders.
          </p>

          <div className="hero__cta-group">
            <Link href="/rooms" className="btn btn-gold">
              Explore Rooms
            </Link>
            <Link href="https://www.asiatech.in/booking_engine/index3.php?token=MzgzOQ==" className="btn btn-outline">
              Contact Us
            </Link>
          </div>

          {/* Stats bar */}
          <div className="hero__badges">
            <div className="hero__badge">
              <div className="hero__badge-value">3+</div>
              <div className="hero__badge-label">Room Categories</div>
            </div>

            <div className="hero__badge">
              <div className="hero__badge-value">24/7</div>
              <div className="hero__badge-label">Front Desk</div>
            </div>
            <div className="hero__badge">
              <div className="hero__badge-value">2km</div>
              <div className="hero__badge-label">From Hampi</div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════ TRUST BAR ══════════ */}
      <section style={{ background: "#fff", borderBottom: "1px solid #E5DDD0" }}>
        <div className="section-container">
          <div className="trust-bar">
            <div className="trust-item">
              <div className="trust-item__icon"><Droplets size={22} /></div>
              <div className="trust-item__title">Hot Water</div>
              <div className="trust-item__desc">24/7 in all rooms</div>
            </div>
            <div className="trust-item">
              <div className="trust-item__icon"><Car size={22} /></div>
              <div className="trust-item__title">Parking</div>
              <div className="trust-item__desc">Available on premises</div>
            </div>
            <div className="trust-item">
              <div className="trust-item__icon"><Tv size={22} /></div>
              <div className="trust-item__title">Television</div>
              <div className="trust-item__desc">Cable TV in every room</div>
            </div>
            <div className="trust-item">
              <div className="trust-item__icon"><Shield size={22} /></div>
              <div className="trust-item__title">Clean Rooms</div>
              <div className="trust-item__desc">Daily deep-cleaning</div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════ FEATURED ROOMS ══════════ */}
      <section className="page-section">
        <div className="section-container">
          <div className="section-header">
            <span className="section-header__eyebrow">Accommodation</span>
            <h2 className="section-header__title">Our Featured Rooms</h2>
            <div className="section-header__divider" />
            <p className="section-header__desc">
              Choose from our thoughtfully designed rooms — each offering a
              perfect blend of comfort, cleanliness, and value.
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: "1.75rem",
            }}
          >
            {/* Budget Room */}
            <article className="card animate-fade-up">
              <div className="card__image">
                <img src="/images/budget-room1.jpeg" alt="Budget Room at The Nakshatra Lodge" loading="lazy" />
                <span className="card__badge">Best Value</span>
              </div>
              <div className="card__body">
                <h3 className="card__title">Budget Room</h3>
                <p className="card__desc">
                  Comfortable stay with essential amenities at an unbeatable
                  price. Perfect for solo travellers and business guests.
                </p>
                <div className="card__footer">
                  <div className="card__price">
                    From <span>₹800</span>/night
                  </div>
                  <Link href="/rooms/budget" className="btn btn-outline-dark" style={{ padding: "0.5rem 1.1rem", fontSize: "0.8rem" }}>
                    View Details
                  </Link>
                </div>
              </div>
            </article>

            {/* Deluxe Non AC */}
            <article className="card animate-fade-up animate-fade-up-delay-1">
              <div className="card__image">
                <img src="/images/deluxe-room.jpeg" alt="Deluxe Non AC Room at The Nakshatra Lodge" loading="lazy" />
                <span className="card__badge">Popular</span>
              </div>
              <div className="card__body">
                <h3 className="card__title">Deluxe Non AC Room</h3>
                <p className="card__desc">
                  Spacious room with comfortable furnishings and modern amenities.
                  Ideal for couples and families exploring the region.
                </p>
                <div className="card__footer">
                  <div className="card__price">
                    From <span>₹1,200</span>/night
                  </div>
                  <Link href="/rooms/deluxe-non-ac" className="btn btn-outline-dark" style={{ padding: "0.5rem 1.1rem", fontSize: "0.8rem" }}>
                    View Details
                  </Link>
                </div>
              </div>
            </article>

            {/* Deluxe 3-Bed */}
            <article className="card animate-fade-up animate-fade-up-delay-2">
              <div className="card__image">
                <img src="/images/triple-bed-room1.jpeg" alt="Deluxe Non AC 3-Bed Room at The Nakshatra Lodge" loading="lazy" />
                <span className="card__badge">Family Choice</span>
              </div>
              <div className="card__body">
                <h3 className="card__title">Deluxe Non AC 3-Bed Room</h3>
                <p className="card__desc">
                  Perfect for families or groups. Three comfortable beds in a
                  generously-sized room with all essential facilities.
                </p>
                <div className="card__footer">
                  <div className="card__price">
                    From <span>₹1,800</span>/night
                  </div>
                  <Link href="/rooms/deluxe-non-ac-3-bed" className="btn btn-outline-dark" style={{ padding: "0.5rem 1.1rem", fontSize: "0.8rem" }}>
                    View Details
                  </Link>
                </div>
              </div>
            </article>
          </div>

          <div style={{ textAlign: "center", marginTop: "2.5rem" }}>
            <Link href="/rooms" className="btn btn-gold">
              View All Rooms
            </Link>
          </div>
        </div>
      </section>

      {/* ══════════ NEARBY ATTRACTIONS ══════════ */}
      <section className="page-section page-section--alt">
        <div className="section-container">
          <div className="section-header">
            <span className="section-header__eyebrow">Explore</span>
            <h2 className="section-header__title">Nearby Attractions</h2>
            <div className="section-header__divider" />
            <p className="section-header__desc">
              Hosapete is the gateway to Hampi — a UNESCO World Heritage Site.
              Step outside and discover centuries of history.
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
              gap: "1.25rem",
            }}
          >
            {[
              {
                src: "/images/chitradurga.jpg",
                alt: "Chitradurga Fort",
                name: "Chitradurga Fort",
                desc: "The magnificent \"Kallina Kote\" — Palace of Stone, built by Tipu Sultan.",
              },
              {
                src: "/images/virupaksha-temple.jpg",
                alt: "Virupaksha Temple",
                name: "Virupaksha Temple",
                desc: "A UNESCO World Heritage landmark dating back to the 7th century.",
              },
              {
                src: "/images/vittala-temple.jpg",
                alt: "Vittala Temple",
                name: "Vittala Temple",
                desc: "Architectural magnificence, famous for its stunning musical pillars.",
              },
              {
                src: "/images/tungabhadra-river.jpg",
                alt: "Tungabhadra River",
                name: "Tungabhadra River",
                desc: "Scenic river views and traditional coracle boat rides.",
              },
            ].map((item) => (
              <Link href="/explore" key={item.name} style={{ textDecoration: "none" }}>
                <div className="attract-card">
                  <img src={item.src} alt={item.alt} loading="lazy" />
                  <div className="attract-card__overlay">
                    <h3 className="attract-card__title">{item.name}</h3>
                    <p className="attract-card__desc">{item.desc}</p>
                    <span
                      style={{
                        fontSize: "0.75rem",
                        fontWeight: 600,
                        color: "#E4C472",
                        letterSpacing: "0.08em",
                      }}
                    >
                      Learn More →
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ GALLERY PREVIEW ══════════ */}
      <section className="page-section">
        <div className="section-container">
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-end",
              marginBottom: "2rem",
              flexWrap: "wrap",
              gap: "1rem",
            }}
          >
            <div>
              <span className="section-header__eyebrow" style={{ display: "block", textAlign: "left", marginBottom: "0.5rem" }}>
                Gallery
              </span>
              <h2
                className="section-header__title"
                style={{ textAlign: "left", fontSize: "clamp(1.5rem, 3vw, 2.25rem)", marginBottom: 0 }}
              >
                A Glimpse of The Nakshatra Lodge
              </h2>
            </div>
            <Link href="/gallery" className="btn btn-outline-dark" style={{ padding: "0.55rem 1.25rem", fontSize: "0.85rem" }}>
              View All Photos →
            </Link>
          </div>

          <div className="gallery-grid">
            {[
              { src: "/images/budget-room1.jpeg",      alt: "Budget Room" },
              { src: "/images/deluxe-room.jpeg",       alt: "Deluxe Room" },
              { src: "/images/triple-bed-room1.jpeg",  alt: "Triple Bed Room" },
              { src: "/images/front-view.jpeg",        alt: "Hotel Front View" },
            ].map((img) => (
              <div className="gallery-grid__item" key={img.alt}>
                <img src={img.src} alt={img.alt} loading="lazy" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ CONTACT / MAP ══════════ */}
      <section className="page-section page-section--alt">
        <div className="section-container">
          <div className="section-header">
            <span className="section-header__eyebrow">Get In Touch</span>
            <h2 className="section-header__title">Find Us &amp; Contact</h2>
            <div className="section-header__divider" />
          </div>

          <div className="contact-grid">
            {/* Contact info */}
            <div>
              <p
                style={{
                  color: "var(--muted)",
                  marginBottom: "1.75rem",
                  lineHeight: 1.7,
                }}
              >
                Have questions or ready to book your stay? Reach out to us directly
                or use our online booking system. We're always happy to help.
              </p>

              <div style={{ display: "flex", flexDirection: "column", gap: "1rem", marginBottom: "2rem" }}>
                <div className="contact-card">
                  <div className="contact-card__icon">
                    <Phone size={20} />
                  </div>
                  <div>
                    <div className="contact-card__label">Phone</div>
                    <a href="tel:7019466169" className="contact-card__value" style={{ textDecoration: "none", color: "inherit" }}>
                      +91 7019466169
                    </a>
                  </div>
                </div>

                <div className="contact-card">
                  <div className="contact-card__icon">
                    <Mail size={20} />
                  </div>
                  <div>
                    <div className="contact-card__label">Email</div>
                    <a href="mailto:nakshatralodgehpt@gmail.com" className="contact-card__value" style={{ textDecoration: "none", color: "inherit", wordBreak: "break-all" }}>
                      nakshatralodgehpt@gmail.com
                    </a>
                  </div>
                </div>

                <div className="contact-card">
                  <div className="contact-card__icon">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <div className="contact-card__label">Address</div>
                    <div className="contact-card__value">
                      Beside Axis Bank, Near More Super Market, College Road, Basaveshwara Extension,
                      Hosapete, Karnataka 583201
                    </div>
                  </div>
                </div>
              </div>

              <Link href="https://www.asiatech.in/booking_engine/index3.php?token=MzgzOQ==" className="btn btn-gold">
                Send a Message
              </Link>
            </div>

            {/* Map */}
            <div style={{ borderRadius: "14px", overflow: "hidden", boxShadow: "0 8px 32px rgba(0,0,0,0.1)", minHeight: "380px" }}>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3849.3730598503845!2d76.380041!3d15.2748178!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bb9d5001ccf2303%3A0xc6e2f8caf5fd757!2sThe%20Nakshatra%20Lodge!5e0!3m2!1sen!2sin!4v1712903975123!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0, display: "block", minHeight: "380px" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="The Nakshatra Lodge location on Google Maps"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ══════════ BOOKING CTA BANNER ══════════ */}
      <section
        style={{
          background: "linear-gradient(135deg, #1C1C1E 0%, #2a2a2c 40%, #1C1C1E 100%)",
          padding: "4rem 0",
          textAlign: "center",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Decorative gold glow orbs */}
        <div style={{ position: "absolute", top: "-60px", left: "10%", width: "300px", height: "300px", borderRadius: "50%", background: "radial-gradient(circle, rgba(201,168,76,0.15) 0%, transparent 70%)", pointerEvents: "none" }} />
        <div style={{ position: "absolute", bottom: "-60px", right: "10%", width: "300px", height: "300px", borderRadius: "50%", background: "radial-gradient(circle, rgba(201,168,76,0.12) 0%, transparent 70%)", pointerEvents: "none" }} />

        <div className="section-container" style={{ position: "relative", zIndex: 1 }}>
          <span style={{ display: "inline-block", fontSize: "0.7rem", fontWeight: 700, letterSpacing: "0.25em", textTransform: "uppercase", color: "#E4C472", marginBottom: "1rem" }}>
            Limited Rooms Available
          </span>
          <h2
            style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              fontSize: "clamp(1.9rem, 5vw, 3rem)",
              fontWeight: 700,
              color: "#fff",
              marginBottom: "1rem",
              lineHeight: 1.15,
            }}
          >
            Ready for a Comfortable Stay<br />
            <em style={{ color: "#E4C472" }}>Near Hampi?</em>
          </h2>
          <p style={{ color: "rgba(255,255,255,0.65)", fontSize: "1.05rem", marginBottom: "2.25rem", maxWidth: "480px", margin: "0 auto 2.25rem", lineHeight: 1.7 }}>
            Call us directly or send a message — we'll confirm your room instantly.
          </p>

          <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap", alignItems: "center" }}>
            <Link
              href="https://www.asiatech.in/booking_engine/index3.php?token=MzgzOQ=="
              className="btn btn-gold"
              style={{
                fontSize: "1.1rem",
                fontWeight: 700,
                padding: "1rem 2.5rem",
                borderRadius: "50px",
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                boxShadow: "0 0 0 4px rgba(201,168,76,0.2), 0 8px 32px rgba(201,168,76,0.5)",
              }}
            >
              📅 Book Your Room Now
            </Link>
            <a
              href="tel:7019466169"
              className="cta-call-btn"
            >
              📞 +91 7019466169
            </a>
          </div>
        </div>
      </section>
    </>
  )
}

