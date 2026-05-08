import Countdown from "../ui/Countdown";
import Icon      from "../ui/Icon";

export default function EventBanner() {
  return (
    <div style={{
      borderRadius: 24, padding: "36px 32px", marginBottom: 32,
      background: "linear-gradient(135deg,#1a0a2e 0%,#0a1428 60%,#041020 100%)",
      border: "1px solid var(--border-bright)",
      position: "relative", overflow: "hidden",
    }}>
      <div className="orb orb-purple" style={{ width: 300, height: 300, top: -80, right: -80, opacity: 0.3 }} />

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 24, position: "relative" }}>
        <div>
          <span className="tag tag-green" style={{ marginBottom: 12 }}>🔴 Live Now</span>
          <h1 className="font-display" style={{ fontSize: "clamp(22px,4vw,38px)", fontWeight: 800, letterSpacing: "-0.02em", marginBottom: 12 }}>
            Bangalore Tech Summit 2026
          </h1>
          <div style={{ display: "flex", gap: 20, color: "var(--text-muted)", fontSize: 13, flexWrap: "wrap" }}>
            <span style={{ display: "flex", alignItems: "center", gap: 6 }}><Icon name="calendar" size={14} /> May 7 – 9, 2026</span>
            <span style={{ display: "flex", alignItems: "center", gap: 6 }}><Icon name="mappin"   size={14} /> NIMHANS Convention Centre, Bengaluru</span>
            <span style={{ display: "flex", alignItems: "center", gap: 6 }}><Icon name="users"    size={14} /> 1,240 Attendees</span>
          </div>
        </div>
        <Countdown />
      </div>
    </div>
  );
}
