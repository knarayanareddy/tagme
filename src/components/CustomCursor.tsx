import { useEffect, useRef } from "react";

interface CursorProps {
  hovering: boolean;
  dragging: boolean;
}

export default function CustomCursor({ hovering, dragging }: CursorProps) {
  const outerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const pos = useRef({ x: -100, y: -100 });
  const outerPos = useRef({ x: -100, y: -100 });
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      pos.current = { x: e.clientX, y: e.clientY };
    };
    window.addEventListener("mousemove", onMove);

    const animate = () => {
      // Inner follows immediately
      if (innerRef.current) {
        innerRef.current.style.left = `${pos.current.x}px`;
        innerRef.current.style.top = `${pos.current.y}px`;
      }
      // Outer lerps behind
      outerPos.current.x += (pos.current.x - outerPos.current.x) * 0.12;
      outerPos.current.y += (pos.current.y - outerPos.current.y) * 0.12;
      if (outerRef.current) {
        outerRef.current.style.left = `${outerPos.current.x}px`;
        outerRef.current.style.top = `${outerPos.current.y}px`;
      }
      rafRef.current = requestAnimationFrame(animate);
    };
    rafRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const outerClass = [
    "cursor-outer",
    hovering ? "cursor-hover" : "",
    dragging ? "cursor-drag" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <>
      <div ref={outerRef} className={outerClass} />
      <div ref={innerRef} className="cursor-inner" />
    </>
  );
}
