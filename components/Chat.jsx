"use client";
import { useState } from "react";

export default function Chat() {
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState([]);
  const [results, setResults] = useState([]);

  const handleSend = async () => {
    if (!message.trim()) return;

    const userMessage = { role: "user", content: message };
    setChat((prev) => [...prev, userMessage]);

    const res = await fetch("/api/agent", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message }),
    });

    const data = await res.json();
    setChat((prev) => [...prev, { role: "bot", content: data.reply }]);
    setResults(data.results || []);
    setMessage("");
  };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        backgroundColor: "#f5f7fa",
      }}
    >
      {/* 💬 Chat Box */}
      <div
        style={{
          backgroundColor: "#ffffff",
          borderRadius: "20px",
          padding: "20px",
          boxShadow: "0 6px 20px rgba(0, 0, 0, 0.08)",
          width: "100%",
          maxWidth: "700px",
          marginBottom: "30px",
        }}
      >
        <div
          style={{
            height: "250px",
            overflowY: "auto",
            marginBottom: "15px",
            padding: "10px",
            border: "1px solid #e0e0e0",
            borderRadius: "12px",
            backgroundColor: "#f9fafc",
          }}
        >
          {chat.map((msg, i) => (
            <div
              key={i}
              style={{
                textAlign: msg.role === "user" ? "right" : "left",
                margin: "10px 0",
              }}
            >
              <span
                style={{
                  display: "inline-block",
                  backgroundColor:
                    msg.role === "user" ? "#2563eb" : "#e8eef5",
                  color: msg.role === "user" ? "#fff" : "#000",
                  padding: "10px 15px",
                  borderRadius: "15px",
                  maxWidth: "80%",
                  wordWrap: "break-word",
                  transition: "all 0.3s ease",
                }}
              >
                {msg.content}
              </span>
            </div>
          ))}
        </div>

        {/* ✏️ Input + Send */}
        <div style={{ display: "flex", gap: "10px" }}>
          <input
            type="text"
            placeholder="Ask about mobiles..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
            style={{
              flex: 1,
              padding: "12px 16px",
              borderRadius: "10px",
              border: "1px solid #ccc",
              outline: "none",
              fontSize: "1rem",
              backgroundColor: "#ffffff",
              color: "#000000",
            }}
          />
          <button
            onClick={handleSend}
            style={{
              backgroundColor: "#2563eb",
              color: "white",
              border: "none",
              padding: "12px 20px",
              borderRadius: "10px",
              cursor: "pointer",
              fontWeight: "600",
              transition: "background-color 0.3s ease",
            }}
            onMouseOver={(e) => (e.target.style.backgroundColor = "#1d4ed8")}
            onMouseOut={(e) => (e.target.style.backgroundColor = "#2563eb")}
          >
            Send
          </button>
        </div>
      </div>

      {/* 📱 Mobile Cards */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "20px",
          maxWidth: "900px",
          width: "100%",
        }}
      >
        {results.map((phone, i) => (
          <div
            key={i}
            style={{
              backgroundColor: "#ffffff",
              borderRadius: "15px",
              boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
              padding: "20px",
              transition: "transform 0.3s ease, box-shadow 0.3s ease",
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.transform = "translateY(-5px)";
              e.currentTarget.style.boxShadow =
                "0 6px 18px rgba(0,0,0,0.12)";
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow =
                "0 4px 12px rgba(0,0,0,0.08)";
            }}
          >
            <h2
              style={{
                color: "#2563eb",
                fontSize: "1.2rem",
                fontWeight: "700",
              }}
            >
              {phone.name}
            </h2>
            <p style={{ fontWeight: "500", color: "#444" }}>
              Brand: <span style={{ color: "#555" }}>{phone.brand}</span>
            </p>
            <p style={{ fontWeight: "600", color: "#222" }}>
              Price: ₹{phone.price}
            </p>
            <ul style={{ marginTop: "10px", color: "#555" }}>
              {phone.specs.map((spec, j) => (
                <li key={j}>• {spec}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
