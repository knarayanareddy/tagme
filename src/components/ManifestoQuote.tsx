import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { manifestoQuotes } from "../data/content";

export default function ManifestoQuote() {
  const [quote, setQuote] = useState<{ text: string; x: number; y: number; id: number } | null>(null);
  useEffect(() => {
    const interval = setInterval(() => {
      const text = manifestoQuotes[Math.floor(Math.random() * manifestoQuotes.length)];
      const x = 80 + Math.random() * (window.innerWidth - 360);
      const y = 80 + Math.random() * (window.innerHeight - 200);
      setQuote({ text, x, y, id: Date.now() });
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence>
      {quote && (
        <motion.div
          key={quote.id}
          className="manifesto-quote"
          style={{ left: quote.x, top: quote.y }}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
        >
          "{quote.text}"
        </motion.div>
      )}
    </AnimatePresence>
  );
}
