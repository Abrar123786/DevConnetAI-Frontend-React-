import Icon from "../ui/Icon";

const CHIPS = ["All", "Frontend", "Backend", "AI/ML", "Blockchain", "UI/UX"];

export default function SearchFilters({ search, setSearch, filter, setFilter }) {
  return (
    <div style={{ display: "flex", gap: 12, marginBottom: 24, flexWrap: "wrap" }}>
      {/* Search */}
      <div style={{ position: "relative", flex: 1, minWidth: 200 }}>
        <span style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: "var(--text-muted)" }}>
          <Icon name="search" size={15} />
        </span>
        <input
          className="input"
          style={{ paddingLeft: 38 }}
          placeholder="Search attendees by name or role..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Filter chips */}
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        {CHIPS.map((c) => (
          <button
            key={c}
            onClick={() => setFilter(c)}
            style={{
              background: filter === c ? "linear-gradient(135deg,rgba(124,58,237,0.4),rgba(37,99,235,0.3))" : "rgba(255,255,255,0.04)",
              border: `1px solid ${filter === c ? "var(--border-bright)" : "var(--border)"}`,
              color: filter === c ? "var(--purple-light)" : "var(--text-muted)",
              padding: "8px 16px", borderRadius: 8, cursor: "pointer",
              fontSize: 13, fontFamily: "DM Sans, sans-serif", transition: "all 0.15s",
            }}
          >
            {c}
          </button>
        ))}
      </div>
    </div>
  );
}
