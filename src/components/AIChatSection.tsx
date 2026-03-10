import { useState, useRef, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import { Bot, Send, User } from "lucide-react";

const responses: Record<string, string> = {
  "what projects did you build?": "I've built an AI Test Analysis Platform, a Modern Landing Page, and a Dashboard UI among 15+ other projects!",
  "what technologies do you use?": "I primarily use HTML, CSS, JavaScript, React, Python, and Django. I'm also experienced with TypeScript, Tailwind CSS, and various other tools.",
  "how can i contact you?": "You can reach me via email at ozodbek@example.com, on Telegram @ozodbek_dev, or through the contact form on this site!",
};

const suggestions = [
  "What projects did you build?",
  "What technologies do you use?",
  "How can I contact you?",
];

const AIChatSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [messages, setMessages] = useState<{ role: "user" | "bot"; text: string }[]>([
    { role: "bot", text: "Hi! I'm Ozodbek's AI assistant. Ask me anything about his work! 👋" },
  ]);
  const [input, setInput] = useState("");
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = (text: string) => {
    const q = text.trim();
    if (!q) return;
    setMessages((m) => [...m, { role: "user", text: q }]);
    setInput("");

    setTimeout(() => {
      const answer = responses[q.toLowerCase()] || "That's a great question! Feel free to explore the portfolio for more details, or reach out via the contact section.";
      setMessages((m) => [...m, { role: "bot", text: answer }]);
    }, 600);
  };

  return (
    <section className="section-padding" ref={ref}>
      <div className="max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">Ask About Ozodbek</span>
          </h2>
          <div className="w-20 h-1 gradient-bg rounded-full mb-12" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="glass-strong rounded-2xl overflow-hidden"
        >
          <div className="flex items-center gap-2 px-4 py-3 border-b border-border/50">
            <Bot size={18} className="text-primary" />
            <span className="text-sm font-semibold">AI Assistant</span>
            <span className="ml-auto w-2 h-2 rounded-full bg-green-500" />
          </div>

          <div className="p-4 h-64 overflow-y-auto space-y-3">
            {messages.map((msg, i) => (
              <div key={i} className={`flex gap-2 ${msg.role === "user" ? "justify-end" : ""}`}>
                {msg.role === "bot" && (
                  <div className="w-7 h-7 rounded-full gradient-bg flex items-center justify-center flex-shrink-0">
                    <Bot size={14} className="text-primary-foreground" />
                  </div>
                )}
                <div className={`max-w-[75%] px-4 py-2 rounded-2xl text-sm ${
                  msg.role === "user" ? "gradient-bg text-primary-foreground" : "bg-secondary"
                }`}>
                  {msg.text}
                </div>
                {msg.role === "user" && (
                  <div className="w-7 h-7 rounded-full bg-secondary flex items-center justify-center flex-shrink-0">
                    <User size={14} />
                  </div>
                )}
              </div>
            ))}
            <div ref={endRef} />
          </div>

          {/* Suggestions */}
          <div className="px-4 pb-2 flex flex-wrap gap-2">
            {suggestions.map((s) => (
              <button
                key={s}
                onClick={() => handleSend(s)}
                className="text-xs px-3 py-1.5 rounded-full bg-secondary hover:bg-primary/10 hover:text-primary transition-colors"
              >
                {s}
              </button>
            ))}
          </div>

          <form
            onSubmit={(e) => { e.preventDefault(); handleSend(input); }}
            className="flex items-center gap-2 px-4 py-3 border-t border-border/50"
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="flex-1 bg-transparent outline-none text-sm"
              placeholder="Ask a question..."
            />
            <button type="submit" className="p-2 rounded-lg gradient-bg text-primary-foreground hover:opacity-90 transition-opacity">
              <Send size={16} />
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

export default AIChatSection;
