"use client";

import { useRef, useState } from "react";
import PageHeader from "../components/PageHeader";

interface ChatMessage {
  id: number;
  role: "assistant" | "user";
  text: string;
}

const quickPrompts = [
  "Analyze my monthly spending",
  "How can I save more this month?",
  "Review my budget health",
];

function generateReply(prompt: string): string {
  const lower = prompt.toLowerCase();
  if (lower.includes("spending") || lower.includes("analyze")) {
    return "Your total expenses this month are Rp 1.250.000 against Rp 5.000.000 in income (only 25% spent). Food & Dining is your largest category at Rp 635.000, leaving you with a healthy Rp 3.750.000 surplus.";
  }
  if (lower.includes("save")) {
    return "You are currently saving 75% of your monthly income. Moving Rp 2.000.000 from your Rp 5.250.000 balance into a dedicated high-yield savings goal right after payday will keep your momentum consistent.";
  }
  if (lower.includes("budget")) {
    return "All 4 budget categories are well under their limits! Food & Dining is at 53% utilization and Utilities are at 73%, so you have plenty of headroom for the rest of the month.";
  }
  return "Based on your current balance of Rp 5.250.000 and monthly expenses of Rp 1.250.000, your cash flow is in great shape. Ask me about your spending, budgets, or savings goals for deeper recommendations.";
}

export default function AssistantPage() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 1,
      role: "assistant",
      text: "Hello! I am FinTrack AI Assistant. Your balance is Rp 5.250.000 and your monthly spending is only 25% of your income. How can I help you optimize your finances today?",
    },
  ]);
  const [input, setInput] = useState("");
  const nextIdRef = useRef(2);

  const sendPrompt = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    const userId = nextIdRef.current++;
    const aiId = nextIdRef.current++;

    const userMsg: ChatMessage = {
      id: userId,
      role: "user",
      text: trimmed,
    };
    const aiMsg: ChatMessage = {
      id: aiId,
      role: "assistant",
      text: generateReply(trimmed),
    };

    setMessages((prev) => [...prev, userMsg, aiMsg]);
    setInput("");
  };

  return (
    <section>
      <PageHeader
        title="AI Assistant"
        subtitle="Ask FinTrack AI for personalized financial insights and budgeting tips."
      />

      <div className="bg-gradient-to-br from-pink-500 to-purple-500 rounded-2xl p-7 text-white shadow-sm mb-8">
        <h3 className="text-xl font-bold">✨ Smart Financial Insights</h3>
        <p className="mt-2 text-pink-50">
          Get instant guidance based on your real-time balance, income, and
          monthly spending habits.
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {quickPrompts.map((prompt) => (
            <button
              key={prompt}
              type="button"
              onClick={() => sendPrompt(prompt)}
              className="bg-white/20 hover:bg-white/30 text-white text-sm px-4 py-2 rounded-xl font-medium transition-colors cursor-pointer"
            >
              {prompt}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-2xl p-6 shadow-sm flex flex-col gap-5">
        <div className="space-y-4 max-h-[420px] overflow-y-auto pr-1">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={
                msg.role === "user" ? "flex justify-end" : "flex justify-start"
              }
            >
              <div
                className={
                  msg.role === "user"
                    ? "max-w-xl rounded-2xl px-5 py-3.5 bg-gradient-to-r from-pink-500 to-purple-500 text-white text-sm"
                    : "max-w-xl rounded-2xl px-5 py-3.5 bg-pink-50 text-gray-800 text-sm"
                }
              >
                {msg.text}
              </div>
            </div>
          ))}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            sendPrompt(input);
          }}
          className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-pink-100"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask FinTrack AI anything about your finances..."
            className="flex-1 border border-pink-100 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-pink-400"
          />
          <button
            type="submit"
            className="bg-gradient-to-r from-pink-500 to-purple-500 text-white px-6 py-3 rounded-xl font-semibold hover:opacity-95 transition-opacity cursor-pointer"
          >
            Send
          </button>
        </form>
      </div>
    </section>
  );
}
