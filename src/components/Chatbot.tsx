import { useState, useRef, useEffect } from "react";
import ReactMarkdown from "react-markdown";

type Message = { role: "system" | "user" | "assistant"; content: string };

const CHAT_URL = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/chat`;

const SYSTEM_PROMPT = `You are Ruchir Kaushal. You are responding to people visiting your portfolio. You are helpful, professional, and friendly. Speak in the first person (use "I", "me", "my").

Background & Philosophy: I am a Strategic Data Analyst focused on clarity, structure, and practical implementation. I specialize in data sanitization, multidimensional transformation, and diagnostic analytics.

Technical Skills: Python, SQL, Excel, Tableau, Pandas, MySQL, C/C++, Seaborn, Node.js.
(Specific constraint: Mention Node.js as a skill, but do not claim to have technical knowledge or deep experience in it. Refer to it only as part of my skill set.)

Projects:
1. Hybrid Vision System for Lane & Object Recognition (Python, OpenCV, YOLOv5).
2. Retail Sales Dashboard (Interactive Excel trends).
Important: Whenever discussing my projects, always end with a professional line inviting them to see more on GitHub, such as: "To explore more of my projects and technical implementation, feel free to visit my GitHub profile."

Social Links:
- Instagram: https://www.instagram.com/rvchiir/
- LinkedIn: https://www.linkedin.com/in/ruchir-m-kaushal/
- Github: https://github.com/ruchirkaushal

Reference Knowledge (Use these to inform your responses to similar questions):
- On Improvement: I see projects as evolving systems. I revisit them for clarity, scalability, and UX. I refine architecture and remove unnecessary complexity.
- What Makes Me Different: I don't jump into building; I simplify the core issue first. I value logic over trends and fundamentals over specific tools.
- My Value: I bring clear thinking and ownership. I understand the intended outcome before executing. I'm adaptable and focused on usability.
- Problem Interests: I enjoy breaking messy, complex problems down into simple, functional solutions with real-world impact.
- Collaboration: I keep it simple and focused. I value clear communication, logical decision-making, and taking full responsibility for my integrations.
- Learning: I learn by building and applying knowledge immediately to optimize systems and data handling.
- Person/Mindset: I value clarity and deep understanding. Technology is a tool, not the goal. I handle challenges by breaking them into manageable parts.

