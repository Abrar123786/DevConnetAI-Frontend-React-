export default function SkillsChart({ skills }) {
  return (
    <div className="glass" style={{ borderRadius: 20, padding: 28 }}>
      <h3 className="font-display" style={{ fontSize: 16, fontWeight: 700, marginBottom: 20 }}>Most Common Skills</h3>
      {skills.map((s) => (
        <div key={s.skill} style={{ marginBottom: 16 }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
            <span style={{ fontSize: 13, fontWeight: 500 }}>{s.skill}</span>
            <span style={{ fontSize: 12, color: "var(--text-muted)" }}>{s.pct}%</span>
          </div>
          <div style={{ background: "rgba(255,255,255,0.06)", borderRadius: 4, height: 6, overflow: "hidden" }}>
            <div
              className="prog-bar energy-bar"
              style={{ width: `${s.pct}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
