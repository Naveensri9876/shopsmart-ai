import { useState, useRef, useEffect } from "react";
import { sendMessage } from "../services/chatService";
import { useCart } from "../context/CartContext";

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const { cartItems } = useCart();

  const [messages, setMessages] = useState([
    {
      sender: "ai",
      text: "👋 Hi! I'm ShopSmart AI. Ask me for product recommendations, comparisons, and buying advice.",
    },
  ]);

  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages]);

  const handleSend = async () => {
    if (!message.trim() || loading) return;

    const userMessage = {
      sender: "user",
      text: message,
    };

    setMessages((prev) => [...prev, userMessage]);

    const currentMessage = message;

    setMessage("");
    setLoading(true);

    try {
      const reply = await sendMessage(
        currentMessage,
        cartItems
      );

      setMessages((prev) => [
        ...prev,
        {
          sender: "ai",
          text: reply,
        },
      ]);
    } catch (error) {
      console.error(error);

      setMessages((prev) => [
        ...prev,
        {
          sender: "ai",
          text: "❌ Failed to get response from ShopSmart AI.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Floating Button */}
     <div id="chat">
  <button
    id="ai-chat-button"
    onClick={() => setOpen(!open)}
    className="fixed bottom-6 right-6 bg-cyan-500 hover:bg-cyan-600 text-white px-5 py-4 rounded-full shadow-lg z-50"
  >
    🤖 Ask AI
  </button>
</div>

      {/* Chat Window */}
      {open && (
        <div className="fixed bottom-6 right-6 w-96 bg-slate-900 border border-cyan-500 rounded-2xl shadow-2xl z-50">

          {/* Header */}
          <div className="bg-cyan-500 text-white p-4 rounded-t-2xl flex justify-between items-center">
  <h3 className="font-bold text-lg">
    ShopSmart AI Assistant
  </h3>

  <button
    onClick={() => setOpen(false)}
    className="text-2xl font-bold hover:text-slate-200"
  >
    ×
  </button>
</div>

          {/* Messages */}
          <div className="h-52 overflow-y-auto p-4 text-white space-y-3">

            {messages.map((msg, index) => (
              <div
                key={index}
                className={`flex ${
                  msg.sender === "user"
                    ? "justify-end"
                    : "justify-start"
                }`}
              >
                <div
                  className={`max-w-[80%] p-3 rounded-xl ${
                    msg.sender === "user"
                      ? "bg-cyan-600"
                      : "bg-slate-800"
                  }`}
                >
                  <div className="text-xs font-bold mb-1">
                    {msg.sender === "user"
                      ? "You"
                      : "ShopSmart AI"}
                  </div>

                  <div className="whitespace-pre-wrap">
                    {msg.text}
                  </div>
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex justify-start">
                <div className="bg-slate-800 p-3 rounded-xl">
                  <div className="text-xs font-bold mb-1">
                    ShopSmart AI
                  </div>
                  Thinking...
                </div>
              </div>
            )}

            <div ref={messagesEndRef}></div>
          </div>

          {/* Input */}
          <div className="p-4 border-t border-slate-700 flex gap-2">
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={(e) =>
                e.key === "Enter" && handleSend()
              }
              placeholder="Ask about products..."
              className="flex-1 p-3 rounded-lg bg-slate-800 text-white outline-none"
            />

            <button
              onClick={handleSend}
              disabled={loading}
              className="bg-cyan-500 hover:bg-cyan-600 text-white px-4 rounded-lg disabled:opacity-50"
            >
              {loading ? "..." : "Send"}
            </button>
          </div>

        </div>
      )}
    </>
  );
}