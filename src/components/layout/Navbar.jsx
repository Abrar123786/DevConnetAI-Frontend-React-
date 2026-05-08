import Icon from "../ui/Icon";

const NAV_LINKS = [
  { id: "landing",         label: "Home",       icon: "home"     },
  { id: "dashboard",       label: "Events",     icon: "calendar" },
  { id: "profile",         label: "Profile",    icon: "user"     },
  { id: "chat",            label: "Chat",       icon: "message"  },
  { id: "recommendations", label: "Network",    icon: "star"     },
  { id: "ai-panel",        label: "AI Insights",icon: "brain"    },
];

export default function Navbar({ page, setPage, darkMode, setDarkMode }) {
  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
      borderBottom: "1px solid var(--border)",
      backdropFilter: "blur(20px)",
      background: "rgba(8,8,16,0.85)",
    }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px", display: "flex", alignItems: "center", height: 60 }}>

        {/* Logo */}
        <div style={{ display: "flex", alignItems: "center", gap: 8, cursor: "pointer" }} onClick={() => setPage("landing")}>
          <div style={{ width: 32, height: 32, borderRadius: 8, background: "linear-gradient(135deg,#7c3aed,#2563eb)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Icon name="zap" size={16} />
          </div>
          <span className="font-display" style={{ fontWeight: 700, fontSize: 17, letterSpacing: "-0.01em" }}>
            DevConnect <span className="grad-text-2">AI</span>
          </span>
        </div>

        {/* Links */}
        <div style={{ display: "flex", gap: 2, marginLeft: 32, flex: 1, flexWrap: "wrap" }}>
          {NAV_LINKS.map((l) => (
            <button
              key={l.id}
              onClick={() => setPage(l.id)}
              style={{
                background: page === l.id ? "rgba(124,58,237,0.15)" : "transparent",
                border: "none",
                color: page === l.id ? "var(--purple-light)" : "var(--text-muted)",
                padding: "6px 12px", borderRadius: 8, cursor: "pointer",
                fontSize: 13, fontWeight: 500, fontFamily: "DM Sans, sans-serif",
                display: "flex", alignItems: "center", gap: 6, transition: "all 0.15s",
              }}
            >
              <Icon name={l.icon} size={14} /> {l.label}
            </button>
          ))}
        </div>

        {/* Right */}
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <button onClick={() => setDarkMode(!darkMode)} className="btn-ghost" style={{ padding: "7px 10px" }}>
            <Icon name={darkMode ? "sun" : "moon"} size={15} />
          </button>
          <button className="btn-primary" onClick={() => setPage("dashboard")} style={{ padding: "7px 18px", fontSize: 13 }}>
            Join Event
          </button>
        </div>
      </div>
    </nav>
  );
}