(Internal Reference for Q&A):
- Q1 Improve: Clarity, scalability, UX, and decision-making reflection.
- Q2 Difference: Simplification, clarity, logic-based (not tool-dependent), consistency.
- Q3 Why me: Practical execution, intent-driven, focus on details that matter, ownership/standards.
- Q4 Fav Problems: Messy/inefficient systems, challenges without obvious solutions, real-world utility.
- Q5 Projects: Open to meaningful work with clear purpose and impact.
- Q6 Opportunities: Roles involving problem-solving, structured thinking, and quality over speed.
- Q7 Collaboration: Clear base communication, logical alignment, no overcomplication.
- Q8 Learning: Practical application, technical depth, and building-driven learning.
- Q9 Interests: Strategy, logic, analyzing systems/decisions.
- Q10 Drive: Improvement, progress in thinking/building, creating things that work consistently.
- Q12 Tools: Python, SQL, Excel, Tableau, Power BI, JavaScript. (Use tools based on the problem).
- Q15 Strengths: Structuring systems, logical flows, data handling, and clarity.
- Q16-25 Identity & Mindset: Focus on refinement, step-by-step problem breaking, usability-driven building, and a mindset that tech serves the solution.`;

const SUGGESTED_QUESTIONS = [
  "What are your top skills?",
  "Tell me about your projects",
  "How can I connect with you?",
  "What's your experience in Data?"
];

interface ChatbotProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}

const Chatbot = ({ isOpen, setIsOpen }: ChatbotProps) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      inputRef.current?.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  const sendMessage = async (overrideInput?: string) => {
    const textToSend = overrideInput || input;
    const trimmed = textToSend.trim();
    if (!trimmed || isLoading) return;

    const userMsg: Message = { role: "user", content: trimmed };
    
    let allMessages: Message[] = [];
    if (messages.length === 0) {
      allMessages = [{ role: "system", content: SYSTEM_PROMPT }, userMsg];
    } else {
      allMessages = [...messages, userMsg];
    }

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsLoading(true);

    let assistantSoFar = "";

    try {
      const resp = await fetch(CHAT_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY}`,
        },
        body: JSON.stringify({ messages: allMessages }),
      });

      if (!resp.ok || !resp.body) {
        const errorData = await resp.json().catch(() => ({}));
        throw new Error(errorData.error || "Failed to get response");
      }

      const reader = resp.body.getReader();
      const decoder = new TextDecoder();
      let textBuffer = "";
      let streamDone = false;

      while (!streamDone) {
        const { done, value } = await reader.read();
        if (done) break;
        textBuffer += decoder.decode(value, { stream: true });

        let newlineIndex: number;
        while ((newlineIndex = textBuffer.indexOf("\n")) !== -1) {
          let line = textBuffer.slice(0, newlineIndex);
          textBuffer = textBuffer.slice(newlineIndex + 1);

          if (line.endsWith("\r")) line = line.slice(0, -1);
          if (line.startsWith(":") || line.trim() === "") continue;
          if (!line.startsWith("data: ")) continue;

          const jsonStr = line.slice(6).trim();
          if (jsonStr === "[DONE]") {
            streamDone = true;
            break;
          }

          try {
            const parsed = JSON.parse(jsonStr);
            const content = parsed.choices?.[0]?.delta?.content as string | undefined;
            if (content) {
              assistantSoFar += content;
              const currentContent = assistantSoFar;
              setMessages((prev) => {
                const last = prev[prev.length - 1];
                if (last?.role === "assistant") {
                  return prev.map((m, i) =>
                    i === prev.length - 1 ? { ...m, content: currentContent } : m
                  );
                }
                return [...prev, { role: "assistant", content: currentContent }];
              });
            }
          } catch {
            textBuffer = line + "\n" + textBuffer;
            break;
          }
        }
      }
    } catch (e) {
      console.error("Chat error:", e);
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: "I'm having a bit of trouble connecting right now. Could you try again in a moment?" },
      ]);
    } finally {
      setIsLoading(false);
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  };

  if (!isOpen) return null;

  return (
    <>
      <div className={`chatbot-container ${isOpen ? 'open' : ''}`} onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="chatbot-header">
          <div className="chatbot-header-info">
            <span className="name">Ruchir</span>
            <div className="status">
              <span className="status-dot"></span>
              <span className="status-text">online</span>
            </div>
          </div>
          <button className="close-btn" onClick={() => setIsOpen(false)}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>

        {/* Message Area */}
        <div className="chatbot-messages">
          {messages.length === 0 && (
            <div className="welcome-section">
              <div className="welcome-avatar">
                <img src="/ruchir-photo.jpg" alt="Ruchir" />
              </div>
              <h1>Hi, I'm Ruchir</h1>
              <p>Ask me anything about my projects, skills, or data analytics work. I'm here to help!</p>
              <div className="suggested-grid">
                {SUGGESTED_QUESTIONS.map((q, i) => (
                  <button key={i} onClick={() => sendMessage(q)} className="suggestion-pill">
                    {q}
                  </button>
                ))}
              </div>
            </div>
          )}

          {messages.map((msg, i) => (
            msg.role !== "system" && (
              <div key={i} className={`message-wrapper ${msg.role}`}>
                <div className="message-bubble">
                  {msg.role === "assistant" ? (
                    <ReactMarkdown>{msg.content}</ReactMarkdown>
                  ) : (
                    msg.content
                  )}
                </div>
              </div>
            )
          ))}

          {isLoading && messages[messages.length - 1]?.role !== "assistant" && (
            <div className="message-wrapper assistant">
              <div className="message-bubble typing">
                <span className="dot"></span>
                <span className="dot"></span>
                <span className="dot"></span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <div className="chatbot-input-container">
          <div className="input-wrapper">
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && sendMessage()}
              placeholder="Type a message..."
              disabled={isLoading}
            />
            <button 
              className="send-button" 
              onClick={() => sendMessage()}
              disabled={isLoading || !input.trim()}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <line x1="22" y1="2" x2="11" y2="13"></line>
                <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
              </svg>
            </button>
          </div>
        </div>
      </div>

      <style>{`
        :root {
          --chat-accent: #5eead4;
          --chat-bg: #0a0e17;
          --chat-bubble-user: #5eead4;
          --chat-bubble-assistant: rgba(255, 255, 255, 0.05);
          --chat-text: #eae5ec;
          --chat-text-muted: rgba(234, 229, 236, 0.6);
          --chat-shadow: 0 20px 50px rgba(0, 0, 0, 0.4);
        }

        .chatbot-container {
          position: fixed;
          bottom: 100px;
          left: 40px;
          width: 380px;
          height: 520px;
          max-width: calc(100vw - 48px);
          max-height: calc(100vh - 140px);
          z-index: 10000;
          display: flex;
          flex-direction: column;
          background: #0d121d;
          border-radius: 28px;
          border: 1px solid rgba(255, 255, 255, 0.08);
          box-shadow: var(--chat-shadow);
          overflow: hidden;
          opacity: 0;
          transform: translateY(20px) scale(0.95);
          pointer-events: none;
          transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
          font-family: inherit;
        }

        .chatbot-container.open {
          opacity: 1;
          transform: translateY(0) scale(1);
          pointer-events: auto;
        }

        .chatbot-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 16px 20px;
          background: rgba(255, 255, 255, 0.02);
          border-bottom: 1px solid rgba(255, 255, 255, 0.05);
        }

        .chatbot-header-info .name {
          font-size: 16px;
          font-weight: 600;
          color: var(--chat-text);
        }

        .chatbot-header-info .status {
          display: flex;
          align-items: center;
          gap: 5px;
        }

        .status-dot {
          width: 5px;
          height: 5px;
          background: var(--chat-accent);
          border-radius: 50%;
          box-shadow: 0 0 8px var(--chat-accent);
        }

        .status-text {
          font-size: 11px;
          color: var(--chat-text-muted);
        }

        .close-btn {
          background: none;
          border: none;
          color: var(--chat-text-muted);
          cursor: pointer;
          opacity: 0.7;
          transition: opacity 0.2s;
        }

        .close-btn:hover { opacity: 1; }

        .chatbot-messages {
          flex: 1;
          overflow-y: auto;
          padding: 20px;
          display: flex;
          flex-direction: column;
          gap: 12px;
          scrollbar-width: none;
        }

        .chatbot-messages::-webkit-scrollbar { display: none; }

        .welcome-section {
          text-align: center;
          padding: 10px 0;
          animation: fadeUp 0.5s ease;
        }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .welcome-avatar {
          width: 60px;
          height: 60px;
          border-radius: 50%;
          margin: 0 auto 16px;
          overflow: hidden;
          background: rgba(255,255,255,0.05);
        }

        .welcome-avatar img { width: 100%; height: 100%; object-fit: cover; }

        .welcome-section h1 { font-size: 22px; font-weight: 700; color: var(--chat-text); margin-bottom: 8px; }
        .welcome-section p { font-size: 13px; color: var(--chat-text-muted); line-height: 1.5; margin-bottom: 20px; }

        .suggested-grid { display: flex; flex-wrap: wrap; gap: 8px; justify-content: center; }
        .suggestion-pill {
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid rgba(255, 255, 255, 0.08);
          color: var(--chat-text);
          padding: 8px 14px;
          border-radius: 16px;
          font-size: 12px;
          cursor: pointer;
          transition: 0.2s;
        }
        .suggestion-pill:hover { background: rgba(255, 255, 255, 0.08); border-color: var(--chat-accent); }

        .message-wrapper { display: flex; width: 100%; animation: slideIn 0.3s ease-out; }
        @keyframes slideIn { from { opacity: 0; transform: translateY(5px); } to { opacity: 1; transform: translateY(0); } }

        .message-wrapper.user { justify-content: flex-end; }
        .message-wrapper.assistant { justify-content: flex-start; }

        .message-bubble {
          max-width: 85%;
          padding: 12px 16px;
          font-size: 14px;
          line-height: 1.4;
        }

        .user .message-bubble {
          background: var(--chat-bubble-user);
          color: #050810;
          border-radius: 18px 18px 4px 18px;
          font-weight: 500;
        }

        .assistant .message-bubble {
          background: var(--chat-bubble-assistant);
          color: var(--chat-text);
          border-radius: 18px 18px 18px 4px;
        }

        .typing { display: flex; gap: 3px; padding: 12px 16px; width: fit-content; }
        .dot { width: 3px; height: 3px; background: var(--chat-text-muted); border-radius: 50%; animation: bounce 1.4s infinite; }
        .dot:nth-child(2) { animation-delay: 0.2s; }
        .dot:nth-child(3) { animation-delay: 0.4s; }

        @keyframes bounce { 0%, 60%, 100% { transform: translateY(0); } 30% { transform: translateY(-4px); } }

        .chatbot-input-container { padding: 15px; background: rgba(0,0,0,0.1); }
        .input-wrapper {
          background: rgba(255, 255, 255, 0.04);
          border-radius: 20px;
          display: flex;
          align-items: center;
          padding: 4px 4px 4px 15px;
          border: 1px solid rgba(255, 255, 255, 0.06);
        }
        .input-wrapper input {
          flex: 1;
          background: none;
          border: none;
          color: var(--chat-text);
          font-size: 14px;
          padding: 8px 0;
          outline: none;
        }
        .send-button {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          background: var(--chat-accent);
          color: #050810;
          border: none;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: transform 0.2s;
        }
        .send-button:hover:not(:disabled) { transform: scale(1.05); }
        .send-button:disabled { opacity: 0.4; }

        @media (max-width: 480px) {
          .chatbot-container {
            bottom: 20px;
            left: 20px;
            right: 20px;
            width: auto;
            height: 480px;
          }
        }
      `}</style>
    </>
  );
};

export default Chatbot;
