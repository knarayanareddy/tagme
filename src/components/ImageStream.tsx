import { useEffect, useRef, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { images, type ImageItem } from "../data/content";

interface PlacedImage extends ImageItem {
  x: number;
  y: number;
  rotation: number;
  scale: number;
  zIndex: number;
  placedAt: number;
}

interface ImageStreamProps {
  onImageClick: (img: ImageItem) => void;
  onHoverChange: (hovering: boolean) => void;
  activeCategory: string;
  glitchMode: boolean;
  clearTrigger?: number;
  onCountChange?: (n: number) => void;
}

let zCounter = 1;

export default function ImageStream({
  onImageClick,
  onHoverChange,
  activeCategory,
  glitchMode,
  clearTrigger,
  onCountChange,
}: ImageStreamProps) {
  const [placed, setPlaced] = useState<PlacedImage[]>([]);
  const [nextIndex, setNextIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const lastSpawnPos = useRef({ x: 0, y: 0 });
  const spawnThreshold = 80;
  const prevClearRef = useRef(clearTrigger);

  const filteredImages =
    activeCategory === "all"
      ? images
      : images.filter((img) => img.category === activeCategory);

  // Clear when clearTrigger changes
  useEffect(() => {
    if (clearTrigger !== prevClearRef.current) {
      prevClearRef.current = clearTrigger;
      setPlaced([]);
    }
  }, [clearTrigger]);

  // Notify parent of count changes
  useEffect(() => {
    onCountChange?.(placed.length);
  }, [placed.length, onCountChange]);

  const spawnImage = useCallback(
    (x: number, y: number) => {
      const src = filteredImages[nextIndex % filteredImages.length];
      setNextIndex((n) => n + 1);

      const rotation = (Math.random() - 0.5) * 18;
      const scale = 0.68 + Math.random() * 0.55;
      const w = src.width * scale;
      const h = src.height * scale;

      const clampedX = Math.min(Math.max(x - w / 2, 10), window.innerWidth - w - 10);
      const clampedY = Math.min(Math.max(y - h / 2, 60), window.innerHeight - h - 60);

      const newImg: PlacedImage = {
        ...src,
        x: clampedX,
        y: clampedY,
        rotation,
        scale,
        zIndex: zCounter++,
        placedAt: Date.now(),
      };

      setPlaced((prev) => {
        const next = [...prev, newImg];
        return next.length > 30 ? next.slice(next.length - 30) : next;
      });
    },
    [filteredImages, nextIndex]
  );

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      const dx = e.clientX - lastSpawnPos.current.x;
      const dy = e.clientY - lastSpawnPos.current.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist > spawnThreshold) {
        lastSpawnPos.current = { x: e.clientX, y: e.clientY };
        spawnImage(e.clientX, e.clientY);
      }
    };
    window.addEventListener("mousemove", onMouseMove);
    return () => window.removeEventListener("mousemove", onMouseMove);
  }, [spawnImage]);

  // Seed on mount
  useEffect(() => {
    const seeds = [
      { x: window.innerWidth * 0.18, y: window.innerHeight * 0.38 },
      { x: window.innerWidth * 0.5,  y: window.innerHeight * 0.44 },
      { x: window.innerWidth * 0.76, y: window.innerHeight * 0.32 },
      { x: window.innerWidth * 0.34, y: window.innerHeight * 0.64 },
      { x: window.innerWidth * 0.64, y: window.innerHeight * 0.58 },
    ];
    seeds.forEach((s, i) => {
      setTimeout(() => spawnImage(s.x, s.y), i * 200);
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div
      ref={containerRef}
      className="stream-canvas"
      onDoubleClick={() => setPlaced([])}
      title="Double-click to clear canvas"
    >
      <AnimatePresence>
        {placed.map((img) => (
          <motion.div
            key={`${img.id}-${img.placedAt}`}
            className="img-card"
            style={{
              left: img.x,
              top: img.y,
              zIndex: img.zIndex,
              width: img.width * img.scale,
            }}
            initial={{
              opacity: 0,
              x: 160,
              rotate: img.rotation + (Math.random() > 0.5 ? 12 : -12),
              scale: 0.72,
            }}
            animate={{ opacity: 1, x: 0, rotate: img.rotation, scale: 1 }}
            exit={{ opacity: 0, scale: 0.88, transition: { duration: 0.2 } }}
            transition={{
              type: "spring",
              stiffness: 270,
              damping: 22,
              mass: 0.85,
            }}
            onHoverStart={() => onHoverChange(true)}
            onHoverEnd={() => onHoverChange(false)}
            onClick={(e) => { e.stopPropagation(); onImageClick(img); }}
            whileHover={{ scale: 1.05, zIndex: zCounter + 100, cursor: "none" }}
          >
            <img
              src={img.src}
              alt={img.alt}
              style={{
                width: "100%",
                height: "auto",
                display: "block",
                filter: glitchMode
                  ? `hue-rotate(${Math.floor(Math.random() * 4) * 90}deg) saturate(1.5) contrast(1.1)`
                  : "none",
                boxShadow: "4px 8px 28px rgba(0,0,0,0.14)",
                transition: "filter 0.1s",
              }}
              draggable={false}
            />
            {/* Category tag */}
            <div
              style={{
                position: "absolute",
                bottom: 7,
                right: 9,
                fontFamily: "'Space Mono', monospace",
                fontSize: "7px",
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                color: "#fff",
                textShadow: "0 1px 5px rgba(0,0,0,0.65)",
                opacity: 0.75,
                pointerEvents: "none",
              }}
            >
              {img.category}
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
