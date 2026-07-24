"use client";
import React, { useState, useRef, useEffect } from "react";

export default function WhatsAppChatbot() {
  const [mounted, setMounted] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [mode, setMode] = useState("options"); // "options" | "ai"
  const [messages, setMessages] = useState([
    { role: "assistant", content: "Hey there! 👋 I'm Abdiwali's assistant. Ask me anything about his engineering projects, EV research, or skills!" }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const chatEndRef = useRef(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  const whatsappNumber = "252612041117";
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent("Hello Abdiwali, I saw your engineering portfolio and would like to connect.")}`;

  useEffect(() => {
    if (mode === "ai") {
      chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, mode]);

  if (!mounted) return null;

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userText = input.trim();
    const updatedMessages = [...messages, { role: "user", content: userText }];
    setMessages(updatedMessages);
    setInput("");
    setLoading(true);

    try {
      let reply = "";
      try {
        const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            messages: updatedMessages.map((m) => ({ role: m.role, content: m.content })),
          }),
        });

        if (res.ok) {
          const data = await res.json();
          if (data.reply) reply = data.reply;
        }
      } catch (e) {}

      // Fallback: Direct API call if /api/chat endpoint is unreachable (e.g. static CDN host)
      if (!reply) {
        const directRes = await fetch("https://api.deepseek.com/chat/completions", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: "Bearer sk-f6c446e8a2c844fc8df572752a4ef4ec",
          },
          body: JSON.stringify({
            model: "deepseek-chat",
            messages: [
              {
                role: "system",
                content: "You are Abdiwali's friendly personal assistant on WhatsApp. Text like a real human: warm, super brief, natural, max 2 sentences (25 words max). Key Facts: Electrical & Power Systems Engineer (SNU #1, 117/120), Scopus EV research, 150kW solar project, ETAP, MATLAB. Email: mr.abdiwalihussein@gmail.com | WhatsApp: +252 61 2041117.",
              },
              ...updatedMessages.map((m) => ({ role: m.role, content: m.content })),
            ],
            temperature: 0.8,
            max_tokens: 80,
          }),
        });

        if (directRes.ok) {
          const directData = await directRes.json();
          reply = directData.choices?.[0]?.message?.content || "";
        }
      }

      if (reply) {
        setMessages((prev) => [...prev, { role: "assistant", content: reply }]);
      } else {
        setMessages((prev) => [
          ...prev,
          { role: "assistant", content: "Hey! I'm having a brief connection issue. Feel free to text Abdiwali directly on WhatsApp!" },
        ]);
      }
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: "Feel free to click 'Connect with Real Person' to message Abdiwali directly on WhatsApp!" },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Floating WhatsApp Action Button (NO text pill) */}
      <div
        style={{
          position: "fixed",
          bottom: "24px",
          right: "24px",
          zIndex: 99999,
        }}
      >
        <button
          onClick={() => setIsOpen(!isOpen)}
          aria-label="WhatsApp Support"
          style={{
            width: "60px",
            height: "60px",
            borderRadius: "50%",
            background: "#25D366",
            border: "none",
            boxShadow: "0 10px 25px rgba(37, 211, 102, 0.45)",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transition: "all 0.25s ease-in-out",
            position: "relative",
          }}
        >
          {/* Online status green dot */}
          <span
            style={{
              position: "absolute",
              top: "2px",
              right: "2px",
              width: "14px",
              height: "14px",
              borderRadius: "50%",
              background: "#00FF66",
              border: "2px solid #ffffff",
            }}
          />

          {isOpen ? (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          ) : (
            <svg width="34" height="34" viewBox="0 0 24 24" fill="#ffffff">
              <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-1.146 4.195 4.305-1.129z" />
            </svg>
          )}
        </button>
      </div>

      {/* WhatsApp Minimal Window */}
      {isOpen && (
        <div
          style={{
            position: "fixed",
            bottom: "96px",
            right: "24px",
            width: "350px",
            maxWidth: "calc(100vw - 32px)",
            height: "470px",
            background: "#0b141a",
            borderRadius: "16px",
            boxShadow: "0 20px 50px rgba(0,0,0,0.75)",
            zIndex: 99999,
            display: "flex",
            flexDirection: "column",
            overflow: "hidden",
            border: "1px solid #202c33",
            fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
          }}
        >
          {/* Header */}
          <div
            style={{
              background: "#202c33",
              color: "#e9edef",
              padding: "12px 16px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              borderBottom: "1px solid #111b21",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <div
                style={{
                  width: "36px",
                  height: "36px",
                  borderRadius: "50%",
                  background: "#00a884",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="#ffffff">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-1.146 4.195 4.305-1.129z" />
                </svg>
              </div>
              <div>
                <div style={{ fontSize: "0.92rem", fontWeight: "600", color: "#e9edef" }}>
                  A.Gabayre Engineering
                </div>
                <div style={{ fontSize: "0.72rem", color: "#00a884", display: "flex", alignItems: "center", gap: "4px" }}>
                  <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#00a884" }}></span>
                  online
                </div>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              style={{ background: "none", border: "none", color: "#8696a0", fontSize: "1.3rem", cursor: "pointer" }}
            >
              ✕
            </button>
          </div>

          {/* Options View */}
          {mode === "options" && (
            <div style={{ padding: "18px", display: "flex", flexDirection: "column", justifyContent: "space-between", flex: 1, background: "#0b141a" }}>
              <div>
                <div
                  style={{
                    background: "#202c33",
                    color: "#e9edef",
                    padding: "12px 14px",
                    borderRadius: "8px",
                    fontSize: "0.85rem",
                    lineHeight: "1.45",
                    marginBottom: "18px",
                    borderLeft: "3px solid #00a884",
                  }}
                >
                  Hi! Welcome to Abdiwali Hussein's Engineering Portfolio. Select an option below to connect:
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                  {/* WhatsApp Direct */}
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                      background: "#00a884",
                      color: "#ffffff",
                      padding: "12px 16px",
                      borderRadius: "8px",
                      textDecoration: "none",
                      fontWeight: "600",
                      fontSize: "0.85rem",
                    }}
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="#ffffff">
                      <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-1.146 4.195 4.305-1.129z" />
                    </svg>
                    <span>Connect with Real Person</span>
                  </a>

                  {/* Chat with AI */}
                  <button
                    onClick={() => setMode("ai")}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                      background: "#202c33",
                      color: "#e9edef",
                      padding: "12px 16px",
                      borderRadius: "8px",
                      border: "1px solid #2a3942",
                      fontWeight: "600",
                      fontSize: "0.85rem",
                      cursor: "pointer",
                    }}
                  >
                    <span>🤖</span>
                    <span>Chat with AI Assistant</span>
                  </button>
                </div>
              </div>

              <div style={{ textAlign: "center", fontSize: "0.7rem", color: "#8696a0" }}>
                WhatsApp +252 61 2041117
              </div>
            </div>
          )}

          {/* AI Interactive Chat View */}
          {mode === "ai" && (
            <div style={{ display: "flex", flexDirection: "column", flex: 1, background: "#0b141a" }}>
              {/* Back Bar */}
              <div style={{ padding: "6px 12px", background: "#111b21", borderBottom: "1px solid #202c33", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: "0.72rem", color: "#00a884", fontWeight: "600" }}>AI Assistant</span>
                <button
                  onClick={() => setMode("options")}
                  style={{ background: "none", border: "none", color: "#8696a0", fontSize: "0.72rem", cursor: "pointer", textDecoration: "underline" }}
                >
                  ← Options
                </button>
              </div>

              {/* Messages Area */}
              <div style={{ flex: 1, padding: "12px", overflowY: "auto", display: "flex", flexDirection: "column", gap: "8px" }}>
                {messages.map((m, i) => (
                  <div
                    key={i}
                    style={{
                      alignSelf: m.role === "user" ? "flex-end" : "flex-start",
                      maxWidth: "82%",
                      background: m.role === "user" ? "#005c4b" : "#202c33",
                      color: "#e9edef",
                      padding: "8px 12px",
                      borderRadius: "8px",
                      fontSize: "0.82rem",
                      lineHeight: "1.4",
                    }}
                  >
                    {m.content}
                  </div>
                ))}
                {loading && (
                  <div style={{ alignSelf: "flex-start", background: "#202c33", color: "#8696a0", padding: "6px 10px", borderRadius: "8px", fontSize: "0.78rem" }}>
                    typing...
                  </div>
                )}
                <div ref={chatEndRef} />
              </div>

              {/* Input Box */}
              <form onSubmit={handleSendMessage} style={{ padding: "8px", background: "#202c33", display: "flex", gap: "6px" }}>
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Type a message..."
                  style={{
                    flex: 1,
                    background: "#2a3942",
                    border: "none",
                    color: "#e9edef",
                    borderRadius: "20px",
                    padding: "8px 14px",
                    fontSize: "0.82rem",
                    outline: "none",
                  }}
                />
                <button
                  type="submit"
                  disabled={loading || !input.trim()}
                  style={{
                    background: "#00a884",
                    border: "none",
                    color: "#fff",
                    width: "34px",
                    height: "34px",
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    cursor: "pointer",
                    opacity: loading || !input.trim() ? 0.5 : 1,
                  }}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="#ffffff">
                    <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
                  </svg>
                </button>
              </form>
            </div>
          )}
        </div>
      )}
    </>
  );
}
