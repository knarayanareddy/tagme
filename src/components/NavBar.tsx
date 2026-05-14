import { motion } from "framer-motion";
import { categories } from "../data/content";

interface NavBarProps {
  onAbout: () => void;
  onContact: () => void;
  onGlitch: () => void;
  onHueShift: () => void;
  onClear: () => void;
  onPalette: () => void;
  onWave: () => void;
  activeCategory: string;
  onCategoryChange: (cat: string) => void;
  glitchMode: boolean;
  hue: number;
}

export default function NavBar({
  onAbout,
  onContact,
  onGlitch,
  onHueShift,
  onClear,
  onPalette,
  onWave,
  activeCategory,
  onCategoryChange,
  glitchMode,
  hue,
}: NavBarProps) {
  return (
    <>
      {/* ── TOP NAV ── */}
      <div className="nav-bar">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.5 }}
        >
          <span className="nav-logo glitch-text" data-text="Charlie Engman">
            Charlie Engman
          </span>
        </motion.div>

        <motion.div
          className="nav-items"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          <button className="nav-item" onClick={onAbout}>About</button>
          <button className="nav-item" onClick={onContact}>Contact</button>
          <button className="nav-item" onClick={onPalette}>Palette</button>
          <button className="nav-item" onClick={onWave}>Wave</button>
          <button
            className="nav-item"
            onClick={onGlitch}
            style={{ color: glitchMode ? "#ff0080" : "#000" }}
          >
            {glitchMode ? "✦ Glitch" : "Glitch"}
          </button>

          {/* Hue knob */}
          <motion.button
            className="hue-knob"
            onClick={onHueShift}
            title="Shift color"
            animate={{ rotate: hue }}
            transition={{ type: "spring", stiffness: 200, damping: 20 }}
          />

          <button className="nav-item" onClick={onClear}>Clear</button>
        </motion.div>
      </div>

      {/* ── CATEGORY STRIP ── */}
      <motion.div
        style={{
          position: "fixed",
          top: 62,
          left: 28,
          zIndex: 3000,
          display: "flex",
          gap: 18,
          alignItems: "center",
          mixBlendMode: "multiply",
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.45, duration: 0.5 }}
      >
        {categories.map((cat) => (
          <button
            key={cat}
            className="nav-item"
            onClick={() => onCategoryChange(cat)}
            style={{
              opacity: activeCategory === cat ? 1 : 0.32,
              borderBottom: activeCategory === cat ? "1px solid #000" : "none",
              paddingBottom: activeCategory === cat ? 2 : 0,
            }}
          >
            {cat}
          </button>
        ))}
      </motion.div>
    </>
  );
}
