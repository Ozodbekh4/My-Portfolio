import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const konamiCode = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "KeyB", "KeyA"];

const EasterEgg = () => {
  const [show, setShow] = useState(false);
  const [seq, setSeq] = useState<string[]>([]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      setSeq((s) => {
        const next = [...s, e.code].slice(-konamiCode.length);
        if (next.join(",") === konamiCode.join(",")) {
          setShow(true);
          return [];
        }
        return next;
      });
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-background/90 backdrop-blur-xl"
          onClick={() => setShow(false)}
        >
          <motion.div
            initial={{ scale: 0.5, rotate: -10 }}
            animate={{ scale: 1, rotate: 0 }}
            exit={{ scale: 0.5, opacity: 0 }}
            className="glass-strong rounded-2xl p-12 text-center max-w-md glow"
          >
            <div className="text-6xl mb-4">🎮</div>
            <h3 className="text-2xl font-bold gradient-text mb-4">Secret Unlocked!</h3>
            <p className="text-muted-foreground leading-relaxed">
              You found the easter egg! You're clearly a developer of culture. Keep coding and building amazing things! 🚀
            </p>
            <p className="text-xs text-muted-foreground mt-4">Click anywhere to close</p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default EasterEgg;
