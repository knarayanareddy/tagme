import { useState, useRef, useCallback, useEffect } from 'react';
import { CanvasObject } from '../data/canvasData';
import { useCanvasStore } from '../store/canvasStore';

interface Props {
  object: CanvasObject;
}

const GRAIN_SVG = `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.045'/%3E%3C/svg%3E")`;

export default function CanvasItem({ object }: Props) {
  const [isHovered, setIsHovered] = useState(false);
  const [filmstripIndex, setFilmstripIndex] = useState(0);
  const filmstripTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const ribbonTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const { openLightbox, showContextRibbon, timeOfDay, temporalDrift } = useCanvasStore();

  const getTimeFilter = (): string => {
    if (!temporalDrift) return '';
    switch (timeOfDay) {
      case 'dawn': return 'brightness(0.88) saturate(0.75) sepia(0.12)';
      case 'day': return '';
      case 'dusk': return 'brightness(0.82) saturate(1.1) sepia(0.22) hue-rotate(-12deg)';
      case 'night': return 'brightness(0.65) saturate(0.5) hue-rotate(20deg)';
    }
  };

  const handleMouseEnter = useCallback(() => {
    setIsHovered(true);

    // Start filmstrip cycling if available
    if (object.hoverFilmstrip && object.hoverFilmstrip.length > 0) {
      let idx = 0;
      filmstripTimerRef.current = setInterval(() => {
        idx = (idx + 1) % (object.hoverFilmstrip!.length + 1);
        setFilmstripIndex(idx);
      }, 400);
    }

    // Context ribbon after 3s
    if (object.projectName) {
      ribbonTimerRef.current = setTimeout(() => {
        showContextRibbon({
          project: object.projectName!,
          year: object.year ?? 0,
          caption: object.caption ?? '',
        });
        setTimeout(() => showContextRibbon(null), 4000);
      }, 3000);
    }
  }, [object, showContextRibbon]);

  const handleMouseLeave = useCallback(() => {
    setIsHovered(false);
    setFilmstripIndex(0);
    if (filmstripTimerRef.current) { clearInterval(filmstripTimerRef.current); filmstripTimerRef.current = null; }
    if (ribbonTimerRef.current) { clearTimeout(ribbonTimerRef.current); ribbonTimerRef.current = null; }
  }, []);

  const handleClick = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    if (object.type === 'image' && object.src) {
      openLightbox(object.src, object.caption ?? null, object.projectName ?? null, object.year ?? null);
    }
  }, [object, openLightbox]);

  useEffect(() => {
    return () => {
      if (filmstripTimerRef.current) clearInterval(filmstripTimerRef.current);
      if (ribbonTimerRef.current) clearTimeout(ribbonTimerRef.current);
    };
  }, []);

  const baseStyle: React.CSSProperties = {
    position: 'absolute',
    left: object.worldX,
    top: object.worldY,
    width: object.width,
    zIndex: object.zIndex,
    transform: `rotate(${object.rotation}deg) scale(${isHovered && object.type === 'image' ? 1.035 : 1})`,
    transformOrigin: 'center center',
    transition: 'transform 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94), box-shadow 0.4s ease',
  };

  // ═══ IMAGE ═══
  if (object.type === 'image') {
    const allSrcs = [object.src ?? '', ...(object.hoverFilmstrip ?? [])];
    const displaySrc = allSrcs[filmstripIndex] ?? object.src ?? '';

    return (
      <div
        className="interactive"
        style={{
          ...baseStyle,
          height: object.height,
          cursor: 'pointer',
          boxShadow: isHovered
            ? '0 24px 80px rgba(0,0,0,0.7), 0 0 0 1px rgba(200,146,122,0.15)'
            : '0 8px 40px rgba(0,0,0,0.5)',
          overflow: 'visible',
        }}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onClick={handleClick}
      >
        {/* Image */}
        <div style={{ position: 'relative', width: '100%', height: '100%', overflow: 'hidden' }}>
          <img
            src={displaySrc}
            alt={object.caption ?? ''}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              display: 'block',
              filter: getTimeFilter(),
              transition: 'filter 3s ease-in-out, opacity 0.2s ease',
              userSelect: 'none',
            }}
            loading="lazy"
            draggable={false}
          />

          {/* Grain overlay */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              backgroundImage: GRAIN_SVG,
              pointerEvents: 'none',
              mixBlendMode: 'overlay',
              zIndex: 2,
            }}
          />

          {/* Hover vignette */}
          {isHovered && (
            <div style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(to bottom, transparent 50%, rgba(10,8,8,0.5))',
              zIndex: 3,
              pointerEvents: 'none',
              animation: 'fadeIn 0.3s ease',
            }} />
          )}

          {/* Filmstrip dots */}
          {isHovered && object.hoverFilmstrip && object.hoverFilmstrip.length > 0 && (
            <div style={{
              position: 'absolute',
              bottom: 10,
              right: 10,
              display: 'flex',
              gap: 4,
              zIndex: 4,
            }}>
              {allSrcs.map((_, idx) => (
                <div key={idx} style={{
                  width: 5,
                  height: 5,
                  borderRadius: '50%',
                  background: filmstripIndex === idx ? '#c8927a' : 'rgba(240,237,232,0.35)',
                  transition: 'background 0.2s ease',
                  boxShadow: filmstripIndex === idx ? '0 0 4px #c8927a' : 'none',
                }} />
              ))}
            </div>
          )}
        </div>

        {/* Caption below image */}
        <div style={{
          position: 'absolute',
          bottom: -26,
          left: 0,
          right: 0,
          textAlign: 'center',
          fontFamily: '"EB Garamond", Georgia, serif',
          fontStyle: 'italic',
          fontSize: 12,
          color: 'rgba(240,237,232,0.45)',
          pointerEvents: 'none',
          opacity: isHovered ? 1 : 0,
          transition: 'opacity 0.3s ease',
          whiteSpace: 'nowrap',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          padding: '0 8px',
        }}>
          {object.caption}
        </div>
      </div>
    );
  }

  // ═══ TEXT ═══
  if (object.type === 'text') {
    return (
      <div
        style={{
          ...baseStyle,
          height: 'auto',
          fontFamily: '"EB Garamond", Georgia, serif',
          fontStyle: 'italic',
          fontSize: object.fontSize ?? 16,
          color: object.color ?? '#f0ede8',
          lineHeight: 1.65,
          whiteSpace: 'pre-line',
          userSelect: 'none',
          pointerEvents: 'none',
          maxWidth: object.width,
          textShadow: '0 2px 20px rgba(0,0,0,0.9)',
          letterSpacing: '0.02em',
        }}
      >
        {object.text}
      </div>
    );
  }

  return null;
}
