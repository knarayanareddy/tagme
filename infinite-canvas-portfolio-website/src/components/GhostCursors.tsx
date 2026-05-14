import { useEffect, useRef } from 'react';
import { useCanvasStore } from '../store/canvasStore';

const GHOST_COLORS = ['#a8d8ea', '#aa96da', '#fcbad3', '#ffffd2', '#b8f0b8', '#f0c4a8'];

interface SimGhost {
  id: string;
  worldX: number;
  worldY: number;
  color: string;
  targetX: number;
  targetY: number;
}

export default function GhostCursors() {
  const containerRef = useRef<HTMLDivElement>(null);
  const ghostsRef = useRef<SimGhost[]>([]);
  const animRef = useRef<number>(0);

  useEffect(() => {
    ghostsRef.current = Array.from({ length: 3 }, (_, i) => ({
      id: `ghost-${i}`,
      worldX: 4800 + i * 300,
      worldY: 4800 + i * 200,
      color: GHOST_COLORS[i % GHOST_COLORS.length],
      targetX: 4500 + Math.random() * 1000,
      targetY: 4500 + Math.random() * 1000,
    }));

    const animate = () => {
      for (const ghost of ghostsRef.current) {
        ghost.worldX += (ghost.targetX - ghost.worldX) * 0.002;
        ghost.worldY += (ghost.targetY - ghost.worldY) * 0.002;

        if (
          Math.abs(ghost.worldX - ghost.targetX) < 5 &&
          Math.abs(ghost.worldY - ghost.targetY) < 5
        ) {
          ghost.targetX = 4200 + Math.random() * 1600;
          ghost.targetY = 4200 + Math.random() * 1600;
        }
      }

      if (containerRef.current) {
        const store = useCanvasStore.getState();
        for (const ghost of ghostsRef.current) {
          const el = containerRef.current.querySelector(
            `[data-ghost="${ghost.id}"]`
          ) as HTMLElement | null;
          if (!el) continue;
          el.style.left = `${ghost.worldX}px`;
          el.style.top = `${ghost.worldY}px`;
          const sx = ghost.worldX * store.zoom + store.viewX;
          const sy = ghost.worldY * store.zoom + store.viewY;
          const inView =
            sx > -50 && sx < window.innerWidth + 50 &&
            sy > -50 && sy < window.innerHeight + 50;
          el.style.opacity = inView ? '0.8' : '0';
        }
      }

      animRef.current = requestAnimationFrame(animate);
    };

    animRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animRef.current);
  }, []);

  return (
    <div
      ref={containerRef}
      style={{ position: 'absolute', top: 0, left: 0, pointerEvents: 'none', zIndex: 30 }}
    >
      {GHOST_COLORS.slice(0, 3).map((color, i) => (
        <div
          key={i}
          data-ghost={`ghost-${i}`}
          style={{
            position: 'absolute',
            width: 12,
            height: 12,
            borderRadius: '50%',
            background: color,
            boxShadow: `0 0 12px 4px ${color}60, 0 0 24px 8px ${color}30`,
            transform: 'translate(-50%, -50%)',
            transition: 'opacity 0.5s ease',
            pointerEvents: 'none',
          }}
        />
      ))}
    </div>
  );
}
