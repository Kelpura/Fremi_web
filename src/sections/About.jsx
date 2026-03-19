import { useEffect, useRef } from "react";

// ── Reveal hook ──
function useReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) el.classList.add("visible"); },
      { threshold: 0.12 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return ref;
}

// ── Offering Data ──
const OFFERINGS = [
  {
    id: 1,
    title: "La fagfolk gjøre jobben",
    desc: "For å sikre at jobben gjøres riktig, og for å unngå overraskelser er det alltid best å la fagfolk gjøre jobben",
    // Placeholder icon: Hard hat / helmet
    icon: (
      <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7">
        <path d="M12 38 C12 28 20 18 32 16 C44 18 52 28 52 38" fill="rgba(232,160,32,0.15)"/>
        <rect x="10" y="36" width="44" height="8" rx="2" fill="rgba(232,160,32,0.2)"/>
        <line x1="22" y1="44" x2="22" y2="52"/>
        <line x1="42" y1="44" x2="42" y2="52"/>
        <line x1="18" y1="52" x2="46" y2="52"/>
        <line x1="32" y1="16" x2="32" y2="8"/>
        <circle cx="32" cy="8" r="3" fill="rgba(232,160,32,0.4)"/>
      </svg>
    ),
  },
  {
    id: 2,
    title: "Til avtalt tid og pris",
    desc: "Vi holder det vi lover, og holder deg som kunde oppdatert til enhver tid.",
    // Placeholder icon: Calendar / clock
    icon: (
      <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7">
        <rect x="10" y="14" width="44" height="40" rx="4" fill="rgba(232,160,32,0.15)"/>
        <line x1="10" y1="26" x2="54" y2="26"/>
        <line x1="22" y1="8" x2="22" y2="20"/>
        <line x1="42" y1="8" x2="42" y2="20"/>
        <path d="M32 34 L32 42 L38 42" strokeWidth="3"/>
        <circle cx="32" cy="38" r="0" fill="rgba(232,160,32,0.4)"/>
      </svg>
    ),
  },
  {
    id: 3,
    title: "Fleksibel aktør",
    desc: "Vi kartlegger kundens behov og tilpasser deretter en løsning som begge partner er fornøyd med.",

    icon: (
      <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7">
        <path d="M14 14 L30 14 L30 22 C30 26 36 26 36 22 L36 14 L50 14 L50 50 L36 50 L36 42 C36 38 30 38 30 42 L30 50 L14 50 Z" fill="rgba(232,160,32,0.15)"/>
        <path d="M22 50 L22 36 C26 36 26 30 22 30 L22 14"/>
        <path d="M42 14 L42 28 C38 28 38 34 42 34 L42 50"/>
      </svg>
    ),
  },
];

// ── Offering Card ──
function OfferingCard({ item, index }) {
  const ref = useReveal();

  return (
    <div
      ref={ref}
      className={`reveal reveal-delay-${index + 1}`}
    >
      <div className="about-card h-full">
        {/* Icon */}
        <div className="about-icon-wrap" style={{ color: "var(--accent)" }}>
          {item.icon}
        </div>

        {/* Number */}
        <div
          className="text-xs font-black tracking-widest mb-3 uppercase"
          style={{
            color: "var(--text-muted)",
            fontFamily: "'Barlow Condensed', sans-serif",
          }}
        >
          0{item.id}
        </div>

        {/* Title */}
        <h3
          className="text-2xl font-black uppercase mb-4 leading-tight"
          style={{
            fontFamily: "'Barlow Condensed', sans-serif",
            color: "var(--text-primary)",
          }}
        >
          {item.title}
        </h3>

        {/* Divider */}
        <div
          className="w-8 h-0.5 mb-4 rounded"
          style={{ background: "var(--accent)", opacity: 0.6 }}
        />

        {/* Description */}
        <p
          className="text-sm leading-relaxed"
          style={{ color: "var(--text-secondary)" }}
        >
          {item.desc}
        </p>
      </div>
    </div>
  );
}

