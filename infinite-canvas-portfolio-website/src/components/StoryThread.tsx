import { useState, useEffect } from 'react';
import { useCanvasStore } from '../store/canvasStore';
import { chapters } from '../data/canvasData';

export default function StoryThread() {
  const { currentChapter, setChapter, tweenTo, zoom } = useCanvasStore();
  const [showTitle, setShowTitle] = useState(false);
  const [titleData, setTitleData] = useState({ title: '', subtitle: '' });
  const [hasShownInitial, setHasShownInitial] = useState(false);

  // Show chapter title on first load or chapter change
  useEffect(() => {
    if (!hasShownInitial) {
      setHasShownInitial(true);
    }
    const chapter = chapters.find((c) => c.id === currentChapter);
    if (!chapter) return;
    setTitleData({ title: chapter.title, subtitle: chapter.subtitle });
    setShowTitle(true);
    const timer = setTimeout(() => setShowTitle(false), 3800);
    return () => clearTimeout(timer);
  }, [currentChapter, hasShownInitial]);

  const goToChapter = (chapterId: number) => {
    const chapter = chapters.find((c) => c.id === chapterId);
    if (!chapter) return;
    setChapter(chapterId);
    tweenTo(chapter.worldX, chapter.worldY, chapter.zoom);
  };

  const nextChapter = () => {
    const next = currentChapter < chapters.length ? currentChapter + 1 : 1;
    goToChapter(next);
  };

  // Build SVG silk thread path through chapter nodes
  const pts = chapters.map((c) => ({ x: c.worldX, y: c.worldY }));

  // Create catmull-rom style bezier
  const buildPath = () => {
    if (pts.length < 2) return '';
    let d = `M ${pts[0].x} ${pts[0].y}`;
    for (let i = 1; i < pts.length; i++) {
      const prev = pts[i - 1];
      const curr = pts[i];
      const next = i < pts.length - 1 ? pts[i + 1] : curr;
      const prev2 = i > 1 ? pts[i - 2] : prev;

      const cp1x = prev.x + (curr.x - prev2.x) * 0.25;
      const cp1y = prev.y + (curr.y - prev2.y) * 0.25;
      const cp2x = curr.x - (next.x - prev.x) * 0.25;
      const cp2y = curr.y - (next.y - prev.y) * 0.25;

      d += ` C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${curr.x} ${curr.y}`;
    }
    return d;
  };

  const threadPath = buildPath();
  const dotRadius = Math.max(4, 8 / zoom);
  const pulseRadius = Math.max(8, 18 / zoom);
  const strokeW = Math.max(0.5, 1.2 / zoom);
  const labelSize = Math.max(8, 11 / zoom);

  return (
    <>
      {/* SVG thread in world space */}
      <svg
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: 10000,
          height: 10000,
          pointerEvents: 'none',
          overflow: 'visible',
          zIndex: 20,
        }}
      >
        <defs>
          <filter id="thread-glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation={3 / zoom} result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id="node-glow" x="-100%" y="-100%" width="300%" height="300%">
            <feGaussianBlur stdDeviation={5 / zoom} result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <linearGradient id="threadGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#c8927a" stopOpacity="0.5" />
            <stop offset="50%" stopColor="#f0ede8" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#c8927a" stopOpacity="0.5" />
          </linearGradient>
        </defs>

        {/* Main silk thread */}
        <path
          d={threadPath}
          stroke="url(#threadGrad)"
          strokeWidth={strokeW}
          fill="none"
          filter="url(#thread-glow)"
          strokeDasharray={`${12 / zoom} ${8 / zoom}`}
          strokeLinecap="round"
        />

        {/* Chapter nodes */}
        {chapters.map((chapter) => {
          const isActive = chapter.id === currentChapter;
          return (
            <g
              key={chapter.id}
              transform={`translate(${chapter.worldX}, ${chapter.worldY})`}
              style={{ cursor: 'pointer', pointerEvents: 'all' }}
              onClick={() => goToChapter(chapter.id)}
            >
              {/* Pulse ring for active */}
              {isActive && (
                <circle
                  r={pulseRadius}
                  fill="none"
                  stroke="#c8927a"
                  strokeWidth={strokeW * 0.8}
                  opacity={0.3}
                />
              )}
              {/* Node ring */}
              <circle
                r={dotRadius * 1.8}
                fill="rgba(14,14,14,0.6)"
                stroke={isActive ? '#c8927a' : 'rgba(240,237,232,0.2)'}
                strokeWidth={strokeW}
                filter="url(#node-glow)"
              />
              {/* Node dot */}
              <circle
                r={dotRadius * 0.6}
                fill={isActive ? '#c8927a' : 'rgba(240,237,232,0.5)'}
                filter="url(#node-glow)"
              />
              {/* Chapter number */}
              <text
                x={0}
                y={-dotRadius * 2.5}
                textAnchor="middle"
                fill={isActive ? 'rgba(200,146,122,0.8)' : 'rgba(240,237,232,0.3)'}
                fontSize={labelSize}
                fontFamily='"Playfair Display", Georgia, serif'
                style={{ userSelect: 'none' }}
              >
                {chapter.title}
              </text>
            </g>
          );
        })}
      </svg>

      {/* Chapter title (fixed/screen-space) */}
      {showTitle && (
        <div
          style={{
            position: 'fixed',
            bottom: 100,
            left: '50%',
            transform: 'translateX(-50%)',
            textAlign: 'center',
            zIndex: 300,
            pointerEvents: 'none',
            animation: 'chapterFade 3.8s cubic-bezier(0.25,0.46,0.45,0.94) forwards',
          }}
        >
          <div style={{
            fontFamily: '"Playfair Display", Georgia, serif',
            fontSize: 10,
            letterSpacing: '0.35em',
            textTransform: 'uppercase',
            color: '#c8927a',
            marginBottom: 8,
          }}>
            {titleData.title}
          </div>
          <div style={{
            fontFamily: '"EB Garamond", Georgia, serif',
            fontStyle: 'italic',
            fontSize: 'clamp(18px, 3vw, 26px)',
            color: '#f0ede8',
            textShadow: '0 0 40px rgba(0,0,0,1), 0 0 80px rgba(0,0,0,0.8)',
            letterSpacing: '0.03em',
          }}>
            {titleData.subtitle}
          </div>
          {/* Decorative line */}
          <div style={{
            width: 40,
            height: 1,
            background: 'rgba(200,146,122,0.4)',
            margin: '10px auto 0',
          }} />
        </div>
      )}

      {/* Next chapter button (fixed) */}
      <div
        className="interactive"
        style={{
          position: 'fixed',
          bottom: 50,
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 300,
          animation: 'fadeIn 0.8s ease 0.3s both',
        }}
      >
        <button
          onClick={nextChapter}
          style={{
            background: 'none',
            border: '1px solid rgba(200,146,122,0.3)',
            color: 'rgba(200,146,122,0.7)',
            fontFamily: '"EB Garamond", Georgia, serif',
            fontStyle: 'italic',
            fontSize: 13,
            padding: '9px 28px',
            cursor: 'pointer',
            letterSpacing: '0.12em',
            transition: 'all 0.3s ease',
            display: 'flex',
            alignItems: 'center',
            gap: 10,
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = 'rgba(200,146,122,0.08)';
            e.currentTarget.style.borderColor = 'rgba(200,146,122,0.6)';
            e.currentTarget.style.color = '#c8927a';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'none';
            e.currentTarget.style.borderColor = 'rgba(200,146,122,0.3)';
            e.currentTarget.style.color = 'rgba(200,146,122,0.7)';
          }}
        >
          <span>continue</span>
          <span style={{ fontSize: 16 }}>→</span>
        </button>
      </div>
    </>
  );
}
