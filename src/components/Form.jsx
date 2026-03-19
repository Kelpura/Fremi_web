import { useState, useRef } from "react";

// ── Icons ──
const SendIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="22" y1="2" x2="11" y2="13"/>
    <polygon points="22 2 15 22 11 13 2 9 22 2"/>
  </svg>
);

const CheckIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12"/>
  </svg>
);

const SpinIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" className="animate-spin">
    <path d="M21 12a9 9 0 11-6.219-8.56"/>
  </svg>
);

export default function Form() {
  const formRef = useRef(null);
  const [status, setStatus] = useState("idle"); // idle | sending | success | error
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");

    try {
      // ── EmailJS Integration ──
      // Uncomment and configure once you have EmailJS set up:
      //
      // import emailjs from '@emailjs/browser';
      // await emailjs.sendForm(
      //   'YOUR_SERVICE_ID',
      //   'YOUR_TEMPLATE_ID',
      //   formRef.current,
      //   'YOUR_PUBLIC_KEY'
      // );

      // Simulated delay for demo
      await new Promise((res) => setTimeout(res, 1800));

      setStatus("success");
      setFormData({ name: "", email: "", phone: "", service: "", message: "" });

      setTimeout(() => setStatus("idle"), 5000);
    } catch (err) {
      console.error("EmailJS error:", err);
      setStatus("error");
      setTimeout(() => setStatus("idle"), 4000);
    }
  };

  const services = [
    "Graving (Excavation)",
    "Drenering (Drainage)",
    "Tomteutgraving (Site Excavation)",
    "Massetransport (Mass Transport)",
    "Annet / Generell forespørsel (Other / General Inquiry)",
  ];

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      className="contact-form-wrap"
      noValidate
    >
      {/* Header */}
      <div className="mb-8">
        <span className="section-label">Send en melding</span>
        <h3
          className="text-3xl font-black uppercase mt-2"
          style={{ fontFamily: "'Barlow Condensed', sans-serif", color: "var(--text-primary)" }}
        >
          Ta kontakt
        </h3>
        <span className="accent-line" style={{ marginTop: "12px" }} />
      </div>

      {/* Name */}
      <div className="form-group">
        <label className="form-label">Fullt navn *</label>
        <input
          className="form-input"
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Ditt navn"
          required
        />
      </div>

      {/* Email + Phone row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="form-group">
          <label className="form-label">E-post *</label>
          <input
            className="form-input"
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="din epost example (you@email.com)"
            required
          />
        </div>
        <div className="form-group">
          <label className="form-label">Telefon</label>
          <input
            className="form-input"
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="Telefonnummeret ditt"
          />
        </div>
      </div>

      {/* Service select */}
      <div className="form-group">
        <label className="form-label">Tjeneste av interesse</label>
        <select
          className="form-input"
          name="service"
          value={formData.service}
          onChange={handleChange}
          style={{ cursor: "pointer" }}
        >
          <option value="">Velge en tjeneste…</option>
          {services.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
      </div>

      {/* Message */}
      <div className="form-group">
        <label className="form-label">Beskjed *</label>
        <textarea
          className="form-textarea"
          name="message"
          value={formData.message}
          onChange={handleChange}
          rows={5}
          placeholder="Din forespørsel…"
          required
        />
      </div>

      {/* Submit */}
      <button
        type="submit"
        className="form-submit-btn"
        disabled={status === "sending" || status === "success"}
      >
        {status === "idle" && (
          <>Send inn <SendIcon /></>
        )}
        {status === "sending" && (
          <>Sending… <SpinIcon /></>
        )}
        {status === "success" && (
          <>Melding sendt! <CheckIcon /></>
        )}
        {status === "error" && (
          <>Mislyktes – prøv igjen <SendIcon /></>
        )}
      </button>

      {/* Status messages */}
      {status === "success" && (
        <div
          className="mt-4 p-4 rounded-lg text-sm font-medium text-center"
          style={{
            background: "rgba(34, 197, 94, 0.1)",
            border: "1px solid rgba(34, 197, 94, 0.3)",
            color: "#22c55e",
          }}
        >
          ✓ Takk! Vi tar kontakt med deg snart.
        </div>
      )}
      {status === "error" && (
        <div
          className="mt-4 p-4 rounded-lg text-sm font-medium text-center"
          style={{
            background: "rgba(239, 68, 68, 0.1)",
            border: "1px solid rgba(239, 68, 68, 0.3)",
            color: "#ef4444",
          }}
        >
          ✗ Noe gikk galt. Send oss ​​en e-post direkte på fro-fre@outlook.com
        </div>
      )}

      <p
        className="text-xs text-center mt-4"
        style={{ color: "var(--text-muted)" }}
      >
        Vi svarer innen 1–2 virkedager.
      </p>
    </form>
  );
}
