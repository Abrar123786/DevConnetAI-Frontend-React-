import { useState, useEffect } from "react";

export default function Countdown() {
  const [time, setTime] = useState({ h: 11, m: 47, s: 22 });

  useEffect(() => {
    const id = setInterval(() => {
      setTime(({ h, m, s }) => {
        s--;
        if (s < 0) { s = 59; m--; }
        if (m < 0) { m = 59; h--; }
        if (h < 0) h = 23;
        return { h, m, s };
      });
    }, 1000);
    return () => clearInterval(id);
  }, []);

  const pad = (n) => String(n).padStart(2, "0");

  return (
    <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
      {[{ v: time.h, l: "HRS" }, { v: time.m, l: "MIN" }, { v: time.s, l: "SEC" }].map((t, i) => (
        <div key={i} style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div className="countdown-box">
            <div className="font-display" style={{ fontSize: 24, fontWeight: 700, letterSpacing: "0.05em", lineHeight: 1 }}>
              {pad(t.v)}
            </div>
            <div style={{ fontSize: 9, color: "var(--text-subtle)", letterSpacing: "0.1em", marginTop: 2 }}>
              {t.l}
            </div>
          </div>
          {i < 2 && <span style={{ color: "var(--text-muted)", fontSize: 20, fontWeight: 700, marginTop: -6 }}>:</span>}
        </div>
      ))}
    </div>
  );
}
