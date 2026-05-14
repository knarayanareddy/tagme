import { useState, useEffect } from 'react';

interface Props {
  onComplete: () => void;
}

export default function EntrySequence({ onComplete }: Props) {
  const [phase, setPhase] = useState<'black' | 'title' | 'sub' | 'dissolve' | 'done'>('black');

  useEffect(() => {
    const t0 = setTimeout(() => setPhase('title'), 200);
    const t1 = setTimeout(() => setPhase('sub'), 900);
    const t2 = setTimeout(() => setPhase('dissolve'), 2000);
    const t3 = setTimeout(() => {
      setPhase('done');
      onComplete();
    }, 3100);

    return () => { clearTimeout(t0); clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, [onComplete]);

  if (phase === 'done') return null;

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        background: '#0e0e0e',
        zIndex: 3000,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        opacity: phase === 'dissolve' ? 0 : 1,
        transition: phase === 'dissolve' ? 'opacity 1.1s cubic-bezier(0.25, 0.46, 0.45, 0.94)' : 'none',
        pointerEvents: phase === 'dissolve' ? 'none' : 'all',
      }}
    >
      {/* Film grain */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.055'/%3E%3C/svg%3E")`,
          pointerEvents: 'none',
          mixBlendMode: 'overlay',
        }}
      />

      {/* Faint horizontal line */}
      <div style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: phase === 'black' ? 0 : 280,
        height: 0.5,
        background: 'rgba(200,146,122,0.2)',
        transition: 'width 0.8s ease',
        marginTop: -48,
      }} />

      {/* Title */}
      <div
        style={{
          textAlign: 'center',
          opacity: phase === 'black' ? 0 : 1,
          transition: 'opacity 0.8s ease',
        }}
      >
        <div
          style={{
            fontFamily: '"Playfair Display", Georgia, serif',
            fontWeight: 400,
            fontSize: 'clamp(28px, 5.5vw, 58px)',
            letterSpacing: phase === 'title' || phase === 'black' ? '0.12em' : '0.35em',
            textTransform: 'uppercase',
            color: '#f0ede8',
            transition: 'letter-spacing 1.2s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
          }}
        >
          Archive
        </div>

        {/* Subtitle */}
        <div
          style={{
            fontFamily: '"EB Garamond", Georgia, serif',
            fontStyle: 'italic',
            fontSize: 'clamp(13px, 1.8vw, 17px)',
            color: 'rgba(240,237,232,0.38)',
            letterSpacing: '0.22em',
            marginTop: 16,
            opacity: phase === 'sub' || phase === 'dissolve' ? 1 : 0,
            transform: phase === 'sub' || phase === 'dissolve' ? 'none' : 'translateY(6px)',
            transition: 'opacity 0.8s ease, transform 0.8s ease',
          }}
        >
          an infinite canvas portfolio
        </div>
      </div>

      {/* Bottom line */}
      <div style={{
        position: 'absolute',
        bottom: 48,
        fontFamily: '"EB Garamond", Georgia, serif',
        fontStyle: 'italic',
        fontSize: 11,
        color: 'rgba(240,237,232,0.18)',
        letterSpacing: '0.3em',
        opacity: phase === 'sub' || phase === 'dissolve' ? 1 : 0,
        transition: 'opacity 1s ease 0.3s',
        userSelect: 'none',
      }}>
        wandering begins
      </div>

      {/* Corner markers */}
      {['top-left', 'top-right', 'bottom-left', 'bottom-right'].map((corner) => (
        <div
          key={corner}
          style={{
            position: 'absolute',
            ...(corner.includes('top') ? { top: 24 } : { bottom: 24 }),
            ...(corner.includes('left') ? { left: 24 } : { right: 24 }),
            width: 20,
            height: 20,
            borderTop: corner.includes('top') ? '1px solid rgba(200,146,122,0.2)' : 'none',
            borderBottom: corner.includes('bottom') ? '1px solid rgba(200,146,122,0.2)' : 'none',
            borderLeft: corner.includes('left') ? '1px solid rgba(200,146,122,0.2)' : 'none',
            borderRight: corner.includes('right') ? '1px solid rgba(200,146,122,0.2)' : 'none',
            opacity: phase === 'black' ? 0 : 1,
            transition: 'opacity 0.6s ease 0.2s',
          }}
        />
      ))}
    </div>
  );
}
