import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { type ImageItem } from "../data/content";

interface LightboxProps {
  image: ImageItem | null;
  onClose: () => void;
}

export default function Lightbox({ image, onClose }: LightboxProps) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <AnimatePresence>
      {image && (
        <motion.div
          className="lightbox-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onClick={onClose}
        >
          <motion.div
            style={{ position: "relative" }}
            onClick={(e) => e.stopPropagation()}
            initial={{ scale: 0.88, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.92, opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 26 }}
          >
            <img
              src={image.src.replace("w=600", "w=1200")}
              alt={image.alt}
              className="lightbox-img"
            />

            {/* Category badge */}
            <div
              style={{
                position: "absolute",
                top: 16,
                left: 16,
                fontFamily: "'Space Mono', monospace",
                fontSize: "9px",
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                background: "#000",
                color: "#f0ece4",
                padding: "4px 10px",
              }}
            >
              {image.category}
            </div>

            {/* Close hint */}
            <div
              style={{
                position: "absolute",
                top: 16,
                right: 16,
                fontFamily: "'Space Mono', monospace",
                fontSize: "9px",
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: "#000",
                opacity: 0.45,
                cursor: "none",
              }}
              onClick={onClose}
            >
              esc / close
            </div>

            {/* Color swatch */}
            <div
              style={{
                position: "absolute",
                bottom: 16,
                left: 16,
                display: "flex",
                alignItems: "center",
                gap: 8,
              }}
            >
              <div
                style={{
                  width: 18,
                  height: 18,
                  background: image.color,
                  border: "1px solid rgba(0,0,0,0.15)",
                }}
              />
              <span
                style={{
                  fontFamily: "'Space Mono', monospace",
                  fontSize: "9px",
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  opacity: 0.4,
                }}
              >
                {image.color}
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
