import { useState, useEffect, useRef } from "react";



const SERVICES = [
  {
    id: 1,
    slug: "graving",
    title: "Graving",
    titleEn: "Excavation",
    // shortDesc: "Foundation & groundwork specialists",
    fullDesc:
      "Vi utfører alt innen grunnarbeid og graving. Trenger du hjelp ved planering for grunnmur er vi de rette til saken. Vi graver også grøfter for legging av vann- og avløpsrør. Velg oss, og du får en solid aktør innen grunn- og betong!",
    image: "/assets/services/graving.webp",
    color: "#E8A020",
    icon: (
      <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8">
        <path d="M8 48 L16 24 L32 32 L40 16 L56 48 Z" fill="rgba(232,160,32,0.15)" strokeWidth="2"/>
        <rect x="24" y="38" width="16" height="10" rx="1" fill="rgba(232,160,32,0.2)"/>
        <line x1="8" y1="54" x2="56" y2="54"/>
        <path d="M40 20 L44 12 L52 16"/>
      </svg>
    ),
  },
  {
    id: 2,
    slug: "drainage",
    title: "Drenering",
    titleEn: "Drainage Systems",
    // shortDesc: "Moisture protection for your property",
    fullDesc:
      "God drenering rundt huset hindrer fukt- og kondensskader i grunnmuren. Om du kun isolerer innvendig er faren større for at det oppstår fukt. Vi tar jobben for deg!",
   
    image: "/assets/services/drainage.webp",
    color: "#3A8FC7",
    icon: (
      <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8">
        <path d="M32 8 C32 8 16 28 16 38 C16 47 23.2 54 32 54 C40.8 54 48 47 48 38 C48 28 32 8 32 8Z" fill="rgba(58,143,199,0.15)"/>
        <path d="M24 40 C24 40 26 44 32 44" strokeWidth="2"/>
        <path d="M14 56 L50 56" strokeWidth="1.5" strokeDasharray="4 3"/>
      </svg>
    ),
  },
  {
    id: 3,
    slug: "tomteutgraving",
    title: "Tomteutgraving",
    titleEn: "Site Excavation",
    // shortDesc: "Plot preparation to Norwegian standards",
    fullDesc:
      "Vi graver tomtene for deg! Et bra resultat krever godt grunnarbeid. Vi  utfører alltid grunnarbeid i henhold til Norsk Standard og vi har lang erfaring innen faget!",
    image: "/assets/services/Tomteutgraving.webp",
    color: "#7B5EA7",
    icon: (
      <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8">
        <rect x="10" y="36" width="44" height="14" rx="2" fill="rgba(123,94,167,0.15)"/>
        <path d="M18 36 L22 20 L42 20 L46 36"/>
        <rect x="26" y="20" width="12" height="8" rx="1"/>
        <circle cx="20" cy="52" r="4" fill="rgba(123,94,167,0.3)"/>
        <circle cx="44" cy="52" r="4" fill="rgba(123,94,167,0.3)"/>
      </svg>
    ),
  },
  {
    id: 4,
    slug: "mass-transport",
    title: "Massetransport",
    titleEn: "Material Transport",
    // shortDesc: "Removal & delivery of earth materials",
    fullDesc:
      "Vi sørger for at overskuddsmasse etter graving blir fraktet vekk. Vi skaffer også jord, stein og singel ved behov. Ta kontakt for priser.",
    image: "/assets/services/masstransport.webp",
    color: "#C75A3A",
    icon: (
      <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8">
        <path d="M4 44 L4 34 L26 34 L26 24 L48 24 L60 34 L60 44 Z" fill="rgba(199,90,58,0.15)"/>
        <line x1="4" y1="44" x2="60" y2="44"/>
        <circle cx="16" cy="50" r="6" fill="rgba(199,90,58,0.3)"/>
        <circle cx="48" cy="50" r="6" fill="rgba(199,90,58,0.3)"/>
        <line x1="26" y1="34" x2="26" y2="44"/>
      </svg>
    ),
  },
];

