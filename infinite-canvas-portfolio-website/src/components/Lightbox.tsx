import { useEffect, useRef, useState } from 'react';
import { useCanvasStore } from '../store/canvasStore';

export default function Lightbox() {
  const { lightboxImage, lightboxCaption, lightboxProject, lightboxYear, closeLightbox } = useCanvasStore();
  const [closing, setClosing] = useState(false);
  const closeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (lightboxImage) setClosing(false);
  }, [lightboxImage]);

  const handleClose = () => {
    setClosing(true);
    closeTimeoutRef.current = setTimeout(() => {
      closeLightbox();
      setClosing(false);
    }, 500);
  };

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && lightboxImage) handleClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      window.removeEventListener('keydown', handleKey);
      if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
    };
  }, [lightboxImage]);

  if (!lightboxImage) return null;

  return (
    <div
      className="interactive"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 1000,
        background: closing ? 'rgba(10,10,10,0)' : 'rgba(10,10,10,0.96)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        animation: closing ? 'none' : 'fadeIn 0.45s ease',
        cursor: 'pointer',
        transition: 'background 0.5s ease',
      }}
      onClick={handleClose}
    >
      {/* Full-page grain */}
      <div style={{
        position: 'absolute',
        inset: 0,
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E")`,
        pointerEvents: 'none',
        mixBlendMode: 'overlay',
      }} />

      {/* Image wrapper */}
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          position: 'relative',
          maxWidth: 'min(82vw, 1000px)',
          maxHeight: '82vh',
          overflow: 'hidden',
          boxShadow: '0 48px 120px rgba(0,0,0,0.85)',
          cursor: 'default',
          animation: closing
            ? 'lightboxClose 0.5s cubic-bezier(0.25,0.46,0.45,0.94) forwards'
            : 'lightboxOpen 0.5s cubic-bezier(0.25,0.46,0.45,0.94) both',
        }}
      >
        <img
          src={lightboxImage}
          alt={lightboxCaption ?? ''}
          style={{
            maxWidth: 'min(82vw, 1000px)',
            maxHeight: '82vh',
            objectFit: 'contain',
            display: 'block',
            animation: 'kenBurns 10s ease-in-out forwards',
          }}
        />

        {/* Caption overlay */}
        {(lightboxProject || lightboxCaption) && (
          <div style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            padding: '48px 28px 22px',
            background: 'linear-gradient(transparent, rgba(8,8,8,0.92))',
            animation: 'fadeInUp 0.7s ease 0.4s both',
          }}>
            {lightboxProject && (
              <div style={{
                fontFamily: '"Playfair Display", Georgia, serif',
                fontSize: 10,
                letterSpacing: '0.28em',
                textTransform: 'uppercase',
                color: '#c8927a',
                marginBottom: 6,
              }}>
                {lightboxProject}
                {lightboxYear && (
                  <span style={{ color: 'rgba(200,146,122,0.5)', marginLeft: 12 }}>
                    — {lightboxYear}
                  </span>
                )}
              </div>
            )}
            {lightboxCaption && (
              <div style={{
                fontFamily: '"EB Garamond", Georgia, serif',
                fontStyle: 'italic',
                fontSize: 15,
                color: 'rgba(240,237,232,0.75)',
                lineHeight: 1.55,
                maxWidth: 600,
              }}>
                {lightboxCaption}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Dismiss hint */}
      <div style={{
        position: 'absolute',
        top: 28,
        right: 36,
        fontFamily: '"EB Garamond", Georgia, serif',
        fontStyle: 'italic',
        fontSize: 12,
        color: 'rgba(240,237,232,0.3)',
        letterSpacing: '0.1em',
        animation: 'fadeIn 0.5s ease 0.6s both',
        pointerEvents: 'none',
      }}>
        click or esc to close
      </div>

      {/* Corner marks */}
      <div style={{
        position: 'absolute',
        top: 20, left: 20,
        width: 18, height: 18,
        borderTop: '1px solid rgba(200,146,122,0.2)',
        borderLeft: '1px solid rgba(200,146,122,0.2)',
        animation: 'fadeIn 0.5s ease 0.3s both',
        pointerEvents: 'none',
      }} />
      <div style={{
        position: 'absolute',
        top: 20, right: 70,
        width: 18, height: 18,
        borderTop: '1px solid rgba(200,146,122,0.2)',
        borderRight: '1px solid rgba(200,146,122,0.2)',
        animation: 'fadeIn 0.5s ease 0.3s both',
        pointerEvents: 'none',
      }} />
    </div>
  );
}
