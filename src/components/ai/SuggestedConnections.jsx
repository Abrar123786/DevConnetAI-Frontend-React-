import Avatar from "../ui/Avatar";

export default function SuggestedConnections({ attendees }) {
  return (
    <div className="glass" style={{ borderRadius: 20, padding: 28 }}>
      <h3 className="font-display" style={{ fontSize: 16, fontWeight: 700, marginBottom: 20 }}>Suggested For You</h3>
      {attendees.map((p) => (
        <div key={p.id} style={{ display: "flex", gap: 12, alignItems: "center", marginBottom: 16, paddingBottom: 16, borderBottom: "1px solid var(--border)" }}>
          <Avatar src={p.avatar} size={40} online={p.online} />
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 500, fontSize: 14 }}>{p.name}</div>
            <div style={{ color: "var(--text-muted)", fontSize: 12 }}>{p.role}</div>
          </div>
          <span className="tag tag-cyan" style={{ fontSize: 11 }}>{p.match}%</span>
        </div>
      ))}
    </div>
  );
}
