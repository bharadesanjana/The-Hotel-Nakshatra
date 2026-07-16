import { Award, Heart, Users, MapPin } from "lucide-react"

export const metadata = {
  title: "About Us – The Nakshatra Lodge",
  description:
    "Learn about The Nakshatra Lodge in Hosapete — our story, values, and commitment to delivering exceptional hospitality near the Hampi UNESCO heritage site.",
}

const highlights = [
  { icon: <Award size={22} />,  label: "Room Types",     value: "3" },
  { icon: <Users size={22} />,  label: "Guests Served",  value: "5,000+" },
  { icon: <Heart size={22} />,  label: "Guest Rating",   value: "4.8 / 5" },
  { icon: <MapPin size={22} />, label: "Distance Hampi", value: "~2 km"  },
]

export default function AboutPage() {
  return (
    <>
      {/* ── Page Hero ─────────────────────────────────────────── */}
      <section className="page-hero">
        <div className="section-container">
          <span className="page-hero__eyebrow">Our Story</span>
          <h1 className="page-hero__title">About The Nakshatra Lodge</h1>
          <p className="page-hero__desc">
            A welcoming retreat in the heart of Hosapete — where timeless
            hospitality meets modern comfort, just steps from the UNESCO World
            Heritage Site of Hampi.
          </p>
        </div>
      </section>

      {/* ── Stat Bar ─────────────────────────────────────────── */}
      <section style={{ background: "#FAF6EF", borderBottom: "1px solid #E5DDD0" }}>
        <div className="section-container">
          <div className="about-stats">
            {highlights.map((h) => (
              <div key={h.label} className="about-stat">
                <div className="about-stat__icon">{h.icon}</div>
                <div className="about-stat__value">{h.value}</div>
                <div className="about-stat__label">{h.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Main Story ───────────────────────────────────────── */}
      <section className="page-section">
        <div className="section-container">
          <div className="about-grid">

            {/* Image */}
            <div className="about-image-wrap">
              <img
                src="/images/about-us.jpg"
                alt="The Nakshatra Lodge building exterior"
                loading="lazy"
              />
              <div className="about-image-badge">
                <span style={{ fontSize: "1.5rem", fontWeight: 700, fontFamily: "'Playfair Display', Georgia, serif", color: "#9A6F1E", display: "block" }}>Hosapete</span>
                <span style={{ fontSize: "0.75rem", color: "#6B6B70", letterSpacing: "0.1em", textTransform: "uppercase" }}>Karnataka, India</span>
              </div>
            </div>

            {/* Text */}
            <div>
              <span className="section-header__eyebrow" style={{ textAlign: "left", display: "block", marginBottom: "0.5rem" }}>
                Who We Are
              </span>
              <h2 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: "clamp(1.6rem, 3.5vw, 2.25rem)", fontWeight: 700, color: "#1C1C1E", marginBottom: "1.5rem", lineHeight: 1.2 }}>
                Hospitality Rooted in Heritage
              </h2>

              <p className="about-body-text">
                The Nakshatra Lodge is a simple, clean lodge that reflects the warmth
                and hospitality of Hosapete. We focus on giving guests a comfortable,
                no-fuss place to rest after a day of exploring Hampi.
              </p>
              <p className="about-body-text">
                The concept of intuitive, anticipatory service makes the guest experience
                unalloyed. We welcome hospitality to guests coming from all around the
                world, focused on delivering high quality, best value, and superior
                customer service for an ultimate and intimate travelling experience.
              </p>
              <p className="about-body-text">
                The Nakshatra Lodge is a budget lodge — straightforward, clean,
                and honest. We provide the essentials: a comfortable bed, hot water,
                a private bathroom, and a TV. Nothing more, nothing less — at a price
                that makes Hampi accessible to everyone.
              </p>

              {/* Value tags */}
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.6rem", marginTop: "1.75rem" }}>
                {["Honest Pricing", "Clean Rooms", "24/7 Service", "Heritage Location", "Family Friendly"].map((tag) => (
                  <span key={tag} className="amenity-chip">
                    <span className="amenity-chip__dot" />{tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Promise Section ───────────────────────────────────── */}
      <section className="page-section page-section--alt">
        <div className="section-container">
          <div className="section-header">
            <span className="section-header__eyebrow">Our Promise</span>
            <h2 className="section-header__title">What Sets Us Apart</h2>
            <div className="section-header__divider" />
          </div>

          <div className="promise-grid">
            {[
              { title: "Immaculate Cleanliness",   desc: "Every room is deep-cleaned and sanitised before each stay, because your comfort starts the moment you walk in." },
              { title: "Transparent Pricing",       desc: "No hidden charges. The rate you see is the rate you pay — inclusive of all applicable taxes." },
              { title: "Warm Local Service",         desc: "Our staff are Hosapete locals who love sharing tips on Hampi, the best food spots, and hidden gems nearby." },
              { title: "Gateway to Hampi",           desc: "Positioned just ~2 km from Hampi's UNESCO heritage ruins, we're the most convenient base for heritage exploration." },
            ].map((p) => (
              <div key={p.title} className="promise-card">
                <div className="promise-card__dot" />
                <h3 className="promise-card__title">{p.title}</h3>
                <p className="promise-card__desc">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

