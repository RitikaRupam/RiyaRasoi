import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import axios from "axios";

function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: "bot",
      text: "Hi! I’m Riya Rasoi AI 🍲. What would you like today?",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const bottomRef = useRef(null);

  // Auto scroll
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // 🔊 VOICE INPUT
  const startVoice = () => {
    const recognition = new window.webkitSpeechRecognition();
    recognition.start();

    recognition.onresult = (e) => {
      const text = e.results[0][0].transcript;
      setInput(text);
    };
  };

  // ✨ STREAMING EFFECT
  const streamText = async (text) => {
    let current = "";
    for (let i = 0; i < text.length; i++) {
      current += text[i];
      await new Promise((res) => setTimeout(res, 10));
      setMessages((prev) => {
        const updated = [...prev];
        updated[updated.length - 1].text = current;
        return updated;
      });
    }
  };

  const sendMessage = async (msg = input) => {
    if (!msg) return;

    setMessages((prev) => [...prev, { role: "user", text: msg }]);
    setInput("");
    setLoading(true);

    try {
      const res = await axios.post("http://localhost:5000/api/chat", {
        message: msg,
      });

      // Add empty bot message first
      setMessages((prev) => [...prev, { role: "bot", text: "" }]);

      await streamText(res.data.reply);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        { role: "bot", text: "Something went wrong 😅" },
      ]);
    }

    setLoading(false);
  };

  return (
    <>
      {/* FLOAT BUTTON */}
      <motion.div
        whileTap={{ scale: 0.9 }}
        onClick={() => setOpen(!open)}
        className="fixed bottom-6 right-6 bg-gradient-to-r from-orange-500 to-pink-500 text-white p-4 rounded-full shadow-2xl cursor-pointer z-50"
      >
        💬
      </motion.div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 80 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 80 }}
            className="fixed bottom-20 right-6 w-96 bg-white/90 backdrop-blur-xl shadow-2xl rounded-2xl overflow-hidden z-50"
          >
            {/* HEADER */}
            <div className="bg-gradient-to-r from-orange-500 to-pink-500 text-white p-3 flex justify-between items-center">
              <h3 className="font-semibold">Riya Rasoi AI 🤖</h3>
              <button onClick={() => setOpen(false)}>✖</button>
            </div>

            {/* QUICK SUGGESTIONS */}
            <div className="flex gap-2 p-2 overflow-x-auto">
              {["Menu", "Paneer", "Order Status", "Veg items"].map((q) => (
                <button
                  key={q}
                  onClick={() => sendMessage(q)}
                  className="bg-gray-100 px-3 py-1 rounded-full text-sm"
                >
                  {q}
                </button>
              ))}
            </div>

            {/* CHAT */}
            <div className="h-80 overflow-y-auto p-3 space-y-3">
              {messages.map((msg, i) => (
                <div
                  key={i}
                  className={`flex items-end gap-2 ${
                    msg.role === "user" ? "justify-end" : ""
                  }`}
                >
                  {/* BOT AVATAR */}
                  {msg.role === "bot" && <div className="text-xl">🤖</div>}

                  <motion.div
                    initial={{ opacity: 0, x: msg.role === "user" ? 40 : -40 }}
                    animate={{ opacity: 1, x: 0 }}
                    className={`px-4 py-2 rounded-2xl max-w-[75%] text-sm ${
                      msg.role === "user"
                        ? "bg-orange-500 text-white"
                        : "bg-gray-100"
                    }`}
                  >
                    {msg.text}
                  </motion.div>

                  {/* USER AVATAR */}
                  {msg.role === "user" && <div className="text-xl">👤</div>}
                </div>
              ))}

              {/* TYPING DOTS */}
              {loading && (
                <div className="text-gray-400 text-sm animate-pulse">
                  🤖 typing...
                </div>
              )}

              <div ref={bottomRef}></div>
            </div>

            {/* INPUT */}
            <div className="flex items-center border-t p-2 gap-2">
              <button onClick={startVoice}>🎤</button>

              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && sendMessage()}
                className="flex-1 p-2 outline-none border rounded-lg"
                placeholder="Ask about food, orders..."
              />

              <button
                onClick={() => sendMessage()}
                className="bg-orange-500 text-white px-4 py-2 rounded-lg"
              >
                ➤
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default Chatbot;
