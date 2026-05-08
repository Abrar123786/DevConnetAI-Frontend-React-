export default function IcebreakersPanel({ icebreakers }) {
  return (
    <div className="glass" style={{ borderRadius: 20, padding: 28 }}>
      <h3 className="font-display" style={{ fontSize: 16, fontWeight: 700, marginBottom: 4 }}>Suggested Icebreakers</h3>
      <p style={{ color: "var(--text-muted)", fontSize: 12, marginBottom: 20 }}>Context-aware conversation starters</p>
      {icebreakers.map((q, i) => (
        <div key={i} className="glass" style={{ borderRadius: 10, padding: "12px 14px", marginBottom: 10 }}>
          <span style={{ fontSize: 13, color: "var(--text-muted)" }}>💬 {q}</span>
        </div>
      ))}
    </div>
  );
}