// ── Main Section ──
export default function About() {
  const headingRef = useReveal();
  const textRef    = useReveal();

  return (
    <section id="about" className="about-section">
      {/* Decorative top line */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: "linear-gradient(90deg, transparent, var(--accent), transparent)" }}
      />

      {/* Big decorative number */}
      <div
        className="absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none select-none"
        style={{
          fontFamily: "'Barlow Condensed', sans-serif",
          fontSize: "clamp(120px, 20vw, 260px)",
          fontWeight: 900,
          color: "var(--border)",
          lineHeight: 1,
          letterSpacing: "-0.08em",
          userSelect: "none",
        }}
        aria-hidden="true"
      >
        FREMI
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        {/* Section Label */}
        <div ref={headingRef} className="reveal mb-16 lg:mb-20">
          <span className="section-label">OM OSS</span>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mt-3">
            <div>
              <h2 className="section-title">
               Velkommen til<br />
                <span style={{ color: "var(--accent)" }}>Fremi!</span>
              </h2>
              <span className="accent-line" />
            </div>
          </div>
        </div>

        {/* Main content grid */}
        <div className="grid lg:grid-cols-2 gap-16 items-start mb-20">
          {/* About text */}
          <div ref={textRef} className="reveal">
            <div
              className="relative pl-6"
              style={{ borderLeft: "3px solid var(--accent)" }}
            >
              <p
                className="text-base leading-relaxed mb-6"
                style={{ color: "var(--text-secondary)" }}
              >
                <strong style={{ color: "var(--accent)" }}>Fremi </strong> utfører grave-, og entreprenørtjenester innen 
                privat- og næringsmarkedet i Møre og Romsdal og omegn.
                Det er bare å ta kontakt med oss angående arbeidsområder,
                vi er svært fleksible, og vi skreddersyr løsninger som er 
                tilpasset våre kunder. Alt arbeid blir utført profesjonelt og 
                med svært høy standard. Materialer som anvendes er av høy kvalitet 
                fra kjente vareleverandører. Vår styrke er er tillit og fokus på
                beste løsninger samt alltid topp kvalitet.


                Fremi performs excavation and contracting services in the private and commercial 
                market in <strong style={{ color: "var(--text-primary)" }}>Møre og Romsdal</strong> and 
                the surrounding area. Just contact us about areas of work — we are very flexible, 
                and we tailor solutions that are adapted to our customers.
              </p>
              
              <p
                className="text-base leading-relaxed"
                style={{ color: "var(--text-secondary)" }}
              >
                <strong> Kontakt oss for en hyggelig og uforpliktende prat! </strong>
              </p>
            </div>

            {/* CTA */}
            <div className="mt-10">
              <button
                onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
                className="hero-cta-btn"
              >
                Kontakt oss for en prat
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
                </svg>
              </button>
              <p
                className="text-xs mt-3"
                style={{ color: "var(--text-muted)" }}
              >
                En hyggelig og uforpliktende prat om prosjektet ditt.
              </p>
            </div>
          </div>

          {/* Visual – decorative panel */}
          <div className="reveal reveal-delay-2">
            <div
              className="rounded-2xl overflow-hidden relative"
              style={{
                background: "var(--bg-card)",
                border: "1px solid var(--border)",
                boxShadow: "var(--shadow-md)",
                minHeight: "320px",
                position: "relative",
                zIndex: 1,
              }}
            >
              {/* Pattern background */}
              <svg
                className="absolute inset-0 w-full h-full opacity-20"
                xmlns="http://www.w3.org/2000/svg"
              >
                <defs>
                  <pattern id="about-dots" width="24" height="24" patternUnits="userSpaceOnUse">
                    <circle cx="2" cy="2" r="1.5" fill="var(--accent)"/>
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#about-dots)"/>
              </svg>

              {/* Content */}
              <div className="relative z-10 p-10 flex flex-col justify-between h-full min-h-80">
                <div
                  className="text-7xl font-black uppercase"
                  style={{
                    fontFamily: "'Barlow Condensed', sans-serif",
                    color: "var(--accent)",
                    opacity: 0.15,
                    lineHeight: 1,
                    letterSpacing: "-0.04em",
                  }}
                >
                  EST.<br />2010
                </div>

                <div className="mt-auto">
                  <div
                    className="text-3xl font-black uppercase mb-2"
                    style={{
                      fontFamily: "'Barlow Condensed', sans-serif",
                      color: "var(--text-primary)",
                    }}
                  >
                    Frode Fremmerlid
                  </div>
                  <div
                    className="text-sm font-medium mb-1"
                    style={{ color: "var(--text-muted)" }}
                  >
                    Founder & Machine Contractor
                  </div>
                  <div
                    className="text-xs tracking-widest uppercase"
                    style={{ color: "var(--accent)" }}
                  >
                    ORGNR 912 166 805
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Offerings Grid */}
        <div>
          <div className="reveal mb-10">
            <span className="section-label">Why Choose Us</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {OFFERINGS.map((item, i) => (
              <OfferingCard key={item.id} item={item} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
