import { useEffect, useState } from 'react';
import { useCanvasStore } from '../store/canvasStore';
import { chapters } from '../data/canvasData';

export default function HUD() {
  const {
    storyMode, currentChapter, audioEnabled, temporalDrift, minimapVisible, timeOfDay, zoom,
    toggleStoryMode, toggleAudio, toggleTemporalDrift, toggleMinimap, setTimeOfDay,
    contextRibbon, tweenTo, setChapter,
  } = useCanvasStore();

  const [showHints, setShowHints] = useState(true);
  const [showShortcuts, setShowShortcuts] = useState(false);

  // Auto-hide hints after 6s
  useEffect(() => {
    const t = setTimeout(() => setShowHints(false), 7000);
    return () => clearTimeout(t);
  }, []);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      switch (e.key.toLowerCase()) {
        case 't': toggleTemporalDrift(); break;
        case 'g': toggleStoryMode(); break;
        case 'm': toggleMinimap(); break;
        case 'a': toggleAudio(); break;
        case '?': setShowShortcuts((v) => !v); break;
        case 'escape': setShowShortcuts(false); break;
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [toggleStoryMode, toggleAudio, toggleTemporalDrift, toggleMinimap]);

  // Auto-detect time of day
  useEffect(() => {
    const update = () => {
      const h = new Date().getHours();
      if (h >= 5 && h < 9) setTimeOfDay('dawn');
      else if (h >= 9 && h < 18) setTimeOfDay('day');
      else if (h >= 18 && h < 21) setTimeOfDay('dusk');
      else setTimeOfDay('night');
    };
    update();
    const interval = setInterval(update, 60000);
    return () => clearInterval(interval);
  }, [setTimeOfDay]);

  const goToChapter = (id: number) => {
    const chapter = chapters.find((c) => c.id === id);
    if (!chapter) return;
    setChapter(id);
    tweenTo(chapter.worldX, chapter.worldY, chapter.zoom);
  };

  const timeColors: Record<string, string> = {
    dawn: '#f5c5a0',
    day: '#c8c0b8',
    dusk: '#d4874a',
    night: '#7880c0',
  };

  const timeEmoji: Record<string, string> = {
    dawn: '🌅',
    day: '☀️',
    dusk: '🌇',
    night: '🌙',
  };

  return (
    <>
      {/* ── Top-left: Title & Controls ── */}
      <div
        style={{
          position: 'fixed',
          top: 24,
          left: 28,
          zIndex: 200,
        }}
      >
        <div
          className="interactive"
          style={{ marginBottom: 20, cursor: 'pointer' }}
          onClick={() => tweenTo(5000, 5000, 0.85)}
          title="Return to origin"
        >
          <div style={{
            fontFamily: '"Playfair Display", Georgia, serif',
            fontSize: 14,
            letterSpacing: '0.35em',
            textTransform: 'uppercase',
            color: 'rgba(240,237,232,0.7)',
            transition: 'color 0.3s ease',
          }}>
            Archive
          </div>
          <div style={{
            fontFamily: '"EB Garamond", Georgia, serif',
            fontStyle: 'italic',
            fontSize: 11,
            color: 'rgba(240,237,232,0.28)',
            marginTop: 1,
            letterSpacing: '0.12em',
          }}>
            infinite canvas
          </div>
        </div>

        {/* Control buttons */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <ControlButton
            label="Story Mode"
            shortcut="G"
            active={storyMode}
            onClick={toggleStoryMode}
            icon={
              <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor">
                <path d="M1 1h10v1H1V1zm0 3h8v1H1V4zm0 3h10v1H1V7zm0 3h6v1H1v-1z" />
              </svg>
            }
          />
          <ControlButton
            label="Time Drift"
            shortcut="T"
            active={temporalDrift}
            onClick={toggleTemporalDrift}
            icon={
              <span style={{ fontSize: 10 }}>{timeEmoji[timeOfDay] ?? '🕐'}</span>
            }
          />
          <ControlButton
            label={audioEnabled ? 'Audio: On' : 'Audio: Off'}
            shortcut="A"
            active={audioEnabled}
            onClick={toggleAudio}
            icon={
              <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor">
                {audioEnabled
                  ? <path d="M2 4v4h2l4 3V1L4 4H2zm7.5-1.5a5 5 0 0 1 0 7" stroke="currentColor" strokeWidth="1" fill="none" />
                  : <path d="M2 4v4h2l4 3V1L4 4H2z" />}
              </svg>
            }
          />
          <ControlButton
            label="Minimap"
            shortcut="M"
            active={minimapVisible}
            onClick={toggleMinimap}
            icon={
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1">
                <rect x="1" y="1" width="10" height="10" rx="1" />
                <rect x="3" y="3" width="3" height="3" />
              </svg>
            }
          />
        </div>
      </div>

      {/* ── Temporal drift indicator ── */}
      {temporalDrift && (
        <div style={{
          position: 'fixed',
          top: 24,
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 200,
          fontFamily: '"EB Garamond", Georgia, serif',
          fontStyle: 'italic',
          fontSize: 11,
          color: timeColors[timeOfDay],
          letterSpacing: '0.2em',
          opacity: 0.6,
          transition: 'color 3s ease',
          pointerEvents: 'none',
          textTransform: 'lowercase',
        }}>
          {timeEmoji[timeOfDay]} {timeOfDay}
        </div>
      )}

      {/* ── Story mode chapter nav (left sidebar) ── */}
      {storyMode && (
        <div
          className="interactive"
          style={{
            position: 'fixed',
            top: '50%',
            left: 24,
            transform: 'translateY(-50%)',
            zIndex: 200,
            display: 'flex',
            flexDirection: 'column',
            gap: 16,
            animation: 'fadeIn 0.5s ease',
            marginTop: 80,
          }}
        >
          {chapters.map((chapter) => (
            <button
              key={chapter.id}
              onClick={() => goToChapter(chapter.id)}
              style={{
                background: 'none',
                border: 'none',
                padding: '0',
                cursor: 'pointer',
                textAlign: 'left',
                display: 'flex',
                alignItems: 'center',
                gap: 10,
              }}
            >
              <div style={{
                width: currentChapter === chapter.id ? 20 : 6,
                height: 1,
                background: currentChapter === chapter.id ? '#c8927a' : 'rgba(240,237,232,0.2)',
                transition: 'all 0.4s cubic-bezier(0.25,0.46,0.45,0.94)',
                flexShrink: 0,
              }} />
              <div style={{
                fontFamily: '"EB Garamond", Georgia, serif',
                fontStyle: 'italic',
                fontSize: 11,
                color: currentChapter === chapter.id
                  ? 'rgba(200,146,122,0.9)'
                  : 'rgba(240,237,232,0.25)',
                transition: 'color 0.4s ease, opacity 0.4s ease',
                whiteSpace: 'nowrap',
                letterSpacing: '0.05em',
              }}>
                {chapter.subtitle}
              </div>
            </button>
          ))}
        </div>
      )}

      {/* ── Context ribbon ── */}
      {contextRibbon && (
        <div
          style={{
            position: 'fixed',
            bottom: 0,
            left: 0,
            right: 0,
            padding: '18px 32px',
            zIndex: 200,
            display: 'flex',
            alignItems: 'center',
            gap: 18,
            animation: 'ribbonSlide 0.5s cubic-bezier(0.25,0.46,0.45,0.94) both',
            pointerEvents: 'none',
            background: 'linear-gradient(transparent, rgba(14,14,14,0.75))',
          }}
        >
          <div style={{
            fontFamily: '"Playfair Display", Georgia, serif',
            fontSize: 10,
            letterSpacing: '0.25em',
            textTransform: 'uppercase',
            color: '#c8927a',
          }}>
            {contextRibbon.project}
          </div>
          <div style={{ width: 1, height: 10, background: 'rgba(240,237,232,0.15)' }} />
          <div style={{
            fontFamily: '"EB Garamond", Georgia, serif',
            fontStyle: 'italic',
            fontSize: 13,
            color: 'rgba(240,237,232,0.4)',
          }}>
            {contextRibbon.year}
          </div>
          <div style={{ width: 1, height: 10, background: 'rgba(240,237,232,0.15)' }} />
          <div style={{
            fontFamily: '"EB Garamond", Georgia, serif',
            fontStyle: 'italic',
            fontSize: 13,
            color: 'rgba(240,237,232,0.35)',
            flex: 1,
          }}>
            {contextRibbon.caption}
          </div>
        </div>
      )}

      {/* ── Zoom indicator (bottom-left) ── */}
      <div style={{
        position: 'fixed',
        bottom: 24,
        left: 28,
        zIndex: 200,
        fontFamily: '"EB Garamond", Georgia, serif',
        fontSize: 10,
        color: 'rgba(240,237,232,0.18)',
        letterSpacing: '0.12em',
        userSelect: 'none',
        pointerEvents: 'none',
      }}>
        {Math.round(zoom * 100)}%
      </div>

      {/* ── Bottom hint ── */}
      <div style={{
        position: 'fixed',
        bottom: 24,
        left: '50%',
        transform: 'translateX(-50%)',
        zIndex: 200,
        fontFamily: '"EB Garamond", Georgia, serif',
        fontStyle: 'italic',
        fontSize: 11,
        color: 'rgba(240,237,232,0.15)',
        letterSpacing: '0.15em',
        userSelect: 'none',
        pointerEvents: 'none',
        whiteSpace: 'nowrap',
        opacity: showHints ? 1 : 0,
        transition: 'opacity 1.5s ease',
      }}>
        drag to explore · scroll to zoom · double-click to leave a memory
      </div>

      {/* ── Shortcuts panel ── */}
      {showShortcuts && (
        <div
          className="interactive"
          style={{
            position: 'fixed',
            top: '50%',
            right: 24,
            transform: 'translateY(-50%)',
            zIndex: 500,
            background: 'rgba(14,14,14,0.92)',
            border: '1px solid rgba(240,237,232,0.08)',
            padding: '20px 24px',
            animation: 'fadeIn 0.3s ease',
            backdropFilter: 'blur(8px)',
            minWidth: 200,
          }}
        >
          <div style={{
            fontFamily: '"Playfair Display", Georgia, serif',
            fontSize: 10,
            letterSpacing: '0.25em',
            textTransform: 'uppercase',
            color: 'rgba(200,146,122,0.7)',
            marginBottom: 12,
          }}>Shortcuts</div>
          {[
            ['G', 'Story Mode'],
            ['T', 'Time of Day'],
            ['A', 'Audio'],
            ['M', 'Minimap'],
            ['?', 'This panel'],
            ['ESC', 'Close / Exit'],
          ].map(([key, label]) => (
            <div key={key} style={{ display: 'flex', justifyContent: 'space-between', gap: 24, marginBottom: 8 }}>
              <span style={{
                fontFamily: 'monospace',
                fontSize: 11,
                color: '#c8927a',
                background: 'rgba(200,146,122,0.1)',
                padding: '1px 6px',
              }}>{key}</span>
              <span style={{
                fontFamily: '"EB Garamond", Georgia, serif',
                fontStyle: 'italic',
                fontSize: 12,
                color: 'rgba(240,237,232,0.5)',
              }}>{label}</span>
            </div>
          ))}
          <div
            onClick={() => setShowShortcuts(false)}
            style={{
              marginTop: 16,
              fontFamily: '"EB Garamond", Georgia, serif',
              fontStyle: 'italic',
              fontSize: 10,
              color: 'rgba(240,237,232,0.2)',
              cursor: 'pointer',
              textAlign: 'center',
            }}
          >
            press ? or esc to close
          </div>
        </div>
      )}

      {/* ── ? hint ── */}
      <div
        className="interactive"
        onClick={() => setShowShortcuts((v) => !v)}
        style={{
          position: 'fixed',
          bottom: 24,
          right: showShortcuts ? 234 : 24,
          zIndex: 201,
          fontFamily: '"EB Garamond", Georgia, serif',
          fontSize: 12,
          color: 'rgba(240,237,232,0.2)',
          cursor: 'pointer',
          transition: 'right 0.3s ease, color 0.2s ease',
        }}
        onMouseEnter={(e) => ((e.target as HTMLElement).style.color = 'rgba(200,146,122,0.6)')}
        onMouseLeave={(e) => ((e.target as HTMLElement).style.color = 'rgba(240,237,232,0.2)')}
      >
        ?
      </div>
    </>
  );
}

interface ControlButtonProps {
  label: string;
  shortcut: string;
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
}

function ControlButton({ label, shortcut, active, onClick, icon }: ControlButtonProps) {
  return (
    <button
      className="interactive"
      onClick={onClick}
      title={`${label} [${shortcut}]`}
      style={{
        background: 'none',
        border: '1px solid',
        borderColor: active ? 'rgba(200,146,122,0.4)' : 'rgba(240,237,232,0.08)',
        borderRadius: 2,
        padding: '5px 10px',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        gap: 7,
        transition: 'all 0.25s ease',
        color: active ? '#c8927a' : 'rgba(240,237,232,0.3)',
        width: 130,
      }}
      onMouseEnter={(e) => {
        const el = e.currentTarget;
        el.style.borderColor = 'rgba(200,146,122,0.4)';
        el.style.color = '#c8927a';
        el.style.background = 'rgba(200,146,122,0.04)';
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget;
        el.style.borderColor = active ? 'rgba(200,146,122,0.4)' : 'rgba(240,237,232,0.08)';
        el.style.color = active ? '#c8927a' : 'rgba(240,237,232,0.3)';
        el.style.background = 'none';
      }}
    >
      <span style={{ display: 'flex', alignItems: 'center', flexShrink: 0 }}>{icon}</span>
      <span style={{
        fontFamily: '"EB Garamond", Georgia, serif',
        fontSize: 11,
        letterSpacing: '0.08em',
        flex: 1,
        textAlign: 'left',
      }}>
        {label}
      </span>
      <span style={{
        fontFamily: 'monospace',
        fontSize: 9,
        color: 'rgba(240,237,232,0.2)',
        letterSpacing: 0,
      }}>
        {shortcut}
      </span>
    </button>
  );
}
