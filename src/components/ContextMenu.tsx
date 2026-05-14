import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface ContextMenuProps {
  onClear: () => void;
  onGlitch: () => void;
  onAbout: () => void;
  onContact: () => void;
}

interface MenuPos { x: number; y: number }

export default function ContextMenu({ onClear, onGlitch, onAbout, onContact }: ContextMenuProps) {
  const [pos, setPos] = useState<MenuPos | null>(null);

  useEffect(() => {
    const onCtx = (e: MouseEvent) => {
      e.preventDefault();
      setPos({ x: e.clientX, y: e.clientY });
    };
    const onClose = () => setPos(null);
    window.addEventListener("contextmenu", onCtx);
    window.addEventListener("click", onClose);
    window.addEventListener("keydown", onClose);
    return () => {
      window.removeEventListener("contextmenu", onCtx);
      window.removeEventListener("click", onClose);
      window.removeEventListener("keydown", onClose);
    };
  }, []);

  const items = [
    { label: "Clear canvas", action: onClear },
    { label: "Toggle glitch", action: onGlitch },
    { label: "About Charlie", action: onAbout },
    { label: "Get in touch", action: onContact },
    { label: "studio@charlieengman.com", action: () => window.open("mailto:studio@charlieengman.com") },
  ];

  return (
    <AnimatePresence>
      {pos && (
        <motion.div
          style={{
            position: "fixed",
            left: Math.min(pos.x, window.innerWidth - 220),
            top: Math.min(pos.y, window.innerHeight - items.length * 38 - 20),
            zIndex: 8000,
            background: "#f0ece4",
            border: "1px solid rgba(0,0,0,0.12)",
            boxShadow: "6px 6px 0 rgba(0,0,0,0.07)",
            minWidth: 200,
            padding: "6px 0",
          }}
          initial={{ opacity: 0, scale: 0.94, y: -4 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.94 }}
          transition={{ duration: 0.15 }}
        >
          {/* Header */}
          <div style={{
            padding: "8px 16px 8px",
            fontFamily: "'Space Mono', monospace",
            fontSize: "7px",
            letterSpacing: "0.16em",
            textTransform: "uppercase",
            opacity: 0.3,
            borderBottom: "1px solid rgba(0,0,0,0.08)",
            marginBottom: 4,
          }}>
            charlieengman.com
          </div>

          {items.map((item, i) => (
            <button
              key={i}
              onClick={() => { item.action(); setPos(null); }}
              style={{
                display: "block",
                width: "100%",
                textAlign: "left",
                padding: "9px 16px",
                fontFamily: "'Space Mono', monospace",
                fontSize: "9px",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: "#000",
                background: "none",
                border: "none",
                cursor: "none",
                transition: "background 0.12s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(0,0,0,0.05)")}
              onMouseLeave={(e) => (e.currentTarget.style.background = "none")}
            >
              {item.label}
            </button>
          ))}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
