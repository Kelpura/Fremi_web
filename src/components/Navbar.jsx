import { useState, useEffect, useCallback } from "react";

//Nav Data for Scroll to Components
const NAV_LINKS = [
  { label: "FORSIDE",     href: "hero" },
  { label: "TJENESTER", href: "services" },
  { label: "OM OSS",    href: "about" },
  { label: "KONTAKT",  href: "contact" },
];

//Dark Mode Icons
//  Sun Icon 
const SunIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
    <circle cx="12" cy="12" r="5"/>
    <g stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <line x1="12" y1="1"  x2="12" y2="3"/>
      <line x1="12" y1="21" x2="12" y2="23"/>
      <line x1="4.22" y1="4.22"   x2="5.64" y2="5.64"/>
      <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
      <line x1="1" y1="12"  x2="3"  y2="12"/>
      <line x1="21" y1="12" x2="23" y2="12"/>
      <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/>
      <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
    </g>
  </svg>
);

//  Moon Icon 
const MoonIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
  </svg>
);

//  Menu Icon 
const MenuIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <line x1="3" y1="6"  x2="21" y2="6"/>
    <line x1="3" y1="12" x2="21" y2="12"/>
    <line x1="3" y1="18" x2="21" y2="18"/>
  </svg>
);

//  Close Icon 
const CloseIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <line x1="18" y1="6"  x2="6"  y2="18"/>
    <line x1="6"  y1="6"  x2="18" y2="18"/>
  </svg>
);

export default function Navbar({ darkMode, setDarkMode }) {
  const [scrolled,    setScrolled]    = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const [menuOpen,    setMenuOpen]    = useState(false);

// Navigation Scroll
  const handleScroll = useCallback(() => {
    setScrolled(window.scrollY > 40);

    const sections = NAV_LINKS.map((l) => document.getElementById(l.href)).filter(Boolean);
    const scrollPos = window.scrollY + 100;

    let current = "hero";
    for (const sec of sections) {
      if (scrollPos >= sec.offsetTop) current = sec.id;
    }
    setActiveSection(current);
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

// Scroll to component
const scrollTo = (id) => {
    setMenuOpen(false);
    if (id === "hero") {
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
    }
    const el = document.getElementById(id);
    if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
};

  return (
    <nav
      className={`navbar fixed top-0 left-0 right-0 z-50 ${scrolled ? "scrolled" : ""}`}
      style={{ background: "var(--bg-overlay)" }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between h-16 lg:h-20" style={{ gap: "8px", overflow: "hidden" }}>

          {/*  Logo  */}
          <button
            onClick={() => scrollTo("hero")}
            className="flex items-center gap-3 group"
            style={{flexShrink:0}}
            aria-label="Fremi Home"
          >
            {/* Placeholder logo, this can be replaced with an svg logo later */}
            <div
              className="w-8 h-8 rounded-sm flex items-center justify-center text-white font-black text-sm"
              style={{ background: "var(--accent)" }}
            >
              F
            </div>
            <span
              className="font-black text-xl tracking-tight uppercase"
              style={{
                fontFamily: "'Barlow Condensed', sans-serif",
                color: "var(--text-primary)",
                letterSpacing: "-0.02em",
              }}
            >
              FREMI
            </span>
          </button>

          {/*  Desktop Nav Links  */}
          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <button
                key={link.href}
                onClick={() => scrollTo(link.href)}
                className={`nav-link ${activeSection === link.href ? "active" : ""}`}
              >
                {link.label}
              </button>
            ))}
          </div>

          {/*  Right Controls  */}
        <div className="flex items-center gap-2" style={{ minWidth: 0, flexShrink: 1, overflow: "hidden" }}>

            {/* Theme Toggle */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="theme-toggle"
              aria-label="Toggle dark mode"
              style={{ flexShrink: 0 }} 
            >
              <div className="theme-toggle-knob" style={{ color: "#fff" }}>
                {darkMode ? <MoonIcon /> : <SunIcon />}
              </div>
            </button>

            {/* CTA Button (desktop only) */}
            <button
                onClick={() => scrollTo("contact")}
                className="hero-cta-btn"
                style={{
                    padding: "8px 14px",
                    fontSize: "clamp(0.6rem, 1.5vw, 0.72rem)",
                    whiteSpace: "nowrap",
                    flexShrink: 1,        
                    minWidth: 0,         
                }}
                >
                Få et tilbud
                </button>

            {/* Hamburger menu for (mobile) */}
            <button
              className="md:hidden p-2 rounded-md"
              style={{ color: "var(--text-primary)" }}
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              {menuOpen ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>

        {/*  Mobile Menu  */}
        {menuOpen && (
          <div className="mobile-menu md:hidden py-4">
            {NAV_LINKS.map((link) => (
              <button
                key={link.href}
                onClick={() => scrollTo(link.href)}
                className={`block w-full text-left px-4 py-3 nav-link text-base ${
                  activeSection === link.href ? "active" : ""
                }`}
              >
                {link.label}
              </button>
            ))}
            <div className="px-4 pt-4">
              <button
                onClick={() => { scrollTo("contact"); setMenuOpen(false); }}
                className="hero-cta-btn w-full justify-center"
                style={{ flexShrink: 0 }}
              >
                Få et tilbud
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
