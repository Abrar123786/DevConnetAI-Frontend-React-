export default function Skeleton({ w = "100%", h = 16, r = 8 }) {
  return <div className="skeleton" style={{ width: w, height: h, borderRadius: r }} />;
}
