import Icon from "../ui/Icon";

export default function FloatingAI({ setPage }) {
  return (
    <button
      className="float-btn"
      onClick={() => setPage("ai-panel")}
      title="AI Insights"
      style={{
        position: "fixed", bottom: 28, right: 28, zIndex: 150,
        width: 56, height: 56, borderRadius: "50%",
        background: "linear-gradient(135deg,#7c3aed,#06b6d4)",
        border: "none", cursor: "pointer",
        display: "flex", alignItems: "center", justifyContent: "center",
        boxShadow: "0 8px 32px rgba(124,58,237,0.5)",
        color: "#fff",
      }}
    >
      <Icon name="brain" size={24} />
    </button>
  );
}
