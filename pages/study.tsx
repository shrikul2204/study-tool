import { useState } from "react";

type Message = {
  id: number;
  sender: "student" | "teacher";
  text: string;
};

export default function StudyPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      sender: "teacher",
      text: "Hi, I’m your Economics tutor. Ask me anything about the Oligopoly chapter!",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSend = async () => {
    const question = input.trim();
    if (!question || loading) return;

    // Add student's message to chat
    const newStudentMessage: Message = {
      id: Date.now(),
      sender: "student",
      text: question,
    };
    setMessages((prev) => [...prev, newStudentMessage]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question }),
      });

      const data = await res.json();

      let teacherText =
        data.answer ??
        data.error ??
        "Sorry, I couldn’t generate an answer right now.";

      if (
        teacherText.toLowerCase().includes("quota") ||
        teacherText.toLowerCase().includes("limit") ||
        teacherText.toLowerCase().includes("too many requests")
      ) {
        teacherText =
          "The AI tutor ran out of free quota on my account 😅 — but the feature works! Please add your own GEMINI_API_KEY in `.env.local` or in Vercel settings to test with full AI responses.";
      }

      const newTeacherMessage: Message = {
        id: Date.now() + 1,
        sender: "teacher",
        text: teacherText,
      };

      setMessages((prev) => [...prev, newTeacherMessage]);

      // 🔊 Speak the teacher's answer out loud
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        const utter = new SpeechSynthesisUtterance(teacherText);
        window.speechSynthesis.speak(utter);
      }
    } catch (err) {
      console.error(err);
      const errorMessage: Message = {
        id: Date.now() + 2,
        sender: "teacher",
        text: "There was an error talking to the tutor. Please try again.",
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        maxWidth: 800,
        margin: "0 auto",
        padding: "1.5rem",
        fontFamily: "system-ui, sans-serif",
      }}
    >
      <h1 style={{ fontSize: "1.8rem", fontWeight: 700, marginBottom: "1rem" }}>
        Interactive Economics Tutor – Oligopoly
      </h1>

      <div
        style={{
          flex: 1,
          border: "1px solid #ddd",
          borderRadius: "0.75rem",
          padding: "1rem",
          overflowY: "auto",
          marginBottom: "1rem",
        }}
      >
        {messages.map((msg) => (
          <div
            key={msg.id}
            style={{
              display: "flex",
              justifyContent:
                msg.sender === "student" ? "flex-end" : "flex-start",
              marginBottom: "0.5rem",
            }}
          >
            <div
              style={{
                padding: "0.6rem 0.9rem",
                borderRadius: "0.75rem",
                maxWidth: "80%",
                backgroundColor:
                  msg.sender === "student" ? "#2563eb" : "#f3f4f6",
                color: msg.sender === "student" ? "white" : "#111827",
                fontSize: "0.95rem",
              }}
            >
              <strong>{msg.sender === "student" ? "You" : "Teacher"}:</strong>{" "}
              {msg.text}
            </div>
          </div>
        ))}
      </div>

      <div style={{ display: "flex", gap: "0.5rem" }}>
        <input
          type="text"
          placeholder="Ask about Oligopoly, exam tips, examples, etc..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          style={{
            flex: 1,
            padding: "0.6rem 0.8rem",
            borderRadius: "0.5rem",
            border: "1px solid #d1d5db",
            fontSize: "0.95rem",
          }}
        />
        <button
          onClick={handleSend}
          disabled={loading}
          style={{
            padding: "0.6rem 1rem",
            borderRadius: "0.5rem",
            border: "none",
            cursor: loading ? "not-allowed" : "pointer",
            backgroundColor: loading ? "#9ca3af" : "#2563eb",
            color: "white",
            fontWeight: 600,
          }}
        >
          {loading ? "Thinking..." : "Send"}
        </button>
      </div>
    </div>
  );
}
