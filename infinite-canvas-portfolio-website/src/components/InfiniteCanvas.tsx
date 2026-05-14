import { useEffect, useRef, useCallback } from 'react';
import { useCanvasStore } from '../store/canvasStore';
import { canvasObjects, CanvasObject } from '../data/canvasData';
import CanvasItem from './CanvasItem';
import StoryThread from './StoryThread';
import GhostCursors from './GhostCursors';
import MemoryPins from './MemoryPins';

const MIN_ZOOM = 0.25;
const MAX_ZOOM = 3;

function screenToWorld(sx: number, sy: number, viewX: number, viewY: number, zoom: number) {
  return { wx: (sx - viewX) / zoom, wy: (sy - viewY) / zoom };
}

export default function InfiniteCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const worldRef = useRef<HTMLDivElement>(null);

  const { viewX, viewY, zoom, isDragging, storyMode } = useCanvasStore();
  const { setView, setViewport, setDragging, addMemoryPin, setMouseWorldPos } = useCanvasStore();

  const dragStartRef = useRef({ x: 0, y: 0, viewX: 0, viewY: 0 });
  const lastMouseRef = useRef({ x: 0, y: 0, t: 0 });
  const velRef = useRef({ vx: 0, vy: 0 });
  const momentumRef = useRef<number>(0);
  const pinchRef = useRef({ active: false, dist: 0, midX: 0, midY: 0 });
  const isDraggingRef = useRef(false);
  const viewRef = useRef({ viewX, viewY, zoom });

  // Mouse velocity for drift effect
  const mouseVelRef = useRef({ vx: 0, vy: 0, x: 0, y: 0, t: 0 });

  useEffect(() => { viewRef.current = { viewX, viewY, zoom }; }, [viewX, viewY, zoom]);

  // Apply transform
  useEffect(() => {
    const world = worldRef.current;
    if (!world) return;
    world.style.transform = `translate(${viewX}px, ${viewY}px) scale(${zoom})`;
  }, [viewX, viewY, zoom]);

  useEffect(() => {
    const handleResize = () => setViewport(window.innerWidth, window.innerHeight);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [setViewport]);

  // Momentum
  const runMomentum = useCallback(() => {
    if (isDraggingRef.current) return;
    const { vx, vy } = velRef.current;
    if (Math.abs(vx) < 0.3 && Math.abs(vy) < 0.3) {
      velRef.current = { vx: 0, vy: 0 };
      return;
    }
    velRef.current = { vx: vx * 0.935, vy: vy * 0.935 };
    const { viewX, viewY, zoom } = viewRef.current;
    setView(viewX + velRef.current.vx, viewY + velRef.current.vy, zoom);
    momentumRef.current = requestAnimationFrame(runMomentum);
  }, [setView]);

  const onMouseDown = useCallback((e: React.MouseEvent) => {
    if ((e.target as HTMLElement).closest('.interactive')) return;
    cancelAnimationFrame(momentumRef.current);
    isDraggingRef.current = true;
    setDragging(true);
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      viewX: viewRef.current.viewX,
      viewY: viewRef.current.viewY,
    };
    lastMouseRef.current = { x: e.clientX, y: e.clientY, t: Date.now() };
    velRef.current = { vx: 0, vy: 0 };
  }, [setDragging]);

  const onMouseMove = useCallback((e: React.MouseEvent) => {
    const { wx, wy } = screenToWorld(
      e.clientX, e.clientY,
      viewRef.current.viewX, viewRef.current.viewY, viewRef.current.zoom
    );
    setMouseWorldPos(wx, wy);

    // Track mouse velocity for drift
    const now = Date.now();
    const dt = Math.max(1, now - mouseVelRef.current.t);
    mouseVelRef.current = {
      vx: (e.clientX - mouseVelRef.current.x) / dt,
      vy: (e.clientY - mouseVelRef.current.y) / dt,
      x: e.clientX,
      y: e.clientY,
      t: now,
    };

    if (!isDraggingRef.current) return;
    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;
    const velDt = Math.max(1, now - lastMouseRef.current.t);
    velRef.current = {
      vx: (e.clientX - lastMouseRef.current.x) / velDt * 16,
      vy: (e.clientY - lastMouseRef.current.y) / velDt * 16,
    };
    lastMouseRef.current = { x: e.clientX, y: e.clientY, t: now };
    setView(
      dragStartRef.current.viewX + dx,
      dragStartRef.current.viewY + dy,
      viewRef.current.zoom
    );
  }, [setView, setMouseWorldPos]);

  const onMouseUp = useCallback(() => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    setDragging(false);
    momentumRef.current = requestAnimationFrame(runMomentum);
  }, [setDragging, runMomentum]);

  // Wheel zoom
  const onWheel = useCallback((e: WheelEvent) => {
    e.preventDefault();
    const { viewX, viewY, zoom } = viewRef.current;
    const factor = e.deltaY < 0 ? 1.08 : 0.93;
    const newZoom = Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, zoom * factor));
    const px = e.clientX;
    const py = e.clientY;
    const newViewX = px - (px - viewX) * (newZoom / zoom);
    const newViewY = py - (py - viewY) * (newZoom / zoom);
    setView(newViewX, newViewY, newZoom);
  }, [setView]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    container.addEventListener('wheel', onWheel, { passive: false });
    return () => container.removeEventListener('wheel', onWheel);
  }, [onWheel]);

  // Touch
  const getTouchDist = (t1: React.Touch, t2: React.Touch) =>
    Math.hypot(t1.clientX - t2.clientX, t1.clientY - t2.clientY);

  const onTouchStart = useCallback((e: React.TouchEvent) => {
    if (e.touches.length === 1) {
      cancelAnimationFrame(momentumRef.current);
      isDraggingRef.current = true;
      setDragging(true);
      dragStartRef.current = {
        x: e.touches[0].clientX,
        y: e.touches[0].clientY,
        viewX: viewRef.current.viewX,
        viewY: viewRef.current.viewY,
      };
      lastMouseRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY, t: Date.now() };
      velRef.current = { vx: 0, vy: 0 };
    } else if (e.touches.length === 2) {
      isDraggingRef.current = false;
      setDragging(false);
      pinchRef.current = {
        active: true,
        dist: getTouchDist(e.touches[0], e.touches[1]),
        midX: (e.touches[0].clientX + e.touches[1].clientX) / 2,
        midY: (e.touches[0].clientY + e.touches[1].clientY) / 2,
      };
    }
  }, [setDragging]);

  const onTouchMove = useCallback((e: React.TouchEvent) => {
    e.preventDefault();
    if (e.touches.length === 1 && isDraggingRef.current) {
      const dx = e.touches[0].clientX - dragStartRef.current.x;
      const dy = e.touches[0].clientY - dragStartRef.current.y;
      const now = Date.now();
      const dt = Math.max(1, now - lastMouseRef.current.t);
      velRef.current = {
        vx: (e.touches[0].clientX - lastMouseRef.current.x) / dt * 16,
        vy: (e.touches[0].clientY - lastMouseRef.current.y) / dt * 16,
      };
      lastMouseRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY, t: now };
      setView(dragStartRef.current.viewX + dx, dragStartRef.current.viewY + dy, viewRef.current.zoom);
    } else if (e.touches.length === 2 && pinchRef.current.active) {
      const newDist = getTouchDist(e.touches[0], e.touches[1]);
      const factor = newDist / pinchRef.current.dist;
      const { zoom, viewX, viewY } = viewRef.current;
      const newZoom = Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, zoom * factor));
      const mx = pinchRef.current.midX;
      const my = pinchRef.current.midY;
      setView(
        mx - (mx - viewX) * (newZoom / zoom),
        my - (my - viewY) * (newZoom / zoom),
        newZoom
      );
      pinchRef.current.dist = newDist;
    }
  }, [setView]);

  const onTouchEnd = useCallback((e: React.TouchEvent) => {
    if (e.touches.length === 0) {
      if (isDraggingRef.current) {
        isDraggingRef.current = false;
        setDragging(false);
        momentumRef.current = requestAnimationFrame(runMomentum);
      }
      pinchRef.current.active = false;
    }
  }, [setDragging, runMomentum]);

  // Double-click for memory pins
  const onDoubleClick = useCallback((e: React.MouseEvent) => {
    if ((e.target as HTMLElement).closest('.interactive')) return;
    const { wx, wy } = screenToWorld(
      e.clientX, e.clientY,
      viewRef.current.viewX, viewRef.current.viewY, viewRef.current.zoom
    );
    const note = window.prompt('Leave a memory (max 100 chars):', '') ?? '';
    const colors = ['#c8927a', '#7ab8c8', '#a8c87a', '#c87ab8', '#c8c07a', '#7a8ec8'];
    addMemoryPin({
      id: `pin-${Date.now()}`,
      worldX: wx,
      worldY: wy,
      note: note.slice(0, 100),
      createdAt: Date.now(),
      color: colors[Math.floor(Math.random() * colors.length)],
    });
  }, [addMemoryPin]);

  // Spatial culling with generous padding
  const visibleObjects = (() => {
    const pad = 800;
    const left = (-viewX / zoom) - pad / zoom;
    const top = (-viewY / zoom) - pad / zoom;
    const right = left + window.innerWidth / zoom + (pad * 2) / zoom;
    const bottom = top + window.innerHeight / zoom + (pad * 2) / zoom;

    return canvasObjects.filter((obj: CanvasObject) =>
      obj.worldX + obj.width > left &&
      obj.worldX < right &&
      obj.worldY + (obj.height || 100) > top &&
      obj.worldY < bottom
    );
  })();

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 overflow-hidden"
      style={{ cursor: isDragging ? 'grabbing' : 'crosshair', zIndex: 1 }}
      onMouseDown={onMouseDown}
      onMouseMove={onMouseMove}
      onMouseUp={onMouseUp}
      onMouseLeave={onMouseUp}
      onDoubleClick={onDoubleClick}
      onTouchStart={onTouchStart}
      onTouchMove={onTouchMove}
      onTouchEnd={onTouchEnd}
    >
      {/* World container */}
      <div
        ref={worldRef}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          transformOrigin: '0 0',
          willChange: 'transform',
        }}
      >
        {visibleObjects.map((obj: CanvasObject) => (
          <CanvasItem key={obj.id} object={obj} />
        ))}

        {storyMode && <StoryThread />}
        <MemoryPins />
        <GhostCursors />
      </div>
    </div>
  );
}
