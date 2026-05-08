import Icon            from "../ui/Icon";
import { FEATURES }    from "../../data/mockData";

export default function FeaturesSection() {
  return (
    <section style={{ maxWidth: 1100, margin: "0 auto", padding: "80px 24px" }}>
      <div style={{ textAlign: "center", marginBottom: 56 }}>
        <h2 className="font-display" style={{ fontSize: "clamp(28px,4vw,48px)", fontWeight: 800, letterSpacing: "-0.02em" }}>
          Everything you need to <span className="grad-text">connect</span>
        </h2>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))", gap: 20 }}>
        {FEATURES.map((f, i) => (
          <div key={i} className="glass-purple card-hover" style={{ borderRadius: 20, padding: 28 }}>
            <div style={{ width: 44, height: 44, borderRadius: 12, background: "linear-gradient(135deg,rgba(124,58,237,0.4),rgba(37,99,235,0.4))", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 16, color: "var(--purple-light)" }}>
              <Icon name={f.icon} size={22} />
            </div>
            <h3 className="font-display" style={{ fontSize: 18, fontWeight: 700, marginBottom: 8 }}>{f.title}</h3>
            <p style={{ color: "var(--text-muted)", fontSize: 14, lineHeight: 1.7 }}>{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
