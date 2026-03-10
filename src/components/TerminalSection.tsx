import { useState, useRef, useEffect } from "react";
import { motion, useInView } from "framer-motion";

const commands: Record<string, string> = {
  whoami: "Ozodbek — Web Developer",
  skills: "HTML  CSS  JavaScript  React  Python  Django",
  projects: "• AI Test Analysis Platform\n• Modern Landing Page\n• Dashboard UI",
  help: "Available commands: whoami, skills, projects, help, clear",
  about: "Passionate web developer focused on building modern, fast, and interactive web experiences.",
  contact: "Email: ozodbek@example.com\nTelegram: @ozodbek_dev\nGitHub: github.com/ozodbek",
};

const TerminalSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [history, setHistory] = useState<{ cmd: string; output: string }[]>([
    { cmd: "", output: 'Welcome! Type "help" for available commands.' },
  ]);
  const [input, setInput] = useState("");
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [history]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = input.trim().toLowerCase();
    if (cmd === "clear") {
      setHistory([]);
      setInput("");
      return;
    }
    const output = commands[cmd] || `Command not found: ${cmd}. Type "help" for available commands.`;
    setHistory((h) => [...h, { cmd: input, output }]);
    setInput("");
  };

  return (
    <section className="section-padding" ref={ref}>
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">Terminal</span>
          </h2>
          <div className="w-20 h-1 gradient-bg rounded-full mb-12" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="glass-strong rounded-2xl overflow-hidden"
        >
          {/* Title bar */}
          <div className="flex items-center gap-2 px-4 py-3 border-b border-border/50">
            <div className="w-3 h-3 rounded-full bg-destructive" />
            <div className="w-3 h-3 rounded-full bg-yellow-500" />
            <div className="w-3 h-3 rounded-full bg-green-500" />
            <span className="text-xs text-muted-foreground ml-2 font-mono">ozodbek@dev ~ %</span>
          </div>

          {/* Content */}
          <div className="p-4 h-72 overflow-y-auto font-mono text-sm">
            {history.map((entry, i) => (
              <div key={i} className="mb-3">
                {entry.cmd && (
                  <div className="flex items-center gap-2">
                    <span className="text-primary">❯</span>
                    <span>{entry.cmd}</span>
                  </div>
                )}
                <pre className="text-muted-foreground whitespace-pre-wrap mt-1 pl-5">{entry.output}</pre>
              </div>
            ))}
            <div ref={endRef} />
          </div>

          {/* Input */}
          <form onSubmit={handleSubmit} className="flex items-center gap-2 px-4 py-3 border-t border-border/50">
            <span className="text-primary font-mono text-sm">❯</span>
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="flex-1 bg-transparent outline-none font-mono text-sm"
              placeholder="Type a command..."
              autoFocus
            />
          </form>
        </motion.div>
      </div>
    </section>
  );
};

export default TerminalSection;
