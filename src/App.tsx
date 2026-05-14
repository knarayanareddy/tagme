import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import CustomCursor from "./components/CustomCursor";
import LoadingScreen from "./components/LoadingScreen";
import ImageStream from "./components/ImageStream";
import NavBar from "./components/NavBar";
import BottomBar from "./components/BottomBar";
import AboutPanel from "./components/AboutPanel";
import ContactPanel from "./components/ContactPanel";
import Lightbox from "./components/Lightbox";
import ManifestoQuote from "./components/ManifestoQuote";
import RippleEffect from "./components/RippleEffect";
import ScrollHint from "./components/ScrollHint";
import ColorPaletteExtractor from "./components/ColorPaletteExtractor";
import SoundWave from "./components/SoundWave";
import ContextMenu from "./components/ContextMenu";
import { type ImageItem } from "./data/content";

const HUE_STEPS = [0, 40, 80, 140, 200, 270, 320];
const BG_COLORS  = ["#f0ece4", "#ece4f0", "#e4f0ec", "#f0e4ec", "#e4ecf0", "#f0ede4", "#ece4e4"];

export default function App() {
  const [loaded, setLoaded]             = useState(false);
  const [hovering, setHovering]         = useState(false);
  const [aboutOpen, setAboutOpen]       = useState(false);
  const [contactOpen, setContactOpen]   = useState(false);
  const [paletteOpen, setPaletteOpen]   = useState(false);
  const [waveOpen, setWaveOpen]         = useState(false);
  const [lightboxImg, setLightboxImg]   = useState<ImageItem | null>(null);
  const [activeCategory, setActiveCategory] = useState("all");
  const [glitchMode, setGlitchMode]     = useState(false);
  const [hueIndex, setHueIndex]         = useState(0);
  const [imageCount, setImageCount]     = useState(0);
  const [showClearHint, setShowClearHint] = useState(false);
  const [clearTrigger, setClearTrigger] = useState(0);

  const hue     = HUE_STEPS[hueIndex];
  const bgColor = BG_COLORS[hueIndex];

  // Push hue CSS var
  useEffect(() => {
    document.documentElement.style.setProperty("--hue-shift", `${hue}deg`);
  }, [hue]);

  // Glitch body flicker
  useEffect(() => {
    if (!glitchMode) {
      document.body.style.transform = "none";
      return;
    }
    const id = setInterval(() => {
      document.body.style.transform = `translate(${(Math.random() - 0.5) * 4}px,${(Math.random() - 0.5) * 3}px)`;
      setTimeout(() => { document.body.style.transform = "none"; }, 70);
    }, 1400);
    return () => { clearInterval(id); document.body.style.transform = "none"; };
  }, [glitchMode]);

  const handleLoadComplete = useCallback(() => setLoaded(true), []);

  const handleHueShift = () => setHueIndex(i => (i + 1) % HUE_STEPS.length);

  const handleClear = () => {
    setImageCount(0);
    setClearTrigger(t => t + 1);
    setShowClearHint(true);
    setTimeout(() => setShowClearHint(false), 2200);
  };

  const closeAllPanels = () => {
    setAboutOpen(false);
    setContactOpen(false);
    setPaletteOpen(false);
    setWaveOpen(false);
  };

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        overflow: "hidden",
        background: bgColor,
        transition: "background 1.2s ease",
        position: "relative",
      }}
      className="hue-filter"
    >
      {/* Film grain */}
      <div className="grain-overlay" />

      {/* Custom cursor */}
      <CustomCursor hovering={hovering} dragging={false} />

      {/* Click ripples */}
      <RippleEffect />

      {/* Loading */}
      {!loaded && <LoadingScreen onComplete={handleLoadComplete} />}

      <AnimatePresence>
        {loaded && (
          <motion.div
            style={{ width: "100%", height: "100%", position: "relative" }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9 }}
          >
            {/* ── IMAGE STREAM ──────────────────────────── */}
            <ImageStream
              onImageClick={img => { closeAllPanels(); setLightboxImg(img); }}
              onHoverChange={setHovering}
              activeCategory={activeCategory}
              glitchMode={glitchMode}
              clearTrigger={clearTrigger}
              onCountChange={setImageCount}
            />

            {/* ── NAV ───────────────────────────────────── */}
            <NavBar
              onAbout={() => { setAboutOpen(o => !o); setContactOpen(false); }}
              onContact={() => { setContactOpen(o => !o); setAboutOpen(false); }}
              onGlitch={() => setGlitchMode(g => !g)}
              onHueShift={handleHueShift}
              onClear={handleClear}
              onPalette={() => setPaletteOpen(o => !o)}
              onWave={() => setWaveOpen(o => !o)}
              activeCategory={activeCategory}
              onCategoryChange={cat => setActiveCategory(cat)}
              glitchMode={glitchMode}
              hue={hue}
            />

            {/* ── BOTTOM BAR ────────────────────────────── */}
            <BottomBar imageCount={imageCount} />

            {/* ── FLOATING PANELS ───────────────────────── */}
            <AboutPanel   visible={aboutOpen}   onClose={() => setAboutOpen(false)} />
            <ContactPanel visible={contactOpen} onClose={() => setContactOpen(false)} />
            <ColorPaletteExtractor visible={paletteOpen} onClose={() => setPaletteOpen(false)} />
            <SoundWave    visible={waveOpen}    onClose={() => setWaveOpen(false)} />

            {/* ── LIGHTBOX ──────────────────────────────── */}
            <Lightbox image={lightboxImg} onClose={() => setLightboxImg(null)} />

            {/* ── MANIFESTO QUOTES ──────────────────────── */}
            <ManifestoQuote />

            {/* ── SCROLL HINT ───────────────────────────── */}
            <ScrollHint />

            {/* ── CONTEXT MENU ──────────────────────────── */}
            <ContextMenu
              onClear={handleClear}
              onGlitch={() => setGlitchMode(g => !g)}
              onAbout={() => { setAboutOpen(o => !o); setContactOpen(false); }}
              onContact={() => { setContactOpen(o => !o); setAboutOpen(false); }}
            />

            {/* ── TABULA RASA flash ─────────────────────── */}
            <AnimatePresence>
              {showClearHint && (
                <motion.div
                  style={{
                    position: "fixed",
                    inset: 0,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    pointerEvents: "none",
                    zIndex: 6000,
                  }}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  <motion.span
                    style={{
                      fontFamily: "'IM Fell English', serif",
                      fontStyle: "italic",
                      fontSize: "clamp(32px, 6vw, 72px)",
                      color: "#000",
                      mixBlendMode: "multiply",
                      letterSpacing: "-0.02em",
                    }}
                    initial={{ scale: 0.88, opacity: 0, y: 10 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    exit={{ scale: 1.06, opacity: 0 }}
                    transition={{ type: "spring", stiffness: 260, damping: 22 }}
                  >
                    tabula rasa.
                  </motion.span>
                </motion.div>
              )}
            </AnimatePresence>

            {/* ── HUE STEP DOTS ─────────────────────────── */}
            <motion.div
              style={{
                position: "fixed",
                top: 22,
                left: "50%",
                transform: "translateX(-50%)",
                display: "flex",
                gap: 5,
                zIndex: 3000,
                pointerEvents: "none",
              }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9, duration: 0.5 }}
            >
              {HUE_STEPS.map((h, i) => (
                <motion.div
                  key={h}
                  animate={{ width: i === hueIndex ? 18 : 6 }}
                  style={{
                    height: 6,
                    background: `hsl(${h}, 45%, 62%)`,
                    borderRadius: 3,
                    opacity: i === hueIndex ? 1 : 0.38,
                  }}
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              ))}
            </motion.div>

            {/* ── GLITCH INDICATOR ──────────────────────── */}
            <AnimatePresence>
              {glitchMode && (
                <motion.div
                  style={{
                    position: "fixed",
                    top: "50%",
                    right: 24,
                    fontFamily: "'Space Mono', monospace",
                    fontSize: "8px",
                    letterSpacing: "0.16em",
                    textTransform: "uppercase",
                    color: "#ff0080",
                    zIndex: 3000,
                    pointerEvents: "none",
                    writingMode: "vertical-rl",
                  }}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: [0.4, 1, 0.4] }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 1.1, repeat: Infinity }}
                >
                  ✦ glitch mode ✦
                </motion.div>
              )}
            </AnimatePresence>

            {/* ── COPYRIGHT ─────────────────────────────── */}
            <div
              style={{
                position: "fixed",
                bottom: 18,
                right: 28,
                fontFamily: "'Space Mono', monospace",
                fontSize: "8px",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: "#000",
                opacity: 0.22,
                zIndex: 3000,
                pointerEvents: "none",
              }}
            >
              © {new Date().getFullYear()} Charlie Engman
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
