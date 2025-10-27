"use client";
import Chat from "../components/Chat";

export default function Home() {
  return (
    <main
      style={{
        padding: "40px 20px",
        backgroundColor: "#f5f7fa",
        minHeight: "100vh",
        textAlign: "center",
        fontFamily: "'Segoe UI', Roboto, sans-serif",
      }}
    >
      {/* 🛍️ Single Title */}
      <h1
        style={{
          fontSize: "2.5rem",
          fontWeight: "700",
          color: "#2563eb",
          marginBottom: "40px",
          textShadow: "0px 1px 3px rgba(0,0,0,0.1)",
        }}
      >
        🛍️ AI Shopping Chat Agent (Mobiles)
      </h1>
      <Chat />
    </main>
  );
}
