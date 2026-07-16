export const metadata = {
  title: "Explore Hosapete & Hampi – The Nakshatra Lodge",
  description:
    "Discover the top tourist attractions near The Nakshatra Lodge — Hampi’s UNESCO ruins, Virupaksha Temple, Vittala Temple, Chitradurga Fort, and the Tungabhadra River.",
}

const attractions = [
  {
    image:   "/images/virupaksha-temple.jpg",
    alt:     "Virupaksha Temple, Hampi",
    name:    "Virupaksha Temple",
    tag:     "UNESCO Heritage",
    tagColor:"#C9A84C",
    distance:"~2 km from hotel",
    desc:    "One of the World Heritage Centres declared by UNESCO. The temple contains carvings dating back to the 8th and 9th centuries, built around the 7th century with many enhancements during the Chalukya and Hoysala periods. The gopuram rises about fifty metres above the ground and its fifty-six musical pillars produce different sounds when struck.",
  },
  {
    image:   "/images/vittala-temple.jpg",
    alt:     "Vittala Temple, Hampi",
    name:    "Vittala Temple",
    tag:     "Architectural Wonder",
    tagColor:"#7C6F4A",
    distance:"~4 km from hotel",
    desc:    "An architectural magnificence located in Hampi, very close to Hospet. The temple is famous for its musical pillars and unmatched craftsmanship. It is one of the largest and most celebrated examples of Vijayanagara temple architecture, drawing scholars and travellers from around the world.",
  },
  {
    image:   "/images/chitradurga.jpg",
    alt:     "Chitradurga Fort",
    name:    "Chitradurga Fort",
    tag:     "Historic Fort",
    tagColor:"#5A7A5A",
    distance:"~100 km from hotel",
    desc:    "Also known as \"Kallina Kote\" (Palace of Stone), built by Tipu Sultan. The marvellous structure contains seven big walls with gates. The fort contains around 19 temples, of which the famous Hidimbeshwara Temple is a highlight. Ingenious interconnecting tanks ensured the fort had water even in summer — a feat of ancient engineering.",
  },
  {
    image:   "/images/tungabhadra-river.jpg",
    alt:     "Tungabhadra River",
    name:    "Tungabhadra River",
    tag:     "Natural Beauty",
    tagColor:"#4A7A8A",
    distance:"~3 km from hotel",
    desc:    "The city of Hospet is situated on the banks of the Tungabhadra River. The Tungabhadra Dam attracts tourists from far and wide and is counted among the most important dams in Karnataka. Visitors can enjoy scenic coracle boat rides on the river and watch the sun set over the ancient ruins of Hampi reflected in its waters.",
  },
]

export default function ExplorePage() {
  return (
    <>
      {/* ── Page Hero ─────────────────────────────────────────── */}
      <section className="page-hero">
        <div className="section-container">
          <span className="page-hero__eyebrow">Discover</span>
          <h1 className="page-hero__title">Explore Hosapete &amp; Hampi</h1>
          <p className="page-hero__desc">
            Step outside The Nakshatra Lodge and discover centuries of history,
            breathtaking architecture, and the timeless beauty of Karnataka's
            most celebrated heritage region.
          </p>
        </div>
      </section>

      {/* ── Attractions ──────────────────────────────────────── */}
      <section className="page-section">
        <div className="section-container">
          {attractions.map((attr, i) => (
            <div
              key={attr.name}
              className="explore-attraction"
              style={{ flexDirection: i % 2 === 0 ? "row" : "row-reverse" }}
            >
              {/* Image */}
              <div className="explore-attraction__image-wrap">
                <img src={attr.image} alt={attr.alt} loading="lazy" />
                <div className="explore-attraction__distance">
                  <span style={{ fontSize: "0.75rem", color: "#6B6B70" }}>📍</span>
                  {attr.distance}
                </div>
              </div>

              {/* Text */}
              <div className="explore-attraction__body">
                <span
                  className="explore-attraction__tag"
                  style={{ background: attr.tagColor + "18", color: attr.tagColor, borderColor: attr.tagColor + "44" }}
                >
                  {attr.tag}
                </span>
                <h2 className="explore-attraction__title">{attr.name}</h2>
                <p className="explore-attraction__desc">{attr.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA Banner ───────────────────────────────────────── */}
      <section className="page-section page-section--alt">
        <div className="section-container" style={{ textAlign: "center" }}>
          <span className="section-header__eyebrow">Base Camp</span>
          <h2 className="section-header__title" style={{ marginBottom: "1rem" }}>
            Stay at The Nakshatra Lodge — Explore Everything
          </h2>
          <div className="section-header__divider" style={{ margin: "0 auto 1.25rem" }} />
          <p style={{ color: "#6B6B70", maxWidth: "520px", margin: "0 auto 2rem", lineHeight: 1.7 }}>
            Our hotel is the ideal base to explore Hampi, Chitradurga, and the
            Tungabhadra region. Book your stay and let us help plan your
            heritage adventure.
          </p>
          <a href="https://www.asiatech.in/booking_engine/index3.php?token=MzgzOQ==" className="btn btn-gold">
            Book Your Stay
          </a>
        </div>
      </section>
    </>
  )
}

