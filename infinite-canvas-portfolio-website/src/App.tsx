import { useState, useEffect } from 'react';
import GenerativeBackground from './components/GenerativeBackground';
import InfiniteCanvas from './components/InfiniteCanvas';
import Lightbox from './components/Lightbox';
import Minimap from './components/Minimap';
import HUD from './components/HUD';
import EntrySequence from './components/EntrySequence';
import CustomCursor from './components/CustomCursor';
import { useCanvasStore } from './store/canvasStore';
import { useAudioZones } from './hooks/useAudioZones';
import { chapters } from './data/canvasData';

function AudioController() {
  useAudioZones();
  return null;
}

function isMobile() {
  return /Android|iPhone|iPad|iPod|webOS|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)
    || window.innerWidth < 768;
}

export default function App() {
  const [ready, setReady] = useState(false);
  const { storyMode, tweenTo, setChapter, toggleStoryMode } = useCanvasStore();

  // On mount: detect mobile and enable story mode
  useEffect(() => {
    if (isMobile()) {
      // Default to story mode on mobile
      if (!useCanvasStore.getState().storyMode) {
        toggleStoryMode();
      }
    }
  }, [toggleStoryMode]);

  // On story mode activation, navigate to chapter 1
  useEffect(() => {
    if (storyMode) {
      const ch = chapters[0];
      setChapter(ch.id);
      setTimeout(() => tweenTo(ch.worldX, ch.worldY, ch.zoom), 300);
    }
  }, [storyMode, tweenTo, setChapter]);

  // Gyroscope parallax for mobile
  useEffect(() => {
    if (!isMobile()) return;

    let lastBeta = 45;
    let lastGamma = 0;

    const handleOrientation = (e: DeviceOrientationEvent) => {
      const beta = e.beta ?? 45;
      const gamma = e.gamma ?? 0;

      const dx = (gamma - lastGamma) * 0.8;
      const dy = (beta - lastBeta) * 0.8;

      lastBeta = beta;
      lastGamma = gamma;

      const store = useCanvasStore.getState();
      if (!store.isDragging) {
        useCanvasStore.setState({
          viewX: store.viewX + dx,
          viewY: store.viewY + dy,
        });
      }
    };

    window.addEventListener('deviceorientation', handleOrientation);
    return () => window.removeEventListener('deviceorientation', handleOrientation);
  }, []);

  const handleReady = () => {
    setReady(true);
    // Subtle entrance: nudge the canvas slightly
    const store = useCanvasStore.getState();
    setTimeout(() => {
      useCanvasStore.setState({
        viewX: store.viewX + 5,
        viewY: store.viewY + 3,
      });
    }, 100);
  };

  return (
    <div
      style={{
        width: '100vw',
        height: '100vh',
        overflow: 'hidden',
        background: '#0e0e0e',
        position: 'relative',
        userSelect: 'none',
        WebkitUserSelect: 'none',
      }}
    >
      {/* Layer 0: Generative particle background */}
      <GenerativeBackground />

      {/* Layer 1: Film grain overlay */}
      <div id="grain-overlay" />

      {/* Layer 2: Infinite canvas world */}
      <InfiniteCanvas />

      {/* Layer 3: HUD / Controls */}
      <HUD />

      {/* Layer 4: Minimap */}
      <Minimap />

      {/* Layer 5: Lightbox */}
      <Lightbox />

      {/* Audio zones (logical, no visual) */}
      <AudioController />

      {/* Custom cursor (above everything except entry) */}
      <CustomCursor />

      {/* Entry sequence (topmost until dismissed) */}
      {!ready && <EntrySequence onComplete={handleReady} />}
    </div>
  );
}
