export default function EnergyScore({ score = 87 }) {
  const r = 60;
  const circumference = 2 * Math.PI * r;

  return (
    <div className="glass-purple" style={{ borderRadius: 20, padding: 28, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center" }}>
      <div style={{ fontSize: 13, color: "var(--text-muted)", marginBottom: 16, letterSpacing: "0.08em", textTransform: "uppercase" }}>
        Event Energy Score
      </div>

      <div style={{ position: "relative", width: 140, height: 140 }}>
        <svg width="140" height="140" viewBox="0 0 140 140">
          <defs>
            <linearGradient id="energyGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%"   stopColor="#7c3aed" />
              <stop offset="100%" stopColor="#06b6d4" />
            </linearGradient>
          </defs>
          <circle cx="70" cy="70" r={r} fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth="12" />
          <circle
            cx="70" cy="70" r={r} fill="none"
            stroke="url(#energyGrad)" strokeWidth="12"
            strokeDasharray={`${circumference * score / 100} ${circumference}`}
            strokeLinecap="round"
            strokeDashoffset={circumference * 0.25}
            style={{ transition: "stroke-dasharray 1.5s ease" }}
          />
        </svg>
        <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
          <div className="font-display grad-text" style={{ fontSize: 36, fontWeight: 800, lineHeight: 1 }}>{score}</div>
          <div style={{ fontSize: 11, color: "var(--text-muted)" }}>/ 100</div>
        </div>
      </div>

      <p style={{ marginTop: 16, fontSize: 14, color: "var(--text-muted)" }}>
        🔥 High-energy crowd. Ideal for deep dives &amp; spontaneous collab.
      </p>
    </div>
  );
}
