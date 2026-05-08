import Avatar from "../ui/Avatar";

export default function ConversationList({ conversations, active, onSelect }) {
  return (
    <div className="glass" style={{ width: 280, borderRadius: "20px 0 0 0", borderRight: "1px solid var(--border)", display: "flex", flexDirection: "column", flexShrink: 0 }}>
      <div style={{ padding: "20px 16px 12px", borderBottom: "1px solid var(--border)" }}>
        <h3 className="font-display" style={{ fontWeight: 700, fontSize: 15, marginBottom: 10 }}>Messages</h3>
        <input className="input" style={{ fontSize: 12 }} placeholder="Search conversations..." />
      </div>

      <div style={{ flex: 1, overflowY: "auto" }}>
        {conversations.map((c) => (
          <div
            key={c.id}
            onClick={() => onSelect(c)}
            style={{
              padding: "14px 16px", display: "flex", gap: 12, alignItems: "center", cursor: "pointer",
              borderBottom: "1px solid var(--border)",
              background: active?.id === c.id ? "rgba(124,58,237,0.12)" : "transparent",
              transition: "background 0.15s",
            }}
          >
            <Avatar src={c.avatar} size={40} online={c.online} />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ fontWeight: 500, fontSize: 13 }}>{c.name}</span>
                <span style={{ fontSize: 11, color: "var(--text-subtle)" }}>{c.time}</span>
              </div>
              <div style={{ color: "var(--text-muted)", fontSize: 12, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                {c.last}
              </div>
            </div>
            {c.unread > 0 && (
              <div style={{ width: 18, height: 18, borderRadius: "50%", background: "var(--purple)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, fontWeight: 700 }}>
                {c.unread}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
