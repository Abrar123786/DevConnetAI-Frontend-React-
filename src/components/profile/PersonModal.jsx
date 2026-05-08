import { useState } from "react";
import Avatar from "../ui/Avatar";
import Icon   from "../ui/Icon";
import Tag    from "../ui/Tag";

export default function PersonModal({ person, onClose }) {
  const [connected, setConnected] = useState(false);
  if (!person) return null;

  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 200, display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }}>
      {/* Backdrop */}
      <div onClick={onClose} style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.7)", backdropFilter: "blur(6px)" }} />

      {/* Panel */}
      <div className="glass-purple fade-up" style={{ position: "relative", width: "100%", maxWidth: 520, borderRadius: 24, padding: 32, zIndex: 1 }}>
        <button onClick={onClose} style={{ position: "absolute", top: 16, right: 16, background: "rgba(255,255,255,0.07)", border: "none", borderRadius: 8, color: "var(--text-muted)", padding: "6px 8px", cursor: "pointer" }}>
          <Icon name="x" size={16} />
        </button>

        <div style={{ display: "flex", gap: 20, alignItems: "flex-start", marginBottom: 20 }}>
          <Avatar src={person.avatar} size={72} online={person.online} />
          <div>
            <h2 className="font-display" style={{ fontSize: 22, fontWeight: 800, marginBottom: 2 }}>{person.name}</h2>
            <p style={{ color: "var(--text-muted)", fontSize: 14 }}>{person.role} · {person.company}</p>
            <span className="match-badge" style={{ position: "static", display: "inline-block", marginTop: 8 }}>
              {person.match}% Match
            </span>
          </div>
        </div>

        <p style={{ color: "var(--text-muted)", fontSize: 14, lineHeight: 1.7, marginBottom: 20 }}>{person.bio}</p>

        <div style={{ marginBottom: 16 }}>
          <div style={{ fontSize: 11, color: "var(--text-subtle)", marginBottom: 8, textTransform: "uppercase", letterSpacing: "0.08em" }}>Skills</div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>{person.skills.map((s) => <Tag key={s}>{s}</Tag>)}</div>
        </div>

        <div style={{ marginBottom: 24 }}>
          <div style={{ fontSize: 11, color: "var(--text-subtle)", marginBottom: 8, textTransform: "uppercase", letterSpacing: "0.08em" }}>Interests</div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>{person.interests.map((s) => <Tag key={s} variant="blue">{s}</Tag>)}</div>
        </div>

        <div style={{ display: "flex", gap: 10 }}>
          <a href={person.github}   className="btn-ghost" style={{ display: "flex", alignItems: "center", gap: 6, textDecoration: "none", padding: "9px 16px", fontSize: 13 }}><Icon name="github" size={14} /> GitHub</a>
          <a href={person.linkedin} className="btn-ghost" style={{ display: "flex", alignItems: "center", gap: 6, textDecoration: "none", padding: "9px 16px", fontSize: 13, color: "#60a5fa" }}><Icon name="linkedin" size={14} /> LinkedIn</a>
          <button
            className={connected ? "btn-ghost" : "btn-primary"}
            style={{ flex: 1, justifyContent: "center", display: "flex", gap: 6 }}
            onClick={() => setConnected(!connected)}
          >
            {connected ? <><Icon name="check" size={14} /> Connected</> : "Connect →"}
          </button>
        </div>
      </div>
    </div>
  );
}
