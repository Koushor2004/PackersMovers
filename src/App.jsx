import { useState, useEffect, useRef } from "react";

const NAV_LINKS = ["Services", "Why Us", "Contact"];

const SERVICES = [
    {
        icon: "🏠",
        title: "Home Relocation",
        desc: "Complete household shifting with careful packing, safe transport, and unpacking at your new home — stress-free from start to finish.",
        tags: ["Local", "Interstate", "Full-service"],
    },
    {
        icon: "🏢",
        title: "Office Shifting",
        desc: "Minimal downtime, maximum efficiency. We move your office infrastructure, furniture, and tech with zero disruption to business operations.",
        tags: ["Commercial", "IT Equipment", "Scheduled"],
    },
    {
        icon: "🚗",
        title: "Vehicle Transport",
        desc: "Door-to-door car and bike transportation across India using enclosed carriers with GPS tracking and full insurance coverage.",
        tags: ["Cars", "Bikes", "GPS Tracked"],
    },
    {
        icon: "📦",
        title: "Warehousing & Storage",
        desc: "Short or long-term secure storage in climate-controlled facilities with 24/7 CCTV surveillance and inventory management.",
        tags: ["Secure", "Climate-controlled", "24/7"],
    },
    {
        icon: "🌍",
        title: "International Moving",
        desc: "End-to-end global relocation with customs clearance, air and sea freight options, and destination support worldwide.",
        tags: ["Air Freight", "Sea Freight", "Customs"],
    },
    {
        icon: "🛋️",
        title: "Furniture Assembly",
        desc: "Expert disassembly before the move and professional reassembly at destination — all furniture handled with care and precision.",
        tags: ["Flat-pack", "Heavy Items", "Expert Team"],
    },
];

const STATS = [
    { value: "15,000+", label: "Moves Completed" },
    { value: "12", label: "Years Experience" },
    { value: "98%", label: "Customer Satisfaction" },
    { value: "50+", label: "Cities Covered" },
];

const WHY_US = [
    { icon: "🛡️", title: "Fully Insured", desc: "Every move is covered by comprehensive insurance for complete peace of mind." },
    { icon: "⏰", title: "On-Time Guarantee", desc: "We commit to your schedule and deliver on time, every single time." },
    { icon: "💰", title: "Transparent Pricing", desc: "No hidden charges. Get instant quotes with clear itemised breakdowns." },
    { icon: "🔍", title: "GPS Tracking", desc: "Track your belongings in real-time throughout the entire journey." },
];

