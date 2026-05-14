import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface LoadingScreenProps {
  onComplete: () => void;
}

const shapes = ["square", "circle", "diamond", "circle", "square", "diamond", "circle", "square"];

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setVisible(false);
            setTimeout(onComplete, 600);
          }, 300);
          return 100;
        }
        return p + Math.random() * 8 + 2;
      });
    }, 80);
    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="loading-screen"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
        >
          <div className="loading-icon-grid mb-8">
            {shapes.map((shape, i) => (
              <motion.div
                key={i}
                className="loading-dot"
                style={{
                  borderRadius:
                    shape === "circle" ? "50%" : shape === "diamond" ? "0" : "2px",
                  transform: shape === "diamond" ? "rotate(45deg)" : "none",
                }}
                animate={{
                  opacity: [1, 0.15, 1],
                  scale: [1, 0.4, 1],
                }}
                transition={{
                  duration: 0.9,
                  delay: i * 0.1,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            ))}
          </div>

          <div
            style={{
              fontFamily: "'Space Mono', monospace",
              fontSize: "9px",
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "#000",
              opacity: 0.4,
              marginBottom: "16px",
            }}
          >
            loading images, please be patient
          </div>

          <div
            style={{
              width: "160px",
              height: "1px",
              background: "rgba(0,0,0,0.12)",
              position: "relative",
              overflow: "hidden",
            }}
          >
            <motion.div
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                height: "100%",
                background: "#000",
                width: `${progress}%`,
              }}
              transition={{ ease: "linear" }}
            />
          </div>

          <motion.div
            style={{
              fontFamily: "'IM Fell English', serif",
              fontStyle: "italic",
              fontSize: "clamp(28px, 4vw, 48px)",
              color: "#000",
              marginTop: "40px",
              letterSpacing: "-0.01em",
            }}
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            Charlie Engman
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
