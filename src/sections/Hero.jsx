import { useState, useEffect, useRef } from "react";

// ── Slide data ────────────────────────────────────────────────────────────────
const SLIDES = [
  {
    id:         0,
    label:      "01 — Pålitelig & Sikker",
    heading:    "VI NYTER STOR TILLIT BLANT VÅRE KUNDER OG KAN VISE TIL GODE REFERANSER FRA TIDLIGERE ARBEID",
    subheading: "Pålitelig og sikker maskinentreprenør!",
    bg:         "/assets/hero1.png",
    nobg:       "/assets/hero1nobg1.png",
  },
  {
    id:         1,
    label:      "02 — Ditt Naturlige Valg",
    heading:    "VI SKAL VÆRE DITT NATURLIGE VALG FOR Å DEKKE ETTERSPØRSELEN ETTER EN MASKINENTREPRENØR",
    subheading: "Maskinentreprenør i Møre og Romsdal",
    bg:         "/assets/hero2.jpg",
    nobg:       "/assets/hero2nobg2.png",
  },
];

// ── Icons ─────────────────────────────────────────────────────────────────────
const ArrowIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="5" y1="12" x2="19" y2="12"/>
    <polyline points="12 5 19 12 12 19"/>
  </svg>
);
const GridIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/>
    <rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/>
  </svg>
);

const STAT_DATA = [
  // { number: "15+",  label: "År med erfaring" },
  // { number: "100%", label: "Kvalitetsgaranti" },
];

function StatChip({ number, label, index }) {
  return (
    <div style={{
      display: "flex", alignItems: "center", gap: "10px",
      padding: "10px 18px", borderRadius: "12px",
      background: "var(--bg-card)", border: "1px solid var(--border)",
      boxShadow: "var(--shadow-md)", whiteSpace: "nowrap",
      animation: `fadeInUp 0.6s ease ${0.7 + index * 0.15}s both`,
    }}>
      <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 900, fontSize: "1.45rem", color: "var(--accent)", lineHeight: 1 }}>
        {number}
      </span>
      <span style={{ fontSize: "0.73rem", fontWeight: 600, color: "var(--text-secondary)" }}>
        {label}
      </span>
    </div>
  );
}

// ════════════════════════════════════════════════════════════════════════════
// SLIDE LAYER — bg + nobg in one shared container
//
// Both images use IDENTICAL positioning (inset:0, w:100%, h:100%,
// objectFit:cover, objectPosition:center top) so they are always
// 1:1 aligned — zoom, viewport, and browser don't matter.
//
// Hover: bg blurs, nobg pops. Dark mode: golden headlight glow on nobg.
// ════════════════════════════════════════════════════════════════════════════
function SlideLayer({ slide, active, hovered, darkMode }) {
  return (
    <div
      style={{
        position:   "absolute",
        inset:      0,
        opacity:    active ? 1 : 0,
        transition: "opacity 0.8s ease",
        zIndex:     0,
      }}
    >
      {/* ── BG image ── */}
      <img
        src={slide.bg}
        alt=""
        style={{
          position:       "absolute",
          inset:          0,
          width:          "100%",
          height:         "100%",
          objectFit:      "cover",
          objectPosition: "center top",
          display:        "block",
          // Blurs when hovered — nobg subject is highlighted
          filter:    hovered
            ? "blur(6px) brightness(0.6) saturate(0.7)"
            : "blur(0px) brightness(1) saturate(1)",
          transform: hovered ? "scale(1.04)" : "scale(1.0)",
          transition: "filter 0.5s ease, transform 0.6s ease",
          userSelect: "none",
          pointerEvents: "none",
        }}
      />

      {/* ── NOBG image — EXACT same objectFit + objectPosition as bg ──
          This is the key to zoom-proof alignment:
          Both images map to identical pixel coordinates because they share
          the same container size, objectFit, and objectPosition.
          The nobg is just the bg with the background removed.
      ── */}
      <img
        src={slide.nobg}
        alt=""
        className="hero-nobg-img"
        style={{
          position:       "absolute",
          inset:          0,
          width:          "100%",
          height:         "100%",
          objectFit:      "cover",        // ← must match bg exactly
          objectPosition: "center top",   // ← must match bg exactly
          display:        "block",
          zIndex:         2,
          // Idle float animation
          animation:  hovered ? "none" : "heroFloat 5s ease-in-out infinite",
          // On hover: pop up slightly
          transform:  hovered ? "translateY(-14px) scale(1.03)" : "translateY(0px) scale(1)",
          transition: "transform 0.5s cubic-bezier(0.34,1.56,0.64,1), filter 0.5s ease",
          userSelect: "none",
          pointerEvents: "none",
          // Dark mode: golden headlight glow
          // Hover: sharp pop shadow
          // Idle: soft ground shadow
          filter: darkMode
            ? "drop-shadow(0 0 22px rgba(255,210,50,0.75)) drop-shadow(0 0 60px rgba(255,160,20,0.40)) brightness(1.08)"
            : hovered
              ? "drop-shadow(0 24px 48px rgba(0,0,0,0.6)) brightness(1.12)"
              : "drop-shadow(0 12px 32px rgba(0,0,0,0.25))",
        }}
      />
    </div>
  );
}

