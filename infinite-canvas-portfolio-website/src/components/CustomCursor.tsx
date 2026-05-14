import { useEffect, useRef } from 'react';
import { useCanvasStore } from '../store/canvasStore';

export default function CustomCursor() {
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const posRef = useRef({ x: -100, y: -100 });
  const smoothRef = useRef({ x: -100, y: -100 });
  const animRef = useRef<number>(0);
  const isDragging = useCanvasStore((s) => s.isDragging);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      posRef.current = { x: e.clientX, y: e.clientY };

      // Dot follows immediately
      if (dotRef.current) {
        dotRef.current.style.left = `${e.clientX}px`;
        dotRef.current.style.top = `${e.clientY}px`;
      }

      // Expand ring on interactive elements
      const target = e.target as HTMLElement;
      const isInteractive =
        !!target.closest('.interactive') ||
        target.tagName === 'BUTTON' ||
        target.tagName === 'A' ||
        target.tagName === 'INPUT';

      if (ringRef.current) {
        ringRef.current.classList.toggle('hover', isInteractive);
      }
    };

    const animate = () => {
      const ease = 0.11;
      smoothRef.current.x += (posRef.current.x - smoothRef.current.x) * ease;
      smoothRef.current.y += (posRef.current.y - smoothRef.current.y) * ease;

      if (ringRef.current) {
        ringRef.current.style.left = `${smoothRef.current.x}px`;
        ringRef.current.style.top = `${smoothRef.current.y}px`;
      }

      animRef.current = requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', onMove);
    animRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(animRef.current);
    };
  }, []);

  // Update drag state on ring
  useEffect(() => {
    if (ringRef.current) {
      ringRef.current.classList.toggle('drag', isDragging);
    }
  }, [isDragging]);

  return (
    <>
      <div id="cursor-ring" ref={ringRef} />
      <div id="cursor-dot" ref={dotRef} />
    </>
  );
}
