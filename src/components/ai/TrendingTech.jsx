export default function TrendingTech({ technologies }) {
  return (
    <div className="glass" style={{ borderRadius: 20, padding: 28 }}>
      <h3 className="font-display" style={{ fontSize: 16, fontWeight: 700, marginBottom: 20 }}>Trending Technologies</h3>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
        {technologies.map((t, i) => (
          <span
            key={t}
            className="tag"
            style={{
              fontSize: `${11 + (technologies.length - i) * 0.3}px`,
              padding: `${4 + (technologies.length - i) * 0.5}px ${10 + (technologies.length - i)}px`,
            }}
          >
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}
