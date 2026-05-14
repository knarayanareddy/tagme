import { create } from 'zustand';
import { ORIGIN_X, ORIGIN_Y } from '../data/canvasData';

export type TimeOfDay = 'dawn' | 'day' | 'dusk' | 'night';

export interface MemoryPin {
  id: string;
  worldX: number;
  worldY: number;
  note: string;
  createdAt: number;
  color: string;
}

export interface GhostCursor {
  id: string;
  worldX: number;
  worldY: number;
  color: string;
}

function detectTimeOfDay(): TimeOfDay {
  const hour = new Date().getHours();
  if (hour >= 5 && hour < 9) return 'dawn';
  if (hour >= 9 && hour < 18) return 'day';
  if (hour >= 18 && hour < 21) return 'dusk';
  return 'night';
}

let tweenFrame: number | null = null;

interface CanvasState {
  viewX: number;
  viewY: number;
  zoom: number;
  viewportWidth: number;
  viewportHeight: number;
  isDragging: boolean;
  storyMode: boolean;
  currentChapter: number;
  audioEnabled: boolean;
  temporalDrift: boolean;
  minimapVisible: boolean;
  timeOfDay: TimeOfDay;
  lightboxImage: string | null;
  lightboxCaption: string | null;
  lightboxProject: string | null;
  lightboxYear: number | null;
  contextRibbon: { project: string; year: number; caption: string } | null;
  memoryPins: MemoryPin[];
  ghostCursors: GhostCursor[];
  mouseWorldX: number;
  mouseWorldY: number;

  setView: (x: number, y: number, zoom: number) => void;
  setViewport: (w: number, h: number) => void;
  setDragging: (d: boolean) => void;
  tweenTo: (worldX: number, worldY: number, targetZoom: number) => void;
  toggleStoryMode: () => void;
  setChapter: (id: number) => void;
  toggleAudio: () => void;
  toggleTemporalDrift: () => void;
  toggleMinimap: () => void;
  setTimeOfDay: (tod: TimeOfDay) => void;
  openLightbox: (src: string, caption: string | null, project: string | null, year: number | null) => void;
  closeLightbox: () => void;
  showContextRibbon: (data: { project: string; year: number; caption: string } | null) => void;
  addMemoryPin: (pin: MemoryPin) => void;
  removePin: (id: string) => void;
  setGhostCursors: (cursors: GhostCursor[]) => void;
  setMouseWorldPos: (x: number, y: number) => void;
}

export const useCanvasStore = create<CanvasState>((set, get) => ({
  viewX: -ORIGIN_X * 0.85 + window.innerWidth / 2,
  viewY: -ORIGIN_Y * 0.85 + window.innerHeight / 2,
  zoom: 0.85,
  viewportWidth: window.innerWidth,
  viewportHeight: window.innerHeight,
  isDragging: false,
  storyMode: false,
  currentChapter: 1,
  audioEnabled: false,
  temporalDrift: false,
  minimapVisible: true,
  timeOfDay: detectTimeOfDay(),
  lightboxImage: null,
  lightboxCaption: null,
  lightboxProject: null,
  lightboxYear: null,
  contextRibbon: null,
  memoryPins: [],
  ghostCursors: [],
  mouseWorldX: ORIGIN_X,
  mouseWorldY: ORIGIN_Y,

  setView: (x, y, zoom) => set({ viewX: x, viewY: y, zoom }),
  setViewport: (w, h) => set({ viewportWidth: w, viewportHeight: h }),
  setDragging: (d) => set({ isDragging: d }),

  tweenTo: (worldX, worldY, targetZoom) => {
    if (tweenFrame !== null) cancelAnimationFrame(tweenFrame);

    const state = get();
    const startX = state.viewX;
    const startY = state.viewY;
    const startZoom = state.zoom;

    const clampedZoom = Math.max(0.25, Math.min(3, targetZoom));
    const endX = state.viewportWidth / 2 - worldX * clampedZoom;
    const endY = state.viewportHeight / 2 - worldY * clampedZoom;

    const DURATION = 1200; // ms
    const startTime = performance.now();

    function easeInOutCubic(t: number): number {
      return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    }

    function step(now: number) {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / DURATION);
      const eased = easeInOutCubic(t);

      set({
        viewX: startX + (endX - startX) * eased,
        viewY: startY + (endY - startY) * eased,
        zoom: startZoom + (clampedZoom - startZoom) * eased,
      });

      if (t < 1) {
        tweenFrame = requestAnimationFrame(step);
      }
    }

    tweenFrame = requestAnimationFrame(step);
  },

  toggleStoryMode: () => set((s) => ({ storyMode: !s.storyMode })),
  setChapter: (id) => set({ currentChapter: id }),
  toggleAudio: () => set((s) => ({ audioEnabled: !s.audioEnabled })),
  toggleTemporalDrift: () => set((s) => ({ temporalDrift: !s.temporalDrift })),
  toggleMinimap: () => set((s) => ({ minimapVisible: !s.minimapVisible })),
  setTimeOfDay: (tod) => set({ timeOfDay: tod }),

  openLightbox: (src, caption, project, year) =>
    set({ lightboxImage: src, lightboxCaption: caption, lightboxProject: project, lightboxYear: year }),
  closeLightbox: () =>
    set({ lightboxImage: null, lightboxCaption: null, lightboxProject: null, lightboxYear: null }),

  showContextRibbon: (data) => set({ contextRibbon: data }),

  addMemoryPin: (pin) => set((s) => ({ memoryPins: [...s.memoryPins, pin] })),
  removePin: (id) => set((s) => ({ memoryPins: s.memoryPins.filter((p) => p.id !== id) })),

  setGhostCursors: (cursors) => set({ ghostCursors: cursors }),
  setMouseWorldPos: (x, y) => set({ mouseWorldX: x, mouseWorldY: y }),
}));
