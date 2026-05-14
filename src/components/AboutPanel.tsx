import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface AboutPanelProps {
  visible: boolean;
  onClose: () => void;
}

const fullText = `Charlie Engman is a Brooklyn-based photographer, director, and art director. His practice sits at the intersection of set design, graphic design, and photography — vivid, principled, and irreverent in equal measure.

Trained in movement and Japanese & Korean Studies at Oxford before arriving at photography, Engman's work appears in AnOther Magazine, Dazed, Garage, POP, and T: The New York Times Style Magazine.

Commercial clients include Prada, Marni, Adidas, Hermès, Kenzo, Nike, Vivienne Westwood, and Stella McCartney. He serves as Art Director at Collina Strada since 2019.

His monograph MOM — a decade-long portrait series of his mother — was published by Edition Patrick Frey in 2020.`;

export default function AboutPanel({ visible, onClose }: AboutPanelProps) {
  const [displayText, setDisplayText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const indexRef = useRef(0);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (visible) {
      setDisplayText("");
      indexRef.current = 0;
      setIsTyping(true);

      const type = () => {
        if (indexRef.current < fullText.length) {
          setDisplayText(fullText.slice(0, indexRef.current + 1));
          indexRef.current++;
          timerRef.current = setTimeout(type, 14);
        } else {
          setIsTyping(false);
        }
      };
      timerRef.current = setTimeout(type, 300);
    } else {
      if (timerRef.current) clearTimeout(timerRef.current);
      setDisplayText("");
      setIsTyping(false);
      indexRef.current = 0;
    }
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="draggable-panel"
          style={{
            top: "50%",
            left: "50%",
            width: "min(480px, 90vw)",
            padding: "36px 40px",
          }}
          initial={{ opacity: 0, y: 20, x: "-50%", translateY: "-50%" }}
          animate={{ opacity: 1, y: 0, x: "-50%", translateY: "-50%" }}
          exit={{ opacity: 0, y: 12, x: "-50%", translateY: "-50%" }}
          transition={{ type: "spring", stiffness: 320, damping: 28 }}
        >
          {/* Header */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-start",
              marginBottom: 28,
            }}
          >
            <div
              style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: "9px",
                letterSpacing: "0.16em",
                textTransform: "uppercase",
                opacity: 0.4,
              }}
            >
              About
            </div>
            <button
              className="nav-item"
              onClick={onClose}
              style={{ opacity: 0.35, fontSize: "9px" }}
            >
              × close
            </button>
          </div>

          {/* Typewriter text */}
          <div className="about-text" style={{ whiteSpace: "pre-wrap" }}>
            {displayText}
            {isTyping && <span className="typewriter-cursor" />}
          </div>

          {/* Decorative rule */}
          <div
            style={{
              marginTop: 32,
              height: 1,
              background: "rgba(0,0,0,0.1)",
            }}
          />

          {/* Links */}
          <div
            style={{
              marginTop: 20,
              display: "flex",
              flexDirection: "column",
              gap: 10,
            }}
          >
            {[
              { label: "Instagram", href: "https://instagram.com/charlieengman" },
              { label: "studio@charlieengman.com", href: "mailto:studio@charlieengman.com" },
              { label: "Represented by MAP Ltd", href: "#" },
            ].map((link) => (
              <a
                key={link.label}
                href={link.href}
                style={{
                  fontFamily: "'Space Mono', monospace",
                  fontSize: "10px",
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  color: "#000",
                  textDecoration: "none",
                  opacity: 0.5,
                  cursor: "none",
                  transition: "opacity 0.2s",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.opacity = "1")}
                onMouseLeave={(e) => (e.currentTarget.style.opacity = "0.5")}
                target="_blank"
                rel="noopener noreferrer"
              >
                {link.label}
              </a>
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