// ── Icons ──
const CloseIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <line x1="18" y1="6" x2="6" y2="18"/>
    <line x1="6" y1="6" x2="18" y2="18"/>
  </svg>
);

const ExpandIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/>
  </svg>
);

// ── Scroll Reveal Hook ──
function useReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) el.classList.add("visible"); },
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return ref;
}

// ── Image Placeholder Component ──
function ServiceImagePlaceholder({ label, color }) {
  return (
    <div
      className="w-full h-full flex flex-col items-center justify-center gap-3"
      style={{
        background: `linear-gradient(135deg, ${color}18 0%, ${color}08 100%)`,
        borderBottom: `1px solid ${color}30`,
      }}
    >
      {/* Grid pattern */}
      <svg className="absolute inset-0 w-full h-full opacity-10" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id={`grid-${label}`} width="30" height="30" patternUnits="userSpaceOnUse">
            <path d="M 30 0 L 0 0 0 30" fill="none" stroke={color} strokeWidth="0.5"/>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#grid-${label})`}/>
      </svg>
      <span
        className="relative z-10 font-black text-2xl tracking-widest uppercase"
        style={{ fontFamily: "'Barlow Condensed', sans-serif", color, opacity: 0.6 }}
      >
        {label}
      </span>
      <span
        className="relative z-10 text-xs tracking-widest"
        style={{ color, opacity: 0.4 }}
      >
        {/* [ Photo Coming Soon ] */}
      </span>
    </div>
  );
}

// ── Service Card ──
function ServiceCard({ service, index, onExpand }) {
  const [hovered, setHovered] = useState(false);
  const ref = useReveal();

  return (
    <div
      ref={ref}
      className={`reveal reveal-delay-${(index % 4) + 1}`}
    >
      <div
        className="service-card group"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onClick={() => onExpand(service)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => e.key === "Enter" && onExpand(service)}
        aria-label={`View ${service.title} details`}
      >
        {/* Image area */}
        <div className="service-card-image-wrap relative">
          {/* <ServiceImagePlaceholder label={service.imagePlaceholder} color={service.color} /> */}
            <img
              src={service.image}
              alt={service.title}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "center",
                display: "block",
                transition: "transform 0.6s ease",
                transform: hovered ? "scale(1.06)" : "scale(1.0)",
                }}
            />
          {/* Dark overlay */}
          <div className="service-img-overlay" />

          {/* Floating icon */}
          <div
            className="service-float-icon"
            style={{ color: hovered ? "#fff" : service.color }}
          >
            {service.icon}
          </div>

          {/* Expand hint */}
          <div
            className="absolute top-4 right-4 flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold tracking-wider uppercase"
            style={{
              background: "rgba(0,0,0,0.5)",
              color: "#fff",
              backdropFilter: "blur(8px)",
              opacity: hovered ? 1 : 0,
              transition: "opacity 0.3s ease",
            }}
          >
            <ExpandIcon />
            Se mer
          </div>
        </div>

        {/* Card body */}
        <div className="service-card-body">
          {/* Number */}
          <div
            className="text-xs font-black tracking-widest mb-3"
            style={{
              color: service.color,
              fontFamily: "'Barlow Condensed', sans-serif",
            }}
          >
            0{service.id} — {service.titleEn}
          </div>

          <h3 className="service-card-title">{service.title}</h3>

          <p
            className="text-sm mb-4"
            style={{ color: "var(--text-muted)" }}
          >
            {service.shortDesc}
          </p>

          {/* Peek of description */}
          <div
            className="text-sm leading-relaxed line-clamp-2"
            style={{
              color: "var(--text-secondary)",
              display: "-webkit-box",
              WebkitLineClamp: 2,
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
            }}
          >
            {service.fullDesc}
          </div>

          {/* CTA row */}
          <div className="flex items-center justify-between mt-5 pt-4" style={{ borderTop: "1px solid var(--border)" }}>
            <span
              className="text-xs font-bold tracking-wider uppercase"
              style={{ color: service.color }}
            >
              Klikk for å utvide
            </span>
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300"
              style={{
                background: hovered ? service.color : "var(--bg-secondary)",
                color: hovered ? "#fff" : "var(--text-muted)",
              }}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12"/>
                <polyline points="12 5 19 12 12 19"/>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

