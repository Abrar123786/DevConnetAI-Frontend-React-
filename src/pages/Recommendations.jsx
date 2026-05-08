import Avatar  from "../components/ui/Avatar";
import Tag     from "../components/ui/Tag";
import { ATTENDEES } from "../data/mockData";

export default function Recommendations({ setPage, setSelectedPerson }) {
  return (
    <div style={{ maxWidth: 1100, margin: "0 auto", padding: "88px 24px 48px" }}>
      <div style={{ marginBottom: 32 }}>
        <h1 className="font-display" style={{ fontSize: 32, fontWeight: 800, letterSpacing: "-0.02em", marginBottom: 8 }}>
          People You Should <span className="grad-text">Meet</span>
        </h1>
        <p style={{ color: "var(--text-muted)", fontSize: 15 }}>
          AI-ranked based on your skills, interests &amp; goals
        </p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(340px,1fr))", gap: 20 }}>
        {ATTENDEES.map((p) => (
          <div key={p.id} className="glass-purple card-hover" style={{ borderRadius: 20, padding: 24 }}>
            <div style={{ display: "flex", gap: 16, alignItems: "flex-start", marginBottom: 16 }}>
              <Avatar src={p.avatar} size={56} online={p.online} />
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: 16 }}>{p.name}</div>
                    <div style={{ color: "var(--text-muted)", fontSize: 13 }}>{p.role} · {p.company}</div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div className="font-display grad-text" style={{ fontSize: 22, fontWeight: 800, lineHeight: 1 }}>{p.match}%</div>
                    <div style={{ fontSize: 10, color: "var(--text-subtle)" }}>match</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Shared interests */}
            <div style={{ background: "rgba(255,255,255,0.04)", borderRadius: 10, padding: "10px 14px", marginBottom: 14 }}>
              <div style={{ fontSize: 11, color: "var(--text-subtle)", marginBottom: 6, letterSpacing: "0.05em", textTransform: "uppercase" }}>Shared Interests</div>
              <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                {p.interests.map((t) => <Tag key={t} variant="cyan">{t}</Tag>)}
              </div>
            </div>

            {/* Skills */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 16 }}>
              {p.skills.slice(0, 3).map((s) => <Tag key={s}>{s}</Tag>)}
            </div>

            <button
              className="btn-primary"
              style={{ width: "100%", justifyContent: "center", display: "flex" }}
              onClick={() => { setSelectedPerson(p); setPage("person-modal"); }}
            >
              View Profile &amp; Connect
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
