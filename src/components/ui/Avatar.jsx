export default function Avatar({ src, size = 44, online = false }) {
  return (
    <div style={{ position: "relative", width: size, height: size, flexShrink: 0 }}>
      <img
        src={src}
        alt="avatar"
        style={{ width: size, height: size, borderRadius: "50%", background: "#1a1a2e", objectFit: "cover" }}
      />
      {online && <span className="online-dot" />}
    </div>
  );
}
