import { useCallback } from 'react';
import { useCanvasStore } from '../store/canvasStore';
import { canvasObjects, WORLD_SIZE, chapters } from '../data/canvasData';

const MAP_W = 160;
const MAP_H = 120;
const SCALE = MAP_W / WORLD_SIZE;

export default function Minimap() {
  const { viewX, viewY, zoom, viewportWidth, viewportHeight, minimapVisible, tweenTo } = useCanvasStore();

  // Viewport rect in world space
  const vpWorldX = -viewX / zoom;
  const vpWorldY = -viewY / zoom;
  const vpWorldW = viewportWidth / zoom;
  const vpWorldH = viewportHeight / zoom;

  const handleClick = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const mx = e.clientX - rect.left;
    const my = e.clientY - rect.top;
    const worldX = (mx / MAP_W) * WORLD_SIZE;
    const worldY = (my / MAP_H) * WORLD_SIZE;
    tweenTo(worldX, worldY, zoom);
  }, [zoom, tweenTo]);

  if (!minimapVisible) return null;

  // Clamp viewport rect to map bounds for display
  const vpX = Math.max(-MAP_W, Math.min(MAP_W * 2, vpWorldX * SCALE));
  const vpY = Math.max(-MAP_H, Math.min(MAP_H * 2, vpWorldY * SCALE));
  const vpW = Math.min(MAP_W * 2, vpWorldW * SCALE);
  const vpH = Math.min(MAP_H * 2, vpWorldH * SCALE);

  const centerX = vpX + vpW / 2;
  const centerY = vpY + vpH / 2;

  return (
    <div
      className="interactive"
      style={{
        position: 'fixed',
        bottom: 24,
        right: 24,
        width: MAP_W + 2,
        height: MAP_H + 2,
        zIndex: 200,
        background: 'rgba(10,10,10,0.88)',
        border: '1px solid rgba(240,237,232,0.07)',
        cursor: 'crosshair',
        backdropFilter: 'blur(6px)',
        overflow: 'hidden',
        animation: 'fadeIn 0.4s ease',
      }}
      onClick={handleClick}
      title="Click to navigate"
    >
      <svg
        width={MAP_W}
        height={MAP_H}
        style={{ position: 'absolute', top: 1, left: 1 }}
        viewBox={`0 0 ${MAP_W} ${MAP_H}`}
      >
        {/* World territory blobs for chapters */}
        {chapters.map((c) => (
          <ellipse
            key={`blob-${c.id}`}
            cx={c.worldX * SCALE}
            cy={c.worldY * SCALE}
            rx={12}
            ry={8}
            fill="rgba(200,146,122,0.06)"
          />
        ))}

        {/* Image dots */}
        {canvasObjects
          .filter((o) => o.type === 'image')
          .map((obj) => (
            <circle
              key={obj.id}
              cx={(obj.worldX + obj.width * 0.5) * SCALE}
              cy={(obj.worldY + (obj.height ?? 100) * 0.5) * SCALE}
              r={1.2}
              fill="rgba(240,237,232,0.22)"
            />
          ))}

        {/* Chapter markers */}
        {chapters.map((c) => (
          <circle
            key={`marker-${c.id}`}
            cx={c.worldX * SCALE}
            cy={c.worldY * SCALE}
            r={2.5}
            fill="rgba(200,146,122,0.5)"
          />
        ))}

        {/* Viewport rect */}
        <rect
          x={vpX}
          y={vpY}
          width={Math.max(2, vpW)}
          height={Math.max(2, vpH)}
          fill="rgba(200,146,122,0.05)"
          stroke="rgba(200,146,122,0.5)"
          strokeWidth={0.8}
        />

        {/* Viewport crosshair center */}
        <line x1={centerX - 4} y1={centerY} x2={centerX + 4} y2={centerY} stroke="rgba(200,146,122,0.7)" strokeWidth={0.6} />
        <line x1={centerX} y1={centerY - 4} x2={centerX} y2={centerY + 4} stroke="rgba(200,146,122,0.7)" strokeWidth={0.6} />
      </svg>

      {/* Label */}
      <div style={{
        position: 'absolute',
        bottom: 3,
        left: 5,
        fontFamily: '"EB Garamond", Georgia, serif',
        fontSize: 8,
        letterSpacing: '0.2em',
        textTransform: 'uppercase',
        color: 'rgba(240,237,232,0.18)',
        pointerEvents: 'none',
        userSelect: 'none',
      }}>
        world
      </div>

      {/* Zoom level */}
      <div style={{
        position: 'absolute',
        bottom: 3,
        right: 5,
        fontFamily: 'monospace',
        fontSize: 8,
        color: 'rgba(240,237,232,0.18)',
        pointerEvents: 'none',
        userSelect: 'none',
      }}>
        {Math.round(zoom * 100)}%
      </div>
    </div>
  );
}
