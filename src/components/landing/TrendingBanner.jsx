import Icon               from "../ui/Icon";
import { TRENDING_TECH }  from "../../data/mockData";

export default function TrendingBanner() {
  return (
    <section style={{ maxWidth: 1100, margin: "0 auto", padding: "0 24px 80px" }}>
      <div className="glass" style={{ borderRadius: 20, padding: 28 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 18 }}>
          <Icon name="trending" size={16} />
          <span className="font-display" style={{ fontWeight: 700, fontSize: 15 }}>Trending at This Event</span>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
          {TRENDING_TECH.map((t, i) => (
            <span key={t} className="tag" style={{ fontSize: 13, padding: "6px 14px" }}>
              #{i + 1} {t}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
