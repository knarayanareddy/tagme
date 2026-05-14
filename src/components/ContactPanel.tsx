import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface ContactPanelProps {
  visible: boolean;
  onClose: () => void;
}

export default function ContactPanel({ visible, onClose }: ContactPanelProps) {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => {
      setSent(false);
      setForm({ name: "", email: "", message: "" });
    }, 3000);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="draggable-panel"
          style={{
            bottom: 80,
            right: 28,
            width: "min(360px, 90vw)",
            padding: "28px 32px",
          }}
          initial={{ opacity: 0, y: 16, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 10, scale: 0.97 }}
          transition={{ type: "spring", stiffness: 340, damping: 28 }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
            <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "9px", letterSpacing: "0.16em", textTransform: "uppercase", opacity: 0.4 }}>
              Get in touch
            </div>
            <button className="nav-item" onClick={onClose} style={{ opacity: 0.35 }}>
              × close
            </button>
          </div>

          <AnimatePresence mode="wait">
            {sent ? (
              <motion.div
                key="sent"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                style={{
                  fontFamily: "'IM Fell English', serif",
                  fontStyle: "italic",
                  fontSize: "18px",
                  lineHeight: 1.5,
                  color: "#111",
                  paddingTop: 8,
                  paddingBottom: 8,
                }}
              >
                Message received.
                <br />
                <span style={{ opacity: 0.4, fontSize: 14 }}>We'll be in touch.</span>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                onSubmit={handleSubmit}
                style={{ display: "flex", flexDirection: "column", gap: 18 }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <div>
                  <input
                    className="contact-input"
                    placeholder="your name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <input
                    className="contact-input"
                    type="email"
                    placeholder="your email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <textarea
                    className="contact-input"
                    placeholder="your message"
                    rows={3}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    required
                    style={{ resize: "none", lineHeight: 1.6 }}
                  />
                </div>
                <button
                  type="submit"
                  style={{
                    fontFamily: "'Space Mono', monospace",
                    fontSize: "9px",
                    letterSpacing: "0.16em",
                    textTransform: "uppercase",
                    background: "#000",
                    color: "#f0ece4",
                    border: "none",
                    padding: "10px 0",
                    cursor: "none",
                    transition: "opacity 0.2s",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.7")}
                  onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
                >
                  Send →
                </button>
              </motion.form>
            )}
          </AnimatePresence>

          <div style={{ marginTop: 24, paddingTop: 20, borderTop: "1px solid rgba(0,0,0,0.1)" }}>
            <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "9px", letterSpacing: "0.1em", opacity: 0.35, marginBottom: 6 }}>
              Direct
            </div>
            <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "9px", letterSpacing: "0.08em", opacity: 0.55 }}>
              studio@charlieengman.com
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
