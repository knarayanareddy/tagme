import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { images } from "../data/content";

// Simulated dominant colors extracted from each image
const imagePalettes: Record<number, string[]> = {
  1:  ["#c4937a", "#e8c4b8", "#8b5e52", "#d4a896", "#f0ddd6"],
  2:  ["#7a93c4", "#c4d4e8", "#52658b", "#96aad4", "#d6dff0"],
  3:  ["#c4bc7a", "#e8e4c4", "#8b845e", "#d4cf96", "#f0eedд"],
  4:  ["#9a7ac4", "#d4c8e8", "#6e528b", "#c0a0d4", "#e8def0"],
  5:  ["#c47a93", "#e8c4d4", "#8b5269", "#d496b4", "#f0d6e4"],
  6:  ["#7ac493", "#c4e8d4", "#528b69", "#96d4b0", "#d6f0e4"],
  7:  ["#c4a07a", "#e8d8c4", "#8b6e52", "#d4bc96", "#f0e8d6"],
  8:  ["#c47a7a", "#f0c8c8", "#8b5252", "#d49696", "#f0d6d6"],
  9:  ["#7ac4d4", "#c8e8f0", "#528b96", "#96c8d4", "#d6eef0"],
  10: ["#7a8b7a", "#c8d8c8", "#526952", "#96b496", "#d6e8d6"],
  11: ["#c4b87a", "#e8e0d8", "#8b7e52", "#d4c896", "#f0e8d6"],
  12: ["#927ac4", "#d8c8f0", "#66528b", "#b4a0d4", "#e6def0"],
  13: ["#c4947a", "#f0d8c0", "#8b6652", "#d4b096", "#f0e0d0"],
  14: ["#7a9cc4", "#c8d8e8", "#52708b", "#96b4d4", "#d6e4f0"],
  15: ["#a87ac4", "#e0c8e8", "#7a528b", "#c4a0d4", "#ecd6f0"],
  16: ["#c4c47a", "#e8e8c8", "#8b8b52", "#d4d496", "#f0f0d6"],
  17: ["#7ac4a0", "#c8e8d8", "#528b6e", "#96d4b8", "#d6f0e4"],
  18: ["#c47a9a", "#f0c8d8", "#8b526c", "#d496b0", "#f0d6e0"],
  19: ["#7ab4c4", "#d0e8f0", "#527e8b", "#96c8d4", "#d6eef0"],
  20: ["#c4987a", "#e8d0c8", "#8b6252", "#d4b896", "#f0e0d8"],
};

interface ColorPaletteProps {
  visible: boolean;
  onClose: () => void;
}

export default function ColorPaletteExtractor({ visible, onClose }: ColorPaletteProps) {
  const [selected, setSelected] = useState(0);
  const palette = imagePalettes[selected + 1] || imagePalettes[1];

  useEffect(() => {
    if (visible) {
      const interval = setInterval(() => {
        setSelected((s) => (s + 1) % images.length);
      }, 2200);
      return () => clearInterval(interval);
    }
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="draggable-panel"
          style={{
            top: 100,
            right: 28,
            width: 220,
            padding: "24px 20px",
          }}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 20 }}
          transition={{ type: "spring", stiffness: 320, damping: 28 }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18 }}>
            <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "8px", letterSpacing: "0.14em", textTransform: "uppercase", opacity: 0.4 }}>
              Color Field
            </span>
            <button className="nav-item" onClick={onClose} style={{ opacity: 0.3 }}>×</button>
          </div>

          {/* Large color swatch */}
          <motion.div
            style={{ width: "100%", height: 80, marginBottom: 12, position: "relative", overflow: "hidden" }}
            key={selected}
          >
            {palette.map((color, i) => (
              <motion.div
                key={color}
                style={{
                  position: "absolute",
                  top: 0,
                  left: `${(i / palette.length) * 100}%`,
                  width: `${100 / palette.length}%`,
                  height: "100%",
                  background: color,
                }}
                initial={{ scaleY: 0, originY: 1 }}
                animate={{ scaleY: 1 }}
                transition={{ delay: i * 0.08, duration: 0.4, ease: "easeOut" }}
              />
            ))}
          </motion.div>

          {/* Small swatches */}
          <div style={{ display: "flex", gap: 4, marginBottom: 14 }}>
            {palette.map((color) => (
              <div
                key={color}
                title={color}
                style={{
                  flex: 1,
                  height: 20,
                  background: color,
                  cursor: "none",
                  border: "1px solid rgba(0,0,0,0.06)",
                }}
              />
            ))}
          </div>

          {/* Hex codes */}
          <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            {palette.map((color) => (
              <div key={color} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <div style={{ width: 8, height: 8, background: color, borderRadius: "50%" }} />
                <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "8px", letterSpacing: "0.06em", opacity: 0.5 }}>
                  {color}
                </span>
              </div>
            ))}
          </div>

          <div style={{ marginTop: 16, fontFamily: "'Space Mono', monospace", fontSize: "7px", letterSpacing: "0.1em", opacity: 0.3, textTransform: "uppercase" }}>
            Auto-cycling · image {selected + 1}/{images.length}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
