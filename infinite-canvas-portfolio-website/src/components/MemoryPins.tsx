import { useState } from 'react';
import { useCanvasStore } from '../store/canvasStore';

export default function MemoryPins() {
  const { memoryPins, removePin } = useCanvasStore();
  const [hoveredPin, setHoveredPin] = useState<string | null>(null);
  const now = Date.now();
  const EXPIRY = 72 * 60 * 60 * 1000; // 72 hours

  // Auto-remove expired pins
  const validPins = memoryPins.filter((pin) => {
    const age = now - pin.createdAt;
    if (age > EXPIRY) {
      setTimeout(() => removePin(pin.id), 0);
      return false;
    }
    return true;
  });

  return (
    <div style={{ position: 'absolute', top: 0, left: 0, pointerEvents: 'none', zIndex: 25 }}>
      {validPins.map((pin) => {
        const age = now - pin.createdAt;
        const lifeRatio = age / EXPIRY;
        const opacity = Math.max(0.2, 1 - lifeRatio * 0.6);

        return (
          <div
            key={pin.id}
            className="interactive"
            style={{
              position: 'absolute',
              left: pin.worldX,
              top: pin.worldY,
              transform: 'translate(-50%, -50%)',
              pointerEvents: 'all',
              cursor: 'default',
            }}
            onMouseEnter={() => setHoveredPin(pin.id)}
            onMouseLeave={() => setHoveredPin(null)}
          >
            {/* Pin glow dot */}
            <div
              style={{
                width: 8,
                height: 8,
                borderRadius: '50%',
                background: pin.color,
                boxShadow: `0 0 8px 3px ${pin.color}60`,
                opacity,
                transition: 'opacity 2s ease',
                animation: 'pinPulse 2.5s ease-in-out infinite',
              }}
            />
            {/* Tooltip */}
            {hoveredPin === pin.id && pin.note && (
              <div
                style={{
                  position: 'absolute',
                  bottom: 16,
                  left: '50%',
                  transform: 'translateX(-50%)',
                  background: 'none',
                  color: 'rgba(240,237,232,0.8)',
                  fontFamily: '"EB Garamond", Georgia, serif',
                  fontStyle: 'italic',
                  fontSize: 13,
                  whiteSpace: 'nowrap',
                  maxWidth: 200,
                  textAlign: 'center',
                  pointerEvents: 'none',
                  animation: 'fadeIn 0.3s ease',
                  textShadow: '0 0 20px rgba(0,0,0,1)',
                  lineHeight: 1.4,
                }}
              >
                {pin.note}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