//  Modal 
function ServiceModal({ service, onClose }) {
  useEffect(() => {
    document.body.style.overflow = "hidden";
    const handleKey = (e) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
    };
  }, [onClose]);

  return (
    <div className="service-modal-backdrop" 
    onClick={onClose}
    style={{ paddingTop: "clamp(72px, 9vh, 96px)",
             paddingBottom: "24px",
             alignItems: "flex-start",
             overflowY: "auto",
            }}
    >  
      <div
        className="service-modal"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label={service.title}
        style={{ maxHeight: "90vh", overflowY: "auto" }} 
      >
        {/* Modal Image */}
        <div className="relative" style={{ height: "260px" }}>
          {/* <ServiceImagePlaceholder label={service.imagePlaceholder} color={service.color} /> */}
            <img
                src={service.image}
                alt={service.title}
                style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "center",
                }}
            />
          {/* Overlay */}
          <div
            className="absolute inset-0"
            style={{ background: `linear-gradient(to top, var(--bg-card) 0%, transparent 60%)` }}
          />

          {/* Close btn */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-10 h-10 rounded-full flex items-center justify-center"
            style={{ background: "rgba(0,0,0,0.5)", color: "#fff", backdropFilter: "blur(8px)" }}
            aria-label="Close"
          >
            <CloseIcon />
          </button>
        </div>

        {/* Modal Body */}
        <div className="service-modal-body">
          <div
            className="text-xs font-black tracking-widest mb-2 uppercase"
            style={{ color: service.color, fontFamily: "'Barlow Condensed', sans-serif" }}
          >
            0{service.id} — {service.titleEn}
          </div>

          <h2
            className="text-4xl font-black uppercase mb-4"
            style={{ fontFamily: "'Barlow Condensed', sans-serif", color: "var(--text-primary)" }}
          >
            {service.title}
          </h2>

          <div
            className="w-12 h-1 rounded mb-6"
            style={{ background: service.color }}
          />

          <p
            className="text-base leading-relaxed mb-8"
            style={{ color: "var(--text-secondary)" }}
          >
            {service.fullDesc}
          </p>

          <button
            onClick={() => {
              onClose();
              document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="hero-cta-btn"
            style={{ background: service.color, boxShadow: `0 8px 24px ${service.color}40` }}
          >
            Request a Quote
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12"/>
              <polyline points="12 5 19 12 12 19"/>
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}

//  Main Service Section 
export default function Services() {
  const [selectedService, setSelectedService] = useState(null);
  const headingRef = useReveal();

  return (
    <section id="services" className="services-section">
      {/* Background decoration */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: "linear-gradient(90deg, transparent, var(--accent), transparent)" }}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <div ref={headingRef} className="reveal mb-16 lg:mb-20">
          <span className="section-label">Hva vi gjør</span>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mt-3">
            <div>
              <h2 className="section-title">
                VÅRE<br />
                <span style={{ color: "var(--accent)" }}>TJENESTER</span>
              </h2>
              <span className="accent-line" />
            </div>
            <p
              className="max-w-md text-sm leading-relaxed lg:text-right"
              style={{ color: "var(--text-secondary)" }}
            >
              Graving, drenering og transport av masser i Møre og Romsdal — profesjonelle grave- og entreprenørtjenester skreddersydd for dine behov.
            </p>
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES.map((service, i) => (
            <ServiceCard
              key={service.id}
              service={service}
              index={i}
              onExpand={setSelectedService}
            />
          ))}
        </div>
      </div>

      {/* Modal */}
      {selectedService && (
        <ServiceModal
          service={selectedService}
          onClose={() => setSelectedService(null)}
        />
      )}
    </section>
  );
}
