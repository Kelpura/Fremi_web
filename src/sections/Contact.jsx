import { useEffect, useRef } from "react";
import Form from "../components/Form";

// ── Reveal hook ──
function useReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) el.classList.add("visible"); },
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return ref;
}

// ── Contact Info Items ──
const INFO = [
  {
    label: "Address",
    value: "6260 Skodje, Møre og Romsdal",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
        <circle cx="12" cy="10" r="3"/>
      </svg>
    ),
  },
  {
    label: "Email",
    value: "fro-fre@outlook.com",
    href: "mailto:fro-fre@outlook.com",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
        <polyline points="22,6 12,13 2,6"/>
      </svg>
    ),
  },
  {
    label: "Phone",
    value: "926 04 072",
    href: "tel:+4792604072",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.53 2 2 0 0 1 3.58 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.56a16 16 0 0 0 6 6l.82-.82a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
      </svg>
    ),
  },
  {
    label: "Org. Number",
    value: "ORGNR 912 166 805",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="7" width="20" height="14" rx="2" ry="2"/>
        <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>
      </svg>
    ),
  },
];

export default function Contact() {
  const headingRef = useReveal();
  const mapRef     = useReveal();
  const formRef    = useReveal();

  return (
    <section id="contact" className="contact-section">
      {/* Decorative top line */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: "linear-gradient(90deg, transparent, var(--accent), transparent)" }}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <div ref={headingRef} className="reveal mb-16">
          <span className="section-label">Nå oss</span>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 mt-3">
            <div>
              <h2 className="section-title">
                Kontakt<br />
                <span style={{ color: "var(--accent)" }}>Oss</span>
              </h2>
              <span className="accent-line" />
            </div>
            <p
              className="max-w-md text-sm leading-relaxed lg:text-right"
              style={{ color: "var(--text-secondary)" }}
            >
              Enten du har et prosjekt i tankene eller bare vil prate – vi er her og hjelper deg gjerne. Ta kontakt med oss ​​for en konsultasjon.
            </p>
          </div>
        </div>

        {/* Main content: Map + Form */}
        <div className="grid lg:grid-cols-2 gap-10 items-start">

          {/* ── Left: Map + Info ── */}
          <div ref={mapRef} className="reveal flex flex-col gap-6">
            {/* Google Maps embed */}
            <div className="map-container" style={{
              height: "400px", 
              border: "1px solid var(--border)",
              boxShadow: "var(--shadow-sm)",
            }}>
              <iframe
                title="Skodje Location"
                src="https://www.google.com/maps?q=6260+Skodje+Norway&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
              />
            </div>

            {/* Contact Info Cards */}
            <div
              className="rounded-2xl overflow-hidden"
              style={{
                background: "var(--bg-card)",
                border: "1px solid var(--border)",
                boxShadow: "var(--shadow-sm)",
              }}
            >
              {INFO.map((item, i) => (
                <div
                  key={item.label}
                  className="contact-info-item px-8"
                  style={{ borderBottom: i < INFO.length - 1 ? "1px solid var(--border)" : "none" }}
                >
                  <div className="contact-info-icon">
                    {item.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div
                      className="text-xs font-bold tracking-widest uppercase mb-0.5"
                      style={{ color: "var(--text-muted)" }}
                    >
                      {item.label}
                    </div>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="text-sm font-medium truncate block transition-colors duration-200 hover:text-amber-500"
                        style={{ color: "var(--text-primary)" }}
                      >
                        {item.value}
                      </a>
                    ) : (
                      <span
                        className="text-sm font-medium block"
                        style={{ color: "var(--text-primary)" }}
                      >
                        {item.value}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ── Right: Form ── */}
          <div ref={formRef} className="reveal reveal-delay-2">
            <Form />
          </div>
        </div>
      </div>
    </section>
  );
}