export default function App() {
    const [dark, setDark] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [form, setForm] = useState({ name: "", phone: "", service: "", city: "" });
    const [submitted, setSubmitted] = useState(false);
    const [visible, setVisible] = useState({});
    const refs = useRef({});

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 40);
        window.addEventListener("scroll", onScroll);
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    useEffect(() => {
        const obs = new IntersectionObserver(
            (entries) => entries.forEach(e => setVisible(v => ({ ...v, [e.target.dataset.id]: e.isIntersecting }))),
            { threshold: 0.15 }
        );
        Object.values(refs.current).forEach(r => r && obs.observe(r));
        return () => obs.disconnect();
    }, []);

    const setRef = (id) => (el) => { refs.current[id] = el; if (el) el.dataset.id = id; };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (form.name && form.phone && form.service) setSubmitted(true);
    };

    const scrollTo = (id) => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
        setMenuOpen(false);
    };

    const t = dark ? themes.dark : themes.light;

    return (
        <div style={{ fontFamily: "'Outfit', sans-serif", background: t.bg, color: t.text, minHeight: "100vh", transition: "background 0.3s, color 0.3s" }}>
            <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&family=Fraunces:ital,wght@0,400;0,700;1,400&display=swap" rel="stylesheet" />
            <style>{`
        *{box-sizing:border-box;margin:0;padding:0}
        ::-webkit-scrollbar{width:6px}
        ::-webkit-scrollbar-track{background:transparent}
        ::-webkit-scrollbar-thumb{background:${dark ? "#444" : "#ccc"};border-radius:3px}
        .fade-up{opacity:0;transform:translateY(32px);transition:opacity 0.6s cubic-bezier(.22,1,.36,1),transform 0.6s cubic-bezier(.22,1,.36,1)}
        .fade-up.in{opacity:1;transform:none}
        .stagger-1{transition-delay:0.1s} .stagger-2{transition-delay:0.2s} .stagger-3{transition-delay:0.3s} .stagger-4{transition-delay:0.4s} .stagger-5{transition-delay:0.5s} .stagger-6{transition-delay:0.6s}
        .card-hover{transition:transform 0.25s,box-shadow 0.25s,border-color 0.25s}
        .card-hover:hover{transform:translateY(-6px);box-shadow:0 20px 48px ${dark ? "rgba(0,0,0,0.5)" : "rgba(0,0,0,0.12)"}!important;border-color:${t.accent}!important}
        .btn-primary{background:${t.accent};color:#fff;border:none;padding:14px 32px;border-radius:8px;font-size:15px;font-weight:600;cursor:pointer;font-family:inherit;transition:background 0.2s,transform 0.1s,box-shadow 0.2s;box-shadow:0 4px 16px ${t.accentShadow}}
        .btn-primary:hover{background:${t.accentHover};transform:translateY(-1px);box-shadow:0 8px 24px ${t.accentShadow}}
        .btn-primary:active{transform:scale(0.98)}
        .btn-outline{background:transparent;color:${t.accent};border:2px solid ${t.accent};padding:12px 28px;border-radius:8px;font-size:15px;font-weight:600;cursor:pointer;font-family:inherit;transition:all 0.2s}
        .btn-outline:hover{background:${t.accent};color:#fff}
        input,select,textarea{width:100%;padding:13px 16px;border-radius:8px;border:1.5px solid ${t.border};background:${t.inputBg};color:${t.text};font-family:inherit;font-size:15px;outline:none;transition:border-color 0.2s,box-shadow 0.2s}
        input:focus,select:focus,textarea:focus{border-color:${t.accent};box-shadow:0 0 0 3px ${t.accentGlow}}
        select option{background:${t.cardBg}}
        @media(max-width:600px){.hide-mobile{display:none!important}.show-mobile{display:flex!important}}
        @media(min-width:601px){.show-mobile{display:none!important}}
        @media(max-width:600px){.hero-grid{grid-template-columns:1fr!important}}
        @media(min-width:601px) and (max-width:900px){.hero-grid{grid-template-columns:1fr 1fr!important;gap:24px!important}}
        @media(min-width:601px) and (max-width:900px){.truck-section{font-size:90px!important}}
        .nav-link{background:none;border:none;color:${t.textMuted};font-family:inherit;font-size:15px;font-weight:500;cursor:pointer;padding:8px 4px;position:relative;transition:color 0.2s}
        .nav-link::after{content:'';position:absolute;bottom:0;left:0;width:0;height:2px;background:${t.accent};transition:width 0.3s;border-radius:2px}
        .nav-link:hover{color:${t.accent}}
        .nav-link:hover::after{width:100%}
        .tag{display:inline-block;padding:3px 10px;border-radius:20px;font-size:11px;font-weight:600;letter-spacing:0.03em;background:${t.tagBg};color:${t.tagText};margin:2px}
        .dot-pattern{background-image:radial-gradient(${dark ? "rgba(255,255,255,0.04)" : "rgba(0,0,0,0.04)"} 1px,transparent 1px);background-size:24px 24px}
        @keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-12px)}}
        @keyframes pulse-ring{0%{transform:scale(1);opacity:0.5}100%{transform:scale(1.6);opacity:0}}
        .float-anim{animation:float 4s ease-in-out infinite}
        .hero-badge{display:inline-flex;align-items:center;gap:8px;padding:8px 16px;border-radius:24px;background:${t.badgeBg};border:1px solid ${t.badgeBorder};font-size:13px;font-weight:500;color:${t.accent};margin-bottom:20px}
        .truck-emoji{font-size:56px;line-height:1;filter:drop-shadow(0 8px 24px ${t.accentShadow})}
      `}</style>

            {/* NAV */}
            <header style={{ position: "sticky", top: 0, zIndex: 100, transition: "all 0.3s", background: scrolled ? (dark ? "rgba(10,10,10,0.95)" : "rgba(255,255,255,0.95)") : "transparent", backdropFilter: scrolled ? "blur(12px)" : "none", borderBottom: scrolled ? `1px solid ${t.border}` : "none" }}>
                <nav style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px", height: 68, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                        <span style={{ fontSize: 26 }}>🚛</span>
                        <div>
                            <div style={{ fontSize: 18, fontWeight: 800, color: t.text, letterSpacing: "-0.03em", lineHeight: 1.1 }}>SwiftMove</div>
                            <div style={{ fontSize: 10, color: t.accent, fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase" }}>Packers & Movers</div>
                        </div>
                    </div>
                    <div className="hide-mobile" style={{ display: "flex", alignItems: "center", gap: 32 }}>
                        {NAV_LINKS.map(l => <button key={l} className="nav-link" onClick={() => scrollTo(l.toLowerCase().replace(" ", "-"))}>{l}</button>)}
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                        <button onClick={() => setDark(!dark)} style={{ background: t.toggleBg, border: `1px solid ${t.border}`, borderRadius: 8, padding: "8px 12px", cursor: "pointer", fontSize: 16, transition: "all 0.2s", color: t.text }}>{dark ? "☀️" : "🌙"}</button>
                        <button className="btn-primary hide-mobile" onClick={() => scrollTo("contact")} style={{ padding: "10px 22px", fontSize: 14 }}>Get Free Quote</button>
                        <button className="show-mobile" onClick={() => setMenuOpen(!menuOpen)} style={{ background: "none", border: `1px solid ${t.border}`, borderRadius: 8, padding: "8px 12px", cursor: "pointer", fontSize: 20, color: t.text }}>{menuOpen ? "✕" : "☰"}</button>
                    </div>
                </nav>
                {menuOpen && (
                    <div style={{ background: t.cardBg, borderTop: `1px solid ${t.border}`, padding: "16px 24px", display: "flex", flexDirection: "column", gap: 8 }}>
                        {NAV_LINKS.map(l => <button key={l} className="nav-link" style={{ textAlign: "left", padding: "12px 0", fontSize: 16, borderBottom: `1px solid ${t.border}`, color: t.text }} onClick={() => scrollTo(l.toLowerCase().replace(" ", "-"))}>{l}</button>)}
                        <button className="btn-primary" style={{ marginTop: 8 }} onClick={() => scrollTo("contact")}>Get Free Quote</button>
                    </div>
                )}
            </header>

            {/* HERO */}
            <section className="dot-pattern" style={{ minHeight: "92vh", display: "flex", alignItems: "center", padding: "80px 24px 60px", position: "relative", overflow: "hidden" }}>
                <div style={{ position: "absolute", top: "20%", right: "8%", width: 400, height: 400, borderRadius: "50%", background: `radial-gradient(circle, ${t.orb1}, transparent 70%)`, pointerEvents: "none" }} />
                <div style={{ position: "absolute", bottom: "10%", left: "5%", width: 300, height: 300, borderRadius: "50%", background: `radial-gradient(circle, ${t.orb2}, transparent 70%)`, pointerEvents: "none" }} />
                <div className="hero-grid" style={{ maxWidth: 1200, margin: "0 auto", width: "100%", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "center" }}>
                    <div>
                        <div className="hero-badge"><span>⭐</span> Rated #1 Movers in India 2024</div>
                        <h1 style={{ fontSize: "clamp(36px, 5vw, 62px)", fontWeight: 800, lineHeight: 1.1, letterSpacing: "-0.03em", color: t.text, marginBottom: 20, fontFamily: "'Fraunces', serif" }}>
                            Moving Made <span style={{ color: t.accent }}>Simple,</span><br />Safe & Reliable
                        </h1>
                        <p style={{ fontSize: 17, lineHeight: 1.7, color: t.textMuted, marginBottom: 36, maxWidth: 480 }}>
                            India's most trusted packers and movers — serving 50+ cities with 15,000+ successful relocations. Your belongings, our responsibility.
                        </p>
                        <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
                            <button className="btn-primary" onClick={() => scrollTo("contact")}>Get Free Quote →</button>
                            <button className="btn-outline" onClick={() => scrollTo("services")}>Our Services</button>
                        </div>
                        <div style={{ display: "flex", gap: 32, marginTop: 48, flexWrap: "wrap" }}>
                            {STATS.map(s => (
                                <div key={s.label}>
                                    <div style={{ fontSize: 26, fontWeight: 800, color: t.accent }}>{s.value}</div>
                                    <div style={{ fontSize: 12, color: t.textMuted, fontWeight: 500, marginTop: 2 }}>{s.label}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div style={{ display: "flex", justifyContent: "center", alignItems: "center", position: "relative" }}>
                        <div className="float-anim" style={{ textAlign: "center" }}>
                            <div className="truck-section" style={{ fontSize: 140, lineHeight: 1, filter: `drop-shadow(0 16px 40px ${t.accentShadow})` }}>🚛</div>
                            <div style={{ display: "flex", gap: 12, justifyContent: "center", marginTop: 24, flexWrap: "wrap" }}>
                                {["GPS Tracked", "Fully Insured", "On-Time"].map(b => (
                                    <span key={b} style={{ padding: "6px 14px", borderRadius: 20, background: t.badgeBg, border: `1px solid ${t.badgeBorder}`, fontSize: 12, fontWeight: 600, color: t.accent }}>{b}</span>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* SERVICES */}
            <section id="services" style={{ padding: "96px 24px", background: t.sectionAlt }}>
                <div style={{ maxWidth: 1200, margin: "0 auto" }}>
                    <div ref={setRef("svc-head")} className={`fade-up${visible["svc-head"] ? " in" : ""}`} style={{ textAlign: "center", marginBottom: 60 }}>
                        <div style={{ display: "inline-block", padding: "6px 16px", borderRadius: 20, background: t.badgeBg, border: `1px solid ${t.badgeBorder}`, fontSize: 12, fontWeight: 600, color: t.accent, marginBottom: 16, letterSpacing: "0.06em", textTransform: "uppercase" }}>What We Offer</div>
                        <h2 style={{ fontSize: "clamp(28px, 4vw, 44px)", fontWeight: 800, letterSpacing: "-0.03em", color: t.text, fontFamily: "'Fraunces', serif" }}>Our Services</h2>
                        <p style={{ fontSize: 16, color: t.textMuted, marginTop: 12, maxWidth: 480, margin: "12px auto 0" }}>Comprehensive moving solutions tailored to every need — from single rooms to entire offices.</p>
                    </div>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 24 }}>
                        {SERVICES.map((s, i) => (
                            <div key={s.title} ref={setRef(`svc-${i}`)} className={`fade-up stagger-${i + 1}${visible[`svc-${i}`] ? " in" : ""} card-hover`}
                                style={{ background: t.cardBg, border: `1px solid ${t.border}`, borderRadius: 16, padding: "28px 24px", cursor: "default" }}>
                                <div style={{ fontSize: 40, marginBottom: 16 }}>{s.icon}</div>
                                <h3 style={{ fontSize: 18, fontWeight: 700, color: t.text, marginBottom: 10 }}>{s.title}</h3>
                                <p style={{ fontSize: 14, color: t.textMuted, lineHeight: 1.65, marginBottom: 16 }}>{s.desc}</p>
                                <div>{s.tags.map(t2 => <span key={t2} className="tag">{t2}</span>)}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* WHY US */}
            <section id="why-us" style={{ padding: "96px 24px" }}>
                <div style={{ maxWidth: 1200, margin: "0 auto" }}>
                    <div ref={setRef("why-head")} className={`fade-up${visible["why-head"] ? " in" : ""}`} style={{ marginBottom: 60, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48, alignItems: "center" }}>
                        <div>
                            <div style={{ display: "inline-block", padding: "6px 16px", borderRadius: 20, background: t.badgeBg, border: `1px solid ${t.badgeBorder}`, fontSize: 12, fontWeight: 600, color: t.accent, marginBottom: 16, letterSpacing: "0.06em", textTransform: "uppercase" }}>Why Choose Us</div>
                            <h2 style={{ fontSize: "clamp(28px, 4vw, 44px)", fontWeight: 800, letterSpacing: "-0.03em", color: t.text, fontFamily: "'Fraunces', serif" }}>Trusted by Thousands of Families</h2>
                        </div>
                        <p style={{ fontSize: 16, color: t.textMuted, lineHeight: 1.75 }}>
                            We don't just move boxes — we move lives. Every item is handled with the care it deserves, backed by a team of trained professionals and a commitment to excellence.
                        </p>
                    </div>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 24 }}>
                        {WHY_US.map((w, i) => (
                            <div key={w.title} ref={setRef(`why-${i}`)} className={`fade-up stagger-${i + 1}${visible[`why-${i}`] ? " in" : ""} card-hover`}
                                style={{ background: t.cardBg, border: `1px solid ${t.border}`, borderRadius: 16, padding: "28px 24px" }}>
                                <div style={{ fontSize: 36, marginBottom: 16 }}>{w.icon}</div>
                                <h3 style={{ fontSize: 17, fontWeight: 700, color: t.text, marginBottom: 8 }}>{w.title}</h3>
                                <p style={{ fontSize: 14, color: t.textMuted, lineHeight: 1.65 }}>{w.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* TESTIMONIALS BANNER */}
            <section style={{ background: t.accentBg, padding: "64px 24px", borderTop: `1px solid ${t.border}`, borderBottom: `1px solid ${t.border}` }}>
                <div style={{ maxWidth: 900, margin: "0 auto", textAlign: "center" }}>
                    <div style={{ fontSize: 24, marginBottom: 12 }}>⭐⭐⭐⭐⭐</div>
                    <blockquote style={{ fontSize: "clamp(18px, 3vw, 26px)", fontWeight: 500, color: t.text, lineHeight: 1.5, fontFamily: "'Fraunces', serif", fontStyle: "italic", marginBottom: 20 }}>
                        "SwiftMove handled our entire 3-BHK relocation from Mumbai to Pune flawlessly. Every item arrived safe, on time, and unpacked with care. Truly stress-free."
                    </blockquote>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 12 }}>
                        <div style={{ width: 44, height: 44, borderRadius: "50%", background: t.accent, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 700, fontSize: 16 }}>PK</div>
                        <div style={{ textAlign: "left" }}>
                            <div style={{ fontWeight: 600, color: t.text, fontSize: 15 }}>Priya Kapoor</div>
                            <div style={{ fontSize: 13, color: t.textMuted }}>Mumbai → Pune Relocation</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CONTACT FORM */}
            <section id="contact" style={{ padding: "96px 24px", background: t.sectionAlt }}>
                <div style={{ maxWidth: 640, margin: "0 auto" }}>
                    <div ref={setRef("contact-head")} className={`fade-up${visible["contact-head"] ? " in" : ""}`} style={{ textAlign: "center", marginBottom: 48 }}>
                        <div style={{ display: "inline-block", padding: "6px 16px", borderRadius: 20, background: t.badgeBg, border: `1px solid ${t.badgeBorder}`, fontSize: 12, fontWeight: 600, color: t.accent, marginBottom: 16, letterSpacing: "0.06em", textTransform: "uppercase" }}>Get In Touch</div>
                        <h2 style={{ fontSize: "clamp(28px, 4vw, 44px)", fontWeight: 800, letterSpacing: "-0.03em", color: t.text, fontFamily: "'Fraunces', serif" }}>Book Your Free Quote</h2>
                        <p style={{ fontSize: 15, color: t.textMuted, marginTop: 12 }}>Fill in your details and our team will reach out within 30 minutes.</p>
                    </div>
                    <div ref={setRef("contact-form")} className={`fade-up stagger-2${visible["contact-form"] ? " in" : ""}`}
                        style={{ background: t.cardBg, border: `1px solid ${t.border}`, borderRadius: 20, padding: "40px 36px" }}>
                        {submitted ? (
                            <div style={{ textAlign: "center", padding: "24px 0" }}>
                                <div style={{ fontSize: 56, marginBottom: 16 }}>✅</div>
                                <h3 style={{ fontSize: 22, fontWeight: 700, color: t.text, marginBottom: 8 }}>Request Received!</h3>
                                <p style={{ color: t.textMuted, lineHeight: 1.65 }}>Thank you, <strong style={{ color: t.text }}>{form.name}</strong>! Our team will call you at {form.phone} within 30 minutes with your free quote.</p>
                                <button className="btn-primary" style={{ marginTop: 24 }} onClick={() => setSubmitted(false)}>Submit Another Request</button>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit}>
                                <div style={{ display: "grid", gap: 20 }}>
                                    <div>
                                        <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: t.textMuted, marginBottom: 8, letterSpacing: "0.03em" }}>Full Name *</label>
                                        <input type="text" placeholder="e.g. Ramesh Sharma" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
                                    </div>
                                    <div>
                                        <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: t.textMuted, marginBottom: 8, letterSpacing: "0.03em" }}>Phone Number *</label>
                                        <input type="tel" placeholder="+91 98765 43210" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} required pattern="[0-9+\-\s]{7,15}" />
                                    </div>
                                    <div>
                                        <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: t.textMuted, marginBottom: 8, letterSpacing: "0.03em" }}>Service Required *</label>
                                        <select value={form.service} onChange={e => setForm({ ...form, service: e.target.value })} required>
                                            <option value="">Select a service...</option>
                                            {SERVICES.map(s => <option key={s.title} value={s.title}>{s.icon} {s.title}</option>)}
                                        </select>
                                    </div>
                                    <div>
                                        <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: t.textMuted, marginBottom: 8, letterSpacing: "0.03em" }}>Current City</label>
                                        <input type="text" placeholder="e.g. Delhi, Mumbai, Bangalore..." value={form.city} onChange={e => setForm({ ...form, city: e.target.value })} />
                                    </div>
                                    <button className="btn-primary" type="submit" style={{ width: "100%", padding: "15px", fontSize: 16 }}>
                                        Get Free Quote — No Obligation
                                    </button>
                                    <p style={{ fontSize: 12, color: t.textMuted, textAlign: "center" }}>🔒 Your information is 100% secure and never shared.</p>
                                </div>
                            </form>
                        )}
                    </div>
                </div>
            </section>

            {/* FOOTER */}
            <footer style={{ background: dark ? "#0a0a0a" : "#0f172a", color: "#94a3b8", padding: "60px 24px 32px" }}>
                <div style={{ maxWidth: 1200, margin: "0 auto" }}>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 48, marginBottom: 48 }}>
                        <div>
                            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
                                <span style={{ fontSize: 26 }}>🚛</span>
                                <div>
                                    <div style={{ fontSize: 18, fontWeight: 800, color: "#fff" }}>SwiftMove</div>
                                    <div style={{ fontSize: 10, color: "#f97316", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase" }}>Packers & Movers</div>
                                </div>
                            </div>
                            <p style={{ fontSize: 14, lineHeight: 1.7 }}>India's most trusted relocation partner, serving families and businesses since 2012.</p>
                        </div>
                        <div>
                            <h4 style={{ color: "#fff", fontWeight: 600, marginBottom: 16, fontSize: 15 }}>Services</h4>
                            {SERVICES.map(s => <div key={s.title} style={{ fontSize: 14, marginBottom: 10, cursor: "pointer", transition: "color 0.2s" }} onMouseOver={e => e.target.style.color = "#f97316"} onMouseOut={e => e.target.style.color = "#94a3b8"}>{s.title}</div>)}
                        </div>
                        <div>
                            <h4 style={{ color: "#fff", fontWeight: 600, marginBottom: 16, fontSize: 15 }}>Company</h4>
                            {["About Us", "Careers", "Blog", "Press", "Partners"].map(l => <div key={l} style={{ fontSize: 14, marginBottom: 10, cursor: "pointer", transition: "color 0.2s" }} onMouseOver={e => e.target.style.color = "#f97316"} onMouseOut={e => e.target.style.color = "#94a3b8"}>{l}</div>)}
                        </div>
                        <div>
                            <h4 style={{ color: "#fff", fontWeight: 600, marginBottom: 16, fontSize: 15 }}>Contact</h4>
                            <div style={{ fontSize: 14, marginBottom: 10 }}>📞 1800-000-MOVE</div>
                            <div style={{ fontSize: 14, marginBottom: 10 }}>✉️ hello@swiftmove.in</div>
                            <div style={{ fontSize: 14, marginBottom: 10 }}>📍 New Delhi, India</div>
                            <div style={{ fontSize: 14 }}>🕐 Mon–Sat, 8am – 8pm</div>
                        </div>
                    </div>
                    <div style={{ borderTop: "1px solid #1e293b", paddingTop: 28, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16 }}>
                        <p style={{ fontSize: 13 }}>© 2024 SwiftMove Packers & Movers. All rights reserved.</p>
                        <div style={{ display: "flex", gap: 24 }}>
                            {["Privacy Policy", "Terms of Service", "Sitemap"].map(l => <span key={l} style={{ fontSize: 13, cursor: "pointer" }}>{l}</span>)}
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
}

const themes = {
    light: {
        bg: "#ffffff",
        text: "#0f172a",
        textMuted: "#64748b",
        cardBg: "#ffffff",
        sectionAlt: "#f8fafc",
        border: "#e2e8f0",
        accent: "#f97316",
        accentHover: "#ea6c00",
        accentShadow: "rgba(249,115,22,0.3)",
        accentGlow: "rgba(249,115,22,0.12)",
        accentBg: "#fff7f0",
        inputBg: "#ffffff",
        toggleBg: "#f1f5f9",
        badgeBg: "#fff7f0",
        badgeBorder: "#fed7aa",
        tagBg: "#f1f5f9",
        tagText: "#475569",
        orb1: "rgba(249,115,22,0.06)",
        orb2: "rgba(249,115,22,0.04)",
    },
    dark: {
        bg: "#0c0c0e",
        text: "#f1f5f9",
        textMuted: "#94a3b8",
        cardBg: "#141416",
        sectionAlt: "#0f0f12",
        border: "#1e1e24",
        accent: "#f97316",
        accentHover: "#fb923c",
        accentShadow: "rgba(249,115,22,0.4)",
        accentGlow: "rgba(249,115,22,0.15)",
        accentBg: "#1a0f08",
        inputBg: "#1a1a20",
        toggleBg: "#1e1e24",
        badgeBg: "#1a0f08",
        badgeBorder: "#7c2d12",
        tagBg: "#1e1e24",
        tagText: "#94a3b8",
        orb1: "rgba(249,115,22,0.08)",
        orb2: "rgba(249,115,22,0.05)",
    },
};