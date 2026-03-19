const FOOTER_LINKS = [
  { label: "Forside",     href: "hero" },
  { label: "Tjenester", href: "services" },
  { label: "Om oss",    href: "about" },
  { label: "Kontakt",  href: "contact" },
];

const scrollTo = (id) => {
  if (id === "hero") {
    window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
};

// ── Email Icon ──
const EmailIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
    <polyline points="22,6 12,13 2,6"/>
  </svg>
);

// ── Phone Icon ──
const PhoneIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.53 2 2 0 0 1 3.58 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.56a16 16 0 0 0 6 6l.82-.82a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
  </svg>
);

// ── Pin Icon ──
const PinIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
    <circle cx="12" cy="10" r="3"/>
  </svg>
);

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      {/* Big decorative bg text */}
      <div className="footer-bg-text" aria-hidden="true">FREMI</div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        {/* Main grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">

          {/* Brand column */}
          <div className="lg:col-span-2">
            {/* Logo */}
            <div className="flex items-center gap-3 mb-5">
              <div
                className="w-10 h-10 rounded flex items-center justify-center text-white font-black text-base"
                style={{ background: "var(--accent)" }}
              >
                F
              </div>
              <div>
                <div className="footer-logo-text">
                  <span>FREM</span>I
                </div>
                <div
                  className="text-xs font-medium tracking-widest uppercase"
                  style={{ color: "var(--text-muted)", marginTop: "2px" }}
                >
                  v/ frode fremmerlid
                </div>
              </div>
            </div>

            <p
              className="text-sm leading-relaxed max-w-xs mb-6"
              style={{ color: "var(--text-muted)" }}
            >
              Professional excavation and contracting services in Møre og Romsdal. 
              Trust, quality, and flexibility — every time.
            </p>

            {/* Contact quick-links */}
            <div className="flex flex-col gap-3">
              {[
                { icon: <EmailIcon />, label: "fro-fre@outlook.com", href: "mailto:fro-fre@outlook.com" },
                { icon: <PhoneIcon />, label: "926 04 072",           href: "tel:+4792604072" },
                { icon: <PinIcon />,   label: "6260 Skodje, Norway",  href: null },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-3">
                  <span style={{ color: "var(--accent)" }}>{item.icon}</span>
                  {item.href ? (
                    <a
                      href={item.href}
                      className="footer-link text-sm"
                    >
                      {item.label}
                    </a>
                  ) : (
                    <span className="text-sm" style={{ color: "var(--text-muted)" }}>
                      {item.label}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Navigation column */}
          <div>
            <div
              className="text-xs font-bold tracking-widest uppercase mb-5"
              style={{ color: "var(--text-primary)" }}
            >
              Navigasjon
            </div>
            <div className="flex flex-col gap-3">
              {FOOTER_LINKS.map((link) => (
                <button
                  key={link.href}
                  onClick={() => scrollTo(link.href)}
                  className="footer-link text-left text-sm"
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>

          {/* Services column */}
          <div>
            <div
              className="text-xs font-bold tracking-widest uppercase mb-5"
              style={{ color: "var(--text-primary)" }}
            >
              Services
            </div>
            <div className="flex flex-col gap-3">
              {["Graving", "Drenering", "Tomteutgraving", "Massetransport"].map((s) => (
                <button
                  key={s}
                  onClick={() => scrollTo("services")}
                  className="footer-link text-left text-sm"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="footer-divider" />

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div
            className="text-xs"
            style={{ color: "var(--text-muted)" }}
          >
            © {year} Fremi V/ Frode Fremmerlid · ORGNR 912 166 805 · All rights reserved. Developed by Michael II O. Doce
          </div>

          <div className="flex items-center gap-1">
            <div
              className="w-2 h-2 rounded-full"
              style={{ background: "#22c55e", animation: "pulse-ring 2s infinite" }}
            />
            <span
              className="text-xs font-medium"
              style={{ color: "var(--text-muted)" }}
            >
              Tilgjengelig for nye prosjekter
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
