import { useState, useEffect, useRef } from "react";

function useCountUp(target, duration = 1600) {
  const [count, setCount] = useState(0);
  const started = useRef(false);
  useEffect(() => {
    if (started.current) return;
    started.current = true;
    const step = target / (duration / 16);
    let cur = 0;
    const interval = setInterval(() => {
      cur = Math.min(cur + step, target);
      setCount(Math.floor(cur));
      if (cur >= target) clearInterval(interval);
    }, 16);
    return () => clearInterval(interval);
  }, [target, duration]);
  return count;
}

export default function StatCounter({ value, label }) {
  const count = useCountUp(value);
  return (
    <div style={{ textAlign: "center" }}>
      <div className="font-display grad-text" style={{ fontSize: 36, fontWeight: 800, lineHeight: 1 }}>
        {count.toLocaleString()}+
      </div>
      <div style={{ color: "var(--text-muted)", fontSize: 13, marginTop: 4 }}>{label}</div>
    </div>
  );
}
