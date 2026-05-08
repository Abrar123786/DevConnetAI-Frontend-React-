import StatCounter from "../ui/StatCounter";
import Countdown   from "../ui/Countdown";
import { STATS }   from "../../data/mockData";

export default function HeroSection({ setPage }) {
  return (
    <section
      className="animated-bg"
      style={{ minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "120px 24px 80px", position: "relative", overflow: "hidden", textAlign: "center" }}
    >
      {/* Orbs */}
      <div className="orb orb-purple" style={{ width: 500, height: 500, top: -100, left: -100 }} />
      <div className="orb orb-blue"   style={{ width: 400, height: 400, top: 100, right: -100 }} />
      <div className="orb orb-cyan"   style={{ width: 300, height: 300, bottom: -50, left: "30%" }} />

      <div className="fade-up" style={{ animationDelay: "0s" }}>
        <span className="tag tag-cyan" style={{ marginBottom: 24, display: "inline-flex" }}>
          ✦ AI-Powered Networking · Now in Beta
        </span>
      </div>

      <h1 className="font-display fade-up" style={{ fontSize: "clamp(40px,7vw,88px)", fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1.05, maxWidth: 900, animationDelay: "0.1s" }}>
        Network <span className="grad-text">Smarter</span> at<br />Tech Events
      </h1>

      <p className="fade-up" style={{ color: "var(--text-muted)", fontSize: "clamp(16px,2vw,19px)", maxWidth: 580, lineHeight: 1.7, marginTop: 20, animationDelay: "0.2s" }}>
        DevConnect AI analyses every attendee's profile and surfaces your most valuable connections before you even walk through the door.
      </p>

      <div className="fade-up" style={{ display: "flex", gap: 12, marginTop: 36, flexWrap: "wrap", justifyContent: "center", animationDelay: "0.3s" }}>
        <button className="btn-primary" style={{ padding: "13px 28px", fontSize: 15 }} onClick={() => setPage("dashboard")}>
          Join Event →
        </button>
        <button className="btn-ghost" style={{ padding: "13px 28px", fontSize: 15 }} onClick={() => setPage("dashboard")}>
          Explore Attendees
        </button>
      </div>

      {/* Stats */}
      <div className="glass fade-up" style={{ display: "flex", gap: 48, padding: "28px 48px", borderRadius: 20, marginTop: 64, flexWrap: "wrap", justifyContent: "center", animationDelay: "0.4s" }}>
        {STATS.map((s) => <StatCounter key={s.label} value={s.value} label={s.label} />)}
      </div>

      {/* Countdown */}
      <div className="fade-up" style={{ marginTop: 48, animationDelay: "0.5s" }}>
        <div style={{ color: "var(--text-muted)", fontSize: 12, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 12 }}>
          Next event starts in
        </div>
        <Countdown />
      </div>
    </section>
  );
}
