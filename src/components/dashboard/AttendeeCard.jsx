import { useState } from "react";
import Avatar from "../ui/Avatar";
import Icon   from "../ui/Icon";

export default function AttendeeCard({ person, onClick }) {
  const [connected, setConnected] = useState(false);

  return (
    <div
      className="glass card-hover"
      style={{ borderRadius: 20, padding: 20, position: "relative", cursor: "pointer" }}
      onClick={() => onClick?.(person)}
    >
      <span className="match-badge">{person.match}% Match</span>

      <div style={{ display: "flex", gap: 14, alignItems: "flex-start", marginBottom: 14 }}>
        <Avatar src={person.avatar} size={52} online={person.online} />
        <div>
          <div style={{ fontWeight: 600, fontSize: 15 }}>{person.name}</div>
          <div style={{ color: "var(--text-muted)", fontSize: 13 }}>{person.role}</div>
          <div style={{ color: "var(--text-subtle)", fontSize: 12 }}>{person.company}</div>
        </div>
      </div>

      <p style={{ color: "var(--text-muted)", fontSize: 13, lineHeight: 1.6, marginBottom: 14, WebkitLineClamp: 2, overflow: "hidden", display: "-webkit-box", WebkitBoxOrient: "vertical" }}>
        {person.bio}
      </p>

      <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 16 }}>
        {person.skills.map((s) => <span key={s} className="tag">{s}</span>)}
      </div>

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ display: "flex", gap: 8 }}>
          <a href={person.github} onClick={(e) => e.stopPropagation()} style={{ color: "var(--text-muted)", transition: "color 0.15s" }} onMouseEnter={(e) => (e.target.style.color = "var(--text)")} onMouseLeave={(e) => (e.target.style.color = "var(--text-muted)")}>
            <Icon name="github" size={16} />
          </a>
          <a href={person.linkedin} onClick={(e) => e.stopPropagation()} style={{ color: "var(--text-muted)", transition: "color 0.15s" }} onMouseEnter={(e) => (e.target.style.color = "#60a5fa")} onMouseLeave={(e) => (e.target.style.color = "var(--text-muted)")}>
            <Icon name="linkedin" size={16} />
          </a>
        </div>
        <button
          className={connected ? "btn-ghost" : "btn-primary"}
          style={{ padding: "6px 16px", fontSize: 12, display: "flex", alignItems: "center", gap: 4 }}
          onClick={(e) => { e.stopPropagation(); setConnected(!connected); }}
        >
          {connected ? <><Icon name="check" size={12} /> Connected</> : "Connect"}
        </button>
      </div>
    </div>
  );
}
