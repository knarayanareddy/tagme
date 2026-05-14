import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function ScrollHint() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const hide = () => setVisible(false);
    window.addEventListener("mousemove", hide, { once: true });
    return () => window.removeEventListener("mousemove", hide);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="scroll-hint"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.35 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
        >
          <svg width="14" height="22" viewBox="0 0 14 22" fill="none">
            <rect x="1" y="1" width="12" height="20" rx="6" stroke="black" strokeWidth="1.2" />
            <motion.circle
              cx="7"
              cy="6"
              r="2"
              fill="black"
              animate={{ cy: [6, 13, 6] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            />
          </svg>
          <span>move to explore</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
