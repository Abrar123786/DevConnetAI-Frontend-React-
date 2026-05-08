import Icon from "../ui/Icon";

export default function AISuggestionBox({ suggestion, onRefresh }) {
  return (
    <div style={{ margin: "0 20px 10px", padding: "10px 14px", borderRadius: 10, background: "rgba(124,58,237,0.1)", border: "1px solid rgba(124,58,237,0.2)", display: "flex", alignItems: "center", gap: 10 }}>
      <Icon name="sparkles" size={14} style={{ color: "var(--neon)", flexShrink: 0 }} />
      <span style={{ fontSize: 12, color: "var(--text-muted)", flex: 1 }}>
        AI suggests: <strong style={{ color: "var(--purple-light)" }}>{suggestion}</strong>
      </span>
      <button
        onClick={onRefresh}
        style={{ background: "none", border: "none", color: "var(--text-subtle)", cursor: "pointer", fontSize: 11 }}
      >
        ↻ New
      </button>
    </div>
  );
}
