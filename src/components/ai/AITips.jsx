export default function AITips({ tips }) {
  return (
    <div className="glass-purple" style={{ borderRadius: 20, padding: 28 }}>
      <h3 className="font-display" style={{ fontSize: 16, fontWeight: 700, marginBottom: 4 }}>AI Networking Tips</h3>
      <p style={{ color: "var(--text-muted)", fontSize: 12, marginBottom: 20 }}>Personalised based on your profile</p>
      {tips.map((tip, i) => (
        <div key={i} style={{ display: "flex", gap: 12, marginBottom: 14 }}>
          <div style={{ width: 24, height: 24, borderRadius: 6, background: "linear-gradient(135deg,rgba(124,58,237,0.5),rgba(37,99,235,0.5))", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, fontSize: 11, fontWeight: 700 }}>
            {i + 1}
          </div>
          <p style={{ color: "var(--text-muted)", fontSize: 13, lineHeight: 1.6 }}>{tip}</p>
        </div>
      ))}
    </div>
  );
}