// ════════════════════════════════════════════════════════════════════════════
// HERO SECTION
// ════════════════════════════════════════════════════════════════════════════
export default function Hero({ darkMode }) {
  const [current,  setCurrent]  = useState(0);
  const [hovered,  setHovered]  = useState(false);
  const [scrollY,  setScrollY]  = useState(0);
  const sectionRef = useRef(null);

  useEffect(() => {
    const id = setInterval(() => setCurrent((p) => (p + 1) % SLIDES.length), 6000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const goTo     = (i) => { if (i !== current) setCurrent(i); };
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });

  const parallaxOffset = scrollY * 0.35;
  const contentOpacity = Math.max(0, 1 - scrollY / 500);

  return (
    <>
      <section
        id="hero"
        ref={sectionRef}
        style={{
          position:       "sticky",
          top:            0,
          minHeight:      "100vh",
          display:        "flex",
          flexDirection:  "column",
          justifyContent: "center",
          overflow:       "hidden",
          zIndex:         0,
        }}
      >

        {/* ═══════════════════════════════════════════════════════════════════
            LAYER 1 — Slide layers (bg + nobg as one unit per slide)
            Hover is detected here at the section level so the whole
            image area responds — not just part of it.
        ═══════════════════════════════════════════════════════════════════ */}
        <div
          style={{ position: "absolute", inset: 0, zIndex: 0 }}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
        >
          {SLIDES.map((s, i) => (
            <SlideLayer
              key={s.id}
              slide={s}
              active={i === current}
              hovered={hovered}
              darkMode={darkMode}
            />
          ))}
        </div>

        {/* ═══════════════════════════════════════════════════════════════════
            LAYER 2 — Directional gradient overlay
            Left side opaque (text readable), right side transparent (photo shows)
        ═══════════════════════════════════════════════════════════════════ */}
        <div
          aria-hidden="true"
          style={{
            position:      "absolute",
            inset:         0,
            zIndex:        3,
            background:    darkMode
              ? "linear-gradient(100deg, rgba(6,5,3,0.92) 0%, rgba(6,5,3,0.78) 38%, rgba(6,5,3,0.40) 62%, transparent 82%)"
              : "linear-gradient(100deg, rgba(245,243,238,0.94) 0%, rgba(245,243,238,0.80) 38%, rgba(245,243,238,0.35) 62%, transparent 82%)",
            transition:    "background 0.4s ease",
            pointerEvents: "none",
          }}
        />

        {/* Mobile full-tint overlay */}
        <div
          aria-hidden="true"
          className="mobile-overlay"
          style={{
            position:      "absolute",
            inset:         0,
            zIndex:        3,
            background:    darkMode ? "rgba(6,5,3,0.65)" : "rgba(245,243,238,0.70)",
            display:       "none",
            pointerEvents: "none",
          }}
        />

        {/* ═══════════════════════════════════════════════════════════════════
            LAYER 3 — Dark-mode warm headlight ambient glow
        ═══════════════════════════════════════════════════════════════════ */}
        {darkMode && (
          <div
            aria-hidden="true"
            style={{
              position:      "absolute",
              right:         0,
              bottom:        0,
              width:         "60%",
              height:        "70%",
              background:    "radial-gradient(ellipse at 75% 85%, rgba(255,200,40,0.22) 0%, transparent 65%)",
              filter:        "blur(32px)",
              zIndex:        2,
              pointerEvents: "none",
            }}
          />
        )}

        {/* ═══════════════════════════════════════════════════════════════════
            LAYER 4 — Subtle grid pattern
        ═══════════════════════════════════════════════════════════════════ */}
        <div className="hero-bg-pattern" style={{ zIndex: 3, opacity: 0.25, pointerEvents: "none" }} />

        {/* ═══════════════════════════════════════════════════════════════════
            LAYER 5 — Desktop stat chips (fixed top-right)
        ═══════════════════════════════════════════════════════════════════ */}
        <div
          className="stat-chips-desktop"
          style={{
            position:      "fixed",
            top:           "clamp(90px, 11vh, 120px)",
            right:         "clamp(16px, 3vw, 48px)",
            display:       "flex",
            flexDirection: "column",
            gap:           "10px",
            zIndex:        50,
            opacity:       contentOpacity,
            transition:    "opacity 0.1s linear",
            pointerEvents: contentOpacity < 0.1 ? "none" : "auto",
          }}
        >
          {STAT_DATA.map((s, i) => (
            <StatChip key={i} number={s.number} label={s.label} index={i} />
          ))}
        </div>

        {/* ═══════════════════════════════════════════════════════════════════
            LAYER 6 — Text content + parallax
        ═══════════════════════════════════════════════════════════════════ */}
        <div
          className="relative w-full max-w-7xl mx-auto px-6 lg:px-12"
          style={{
            zIndex:        5,
            paddingTop:    "clamp(108px, 15vh, 168px)",
            paddingBottom: "clamp(80px, 12vh, 120px)",
            transform:     `translateY(-${parallaxOffset}px)`,
            opacity:       contentOpacity,
            transition:    "none",
            pointerEvents: "none", // let hover pass through to the image layer
          }}
        >
          <div
            style={{
              maxWidth:      "clamp(280px, 50%, 580px)",
              animation:     "fadeInUp 0.6s ease 0.1s both",
              pointerEvents: "auto", // re-enable for buttons
            }}
          >
            {/* Badge */}
            <div className="hero-tagline-badge mb-6">
              <span className="accent-dot" />
              Maskinentreprenør · Møre og Romsdal
            </div>

            {/* Slide text — fixed height, zero reflow */}
            <div style={{ position: "relative", height: "clamp(160px, 25vw, 240px)", overflow: "hidden", marginBottom: "1.6rem" }}>
              {SLIDES.map((s, i) => {
                const on = i === current;
                return (
                  <div
                    key={s.id}
                    aria-hidden={!on}
                    style={{
                      position:      "absolute",
                      inset:         0,
                      opacity:       on ? 1 : 0,
                      transform:     on ? "translateY(0)" : "translateY(22px)",
                      transition:    "opacity 0.48s ease, transform 0.48s ease",
                      pointerEvents: on ? "auto" : "none",
                    }}
                  >
                    <h1 style={{
                      fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 800,
                      textTransform: "uppercase", lineHeight: 1.02, letterSpacing: "-0.01em",
                      color: "var(--text-primary)", fontSize: "clamp(1.3rem, 2.8vw, 2.7rem)",
                      marginBottom: "0.5rem",
                    }}>
                      {s.heading}
                    </h1>
                    <p style={{
                      fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700,
                      fontSize: "clamp(0.9rem, 1.4vw, 1.3rem)", textTransform: "uppercase",
                      letterSpacing: "0.07em", color: "var(--accent)",
                    }}>
                      {s.subheading}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4" style={{ animation: "fadeInUp 0.6s ease 0.45s both" }}>
              <button className="hero-cta-btn" onClick={() => scrollTo("contact")}>
                Få et Tilbud <ArrowIcon />
              </button>
              <button className="hero-cta-secondary" onClick={() => scrollTo("services")}>
                <GridIcon /> Våre Tjenester
              </button>
            </div>

            {/* Mobile stat chips — below CTAs */}
            <div className="stat-chips-mobile" style={{ display: "none", gap: "10px", marginTop: "1.25rem", flexWrap: "wrap" }}>
              {STAT_DATA.map((s, i) => (
                <StatChip key={i} number={s.number} label={s.label} index={i} />
              ))}
            </div>

            {/* Slide indicators */}
            <div className="flex items-center gap-3 mt-6" style={{ animation: "fadeInUp 0.6s ease 0.6s both" }}>
              {SLIDES.map((_, i) => (
                <button
                  key={i}
                  onClick={() => goTo(i)}
                  aria-label={`Slide ${i + 1}`}
                  style={{
                    width: i === current ? "28px" : "8px", height: "8px",
                    borderRadius: "999px", border: "none", padding: 0,
                    background: i === current ? "var(--accent)" : "var(--border-strong)",
                    cursor: "pointer", transition: "all 0.3s ease", flexShrink: 0,
                  }}
                />
              ))}
              <span style={{
                marginLeft: "6px", fontSize: "0.68rem", fontWeight: 700,
                letterSpacing: "0.14em", textTransform: "uppercase",
                color: "var(--text-muted)", fontFamily: "'Barlow Condensed', sans-serif",
              }}>
                {SLIDES[current].label}
              </span>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="hero-scroll-indicator" style={{ zIndex: 5 }}>
          <span style={{ fontSize: "0.75rem", fontWeight: 700, letterSpacing: "0.22em", textTransform: "uppercase", color: "var(--accent)" }}>
            Scroll
          </span>
          <div className="hero-scroll-line" />
        </div>

      </section>

      {/* Spacer for sticky drawer effect */}
      <div style={{ height: "100vh", position: "relative", zIndex: 0 }} aria-hidden="true" />
    </>
  );
}