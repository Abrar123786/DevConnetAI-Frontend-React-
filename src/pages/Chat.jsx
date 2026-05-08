import { useState, useRef, useEffect } from "react";
import ConversationList from "../components/chat/ConversationList";
import MessageBubble    from "../components/chat/MessageBubble";
import AISuggestionBox  from "../components/chat/AISuggestionBox";
import Avatar           from "../components/ui/Avatar";
import Icon             from "../components/ui/Icon";
import { CONVERSATIONS, MESSAGES, AI_SUGGESTIONS } from "../data/mockData";

export default function Chat() {
  const [active, setActive]       = useState(CONVERSATIONS[0]);
  const [messages, setMessages]   = useState(MESSAGES);
  const [draft, setDraft]         = useState("");
  const [suggestion, setSuggestion] = useState(AI_SUGGESTIONS[0]);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  function send() {
    if (!draft.trim()) return;
    setMessages((prev) => [
      ...prev,
      {
        id: Date.now(),
        sender: "me",
        text: draft,
        time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      },
    ]);
    setDraft("");
  }

  function refreshSuggestion() {
    setSuggestion(AI_SUGGESTIONS[Math.floor(Math.random() * AI_SUGGESTIONS.length)]);
  }

  return (
    <div style={{ maxWidth: 1100, margin: "0 auto", padding: "72px 24px 0", height: "calc(100vh - 72px)", display: "flex", gap: 0 }}>
      {/* Sidebar */}
      <ConversationList
        conversations={CONVERSATIONS}
        active={active}
        onSelect={setActive}
      />

      {/* Main chat area */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", borderRadius: "0 20px 0 0", border: "1px solid var(--border)", borderLeft: "none", background: "rgba(8,8,16,0.6)" }}>

        {/* Header */}
        <div style={{ padding: "16px 20px", borderBottom: "1px solid var(--border)", display: "flex", alignItems: "center", gap: 12 }}>
          <Avatar src={active.avatar} size={36} online={active.online} />
          <div>
            <div style={{ fontWeight: 600, fontSize: 14 }}>{active.name}</div>
            <div style={{ fontSize: 11, color: active.online ? "#34d399" : "var(--text-subtle)" }}>
              {active.online ? "Online" : "Offline"}
            </div>
          </div>
        </div>

        {/* Messages */}
        <div className="chat-scroll" style={{ flex: 1, padding: 20, display: "flex", flexDirection: "column", gap: 12 }}>
          {messages.map((m) => <MessageBubble key={m.id} message={m} />)}
          <div ref={bottomRef} />
        </div>

        {/* AI suggestion */}
        <AISuggestionBox suggestion={suggestion} onRefresh={refreshSuggestion} />

        {/* Input row */}
        <div style={{ padding: "0 20px 20px", display: "flex", gap: 10 }}>
          <input
            className="input"
            style={{ flex: 1 }}
            placeholder="Type a message..."
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && send()}
          />
          <button className="btn-primary" onClick={send} style={{ padding: "10px 16px" }}>
            <Icon name="send" size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
