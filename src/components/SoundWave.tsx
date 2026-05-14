import { useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface SoundWaveProps {
  visible: boolean;
  onClose: () => void;
}

export default function SoundWave({ visible, onClose }: SoundWaveProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number>(0);
  const timeRef = useRef(0);
  const mouseRef = useRef({ x: 0.5, y: 0.5 });

  useEffect(() => {
    if (!visible) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const onMouseMove = (e: MouseEvent) => {
      mouseRef.current = {
        x: e.clientX / window.innerWidth,
        y: e.clientY / window.innerHeight,
      };
    };
    window.addEventListener("mousemove", onMouseMove);

    const draw = () => {
      const W = canvas.width;
      const H = canvas.height;
      ctx.clearRect(0, 0, W, H);

      timeRef.current += 0.018;
      const t = timeRef.current;
      const mx = mouseRef.current.x;
      const my = mouseRef.current.y;

      const numWaves = 6;
      for (let w = 0; w < numWaves; w++) {
        const freq = 2 + w * 0.7 + mx * 4;
        const amp = (H * 0.08) * (1 + my * 0.8) * (1 - w * 0.1);
        const speed = t * (1 + w * 0.3);
        const phase = (w / numWaves) * Math.PI * 2;
        const yBase = H / 2 + (w - numWaves / 2) * 8;
        const hue = (w * 40 + t * 20) % 360;

        ctx.beginPath();
        ctx.strokeStyle = `hsla(${hue}, 60%, 40%, ${0.6 - w * 0.06})`;
        ctx.lineWidth = 1.2 - w * 0.1;

        for (let x = 0; x <= W; x += 2) {
          const xNorm = x / W;
          const y =
            yBase +
            Math.sin(xNorm * freq * Math.PI * 2 + speed + phase) * amp +
            Math.sin(xNorm * (freq * 1.5) + speed * 0.7 + phase) * amp * 0.3;

          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }

      rafRef.current = requestAnimationFrame(draw);
    };

    rafRef.current = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("mousemove", onMouseMove);
    };
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="draggable-panel"
          style={{
            bottom: 80,
            left: 28,
            width: 280,
            padding: 0,
            overflow: "hidden",
          }}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          transition={{ type: "spring", stiffness: 320, damping: 28 }}
        >
          <div style={{ padding: "14px 16px", display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid rgba(0,0,0,0.08)" }}>
            <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "8px", letterSpacing: "0.14em", textTransform: "uppercase", opacity: 0.4 }}>
              Wave Field · move mouse
            </span>
            <button className="nav-item" onClick={onClose} style={{ opacity: 0.3 }}>×</button>
          </div>
          <canvas
            ref={canvasRef}
            width={280}
            height={100}
            style={{ display: "block", background: "#f0ece4" }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
