import { TESTIMONIALS } from "../../data/mockData";

export default function TestimonialsSection() {
  return (
    <section style={{ maxWidth: 1100, margin: "0 auto", padding: "0 24px 80px" }}>
      <h2 className="font-display" style={{ textAlign: "center", fontSize: "clamp(24px,3.5vw,40px)", fontWeight: 800, marginBottom: 40, letterSpacing: "-0.02em" }}>
        Loved by <span className="grad-text">builders</span>
      </h2>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: 20 }}>
        {TESTIMONIALS.map((t, i) => (
          <div key={i} className="glass-purple card-hover" style={{ borderRadius: 20, padding: 28 }}>
            <p style={{ color: "var(--text-muted)", fontSize: 15, lineHeight: 1.7, fontStyle: "italic", marginBottom: 20 }}>
              "{t.text}"
            </p>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <img src={t.avatar} alt="" style={{ width: 40, height: 40, borderRadius: "50%", background: "#1a1a2e" }} />
              <div>
                <div style={{ fontWeight: 600, fontSize: 14 }}>{t.name}</div>
                <div style={{ color: "var(--text-muted)", fontSize: 12 }}>{t.role}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
