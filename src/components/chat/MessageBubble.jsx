export default function MessageBubble({ message }) {
  const isMe = message.sender === "me";
  return (
    <div style={{ display: "flex", justifyContent: isMe ? "flex-end" : "flex-start" }}>
      <div>
        <div
          className={isMe ? "bubble-me" : "bubble-them"}
          style={{ padding: "10px 16px", maxWidth: 380, fontSize: 14, lineHeight: 1.6 }}
        >
          {message.text}
        </div>
        <div style={{ fontSize: 11, color: "var(--text-subtle)", marginTop: 4, textAlign: isMe ? "right" : "left" }}>
          {message.time}
        </div>
      </div>
    </div>
  );
}
