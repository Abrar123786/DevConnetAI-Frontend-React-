import SkillsChart          from "../components/ai/SkillsChart";
import EnergyScore          from "../components/ai/EnergyScore";
import AITips               from "../components/ai/AITips";
import IcebreakersPanel     from "../components/ai/IcebreakersPanel";
import TrendingTech         from "../components/ai/TrendingTech";
import SuggestedConnections from "../components/ai/SuggestedConnections";
import Icon                 from "../components/ui/Icon";
import { TOP_SKILLS, AI_TIPS, ICEBREAKERS, TRENDING_TECH, ATTENDEES } from "../data/mockData";

export default function AIPanel() {
  return (
    <div style={{ maxWidth: 1100, margin: "0 auto", padding: "88px 24px 48px" }}>
      <div style={{ marginBottom: 32 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
          <Icon name="brain" size={22} />
          <h1 className="font-display" style={{ fontSize: 32, fontWeight: 800, letterSpacing: "-0.02em" }}>
            AI Crowd <span className="grad-text">Intelligence</span>
          </h1>
        </div>
        <p style={{ color: "var(--text-muted)", fontSize: 15 }}>
          Real-time insights synthesised from 1,240 attendee profiles
        </p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(320px,1fr))", gap: 20 }}>
        <SkillsChart          skills={TOP_SKILLS} />
        <EnergyScore          score={87} />
        <SuggestedConnections attendees={ATTENDEES.slice(0, 3)} />
        <AITips               tips={AI_TIPS} />
        <IcebreakersPanel     icebreakers={ICEBREAKERS} />
        <TrendingTech         technologies={TRENDING_TECH} />
      </div>
    </div>
  );
}
