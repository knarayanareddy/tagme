import { useEffect, useRef } from 'react';
import { useCanvasStore } from '../store/canvasStore';

// Simple deterministic permutation table for noise
function buildPermTable(): Uint8Array {
  const p = new Uint8Array(256);
  for (let i = 0; i < 256; i++) p[i] = i;
  // Fisher-Yates with seeded values (fixed seed for consistency)
  const seed = [37, 83, 12, 199, 245, 61, 158, 22, 94, 133, 77, 210, 5, 180, 42, 119];
  for (let i = 255; i > 0; i--) {
    const j = (seed[i % seed.length] ^ i) % (i + 1);
    [p[i], p[j]] = [p[j], p[i]];
  }
  const perm = new Uint8Array(512);
  for (let i = 0; i < 512; i++) perm[i] = p[i & 255];
  return perm;
}

const PERM = buildPermTable();

function fade(t: number) { return t * t * t * (t * (t * 6 - 15) + 10); }
function lerp(a: number, b: number, t: number) { return a + t * (b - a); }
function grad(hash: number, x: number, y: number): number {
  const h = hash & 7;
  const u = h < 4 ? x : y;
  const v = h < 4 ? y : x;
  return ((h & 1) ? -u : u) + ((h & 2) ? -v : v);
}

function noise2d(x: number, y: number): number {
  const xi = Math.floor(x) & 255;
  const yi = Math.floor(y) & 255;
  const xf = x - Math.floor(x);
  const yf = y - Math.floor(y);
  const u = fade(xf);
  const v = fade(yf);
  const aa = PERM[PERM[xi] + yi];
  const ab = PERM[PERM[xi] + yi + 1];
  const ba = PERM[PERM[xi + 1] + yi];
  const bb = PERM[PERM[xi + 1] + yi + 1];
  return lerp(
    lerp(grad(aa, xf, yf), grad(ba, xf - 1, yf), u),
    lerp(grad(ab, xf, yf - 1), grad(bb, xf - 1, yf - 1), u),
    v
  );
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  hue: number;
}

interface PaletteColors {
  bgR: number; bgG: number; bgB: number;
  pR: number; pG: number; pB: number;
}

export default function GenerativeBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number>(0);
  const timeRef = useRef(0);
  const mouseRef = useRef({ x: 0.5, y: 0.5 });
  const particlesRef = useRef<Particle[]>([]);

  const timeOfDay = useCanvasStore((s) => s.timeOfDay);
  const temporalDrift = useCanvasStore((s) => s.temporalDrift);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mouseRef.current = {
        x: e.clientX / window.innerWidth,
        y: e.clientY / window.innerHeight,
      };
    };
    window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let W = window.innerWidth;
    let H = window.innerHeight;
    canvas.width = W;
    canvas.height = H;

    const NUM = 150;

    function spawnParticle(): Particle {
      return {
        x: Math.random() * W,
        y: Math.random() * H,
        vx: 0,
        vy: 0,
        life: Math.random() * 300,
        maxLife: 250 + Math.random() * 350,
        size: 0.6 + Math.random() * 1.8,
        hue: Math.random() * 60,
      };
    }

    particlesRef.current = Array.from({ length: NUM }, spawnParticle);

    function getPalette(): PaletteColors {
      if (!temporalDrift) {
        return { bgR: 14, bgG: 14, bgB: 14, pR: 70, pG: 65, pB: 60 };
      }
      switch (timeOfDay) {
        case 'dawn':
          return { bgR: 18, bgG: 12, bgB: 16, pR: 190, pG: 130, pB: 105 };
        case 'day':
          return { bgR: 14, bgG: 14, bgB: 14, pR: 70, pG: 65, pB: 60 };
        case 'dusk':
          return { bgR: 20, bgG: 11, bgB: 8, pR: 180, pG: 100, pB: 55 };
        case 'night':
          return { bgR: 6, bgG: 7, bgB: 16, pR: 55, pG: 60, pB: 130 };
      }
    }

    let pal = getPalette();

    function draw() {
      timeRef.current += 0.002;
      const t = timeRef.current;
      const mx = mouseRef.current.x;
      const my = mouseRef.current.y;

      // Smooth palette transition
      const targetPal = getPalette();
      pal.bgR += (targetPal.bgR - pal.bgR) * 0.01;
      pal.bgG += (targetPal.bgG - pal.bgG) * 0.01;
      pal.bgB += (targetPal.bgB - pal.bgB) * 0.01;
      pal.pR += (targetPal.pR - pal.pR) * 0.01;
      pal.pG += (targetPal.pG - pal.pG) * 0.01;
      pal.pB += (targetPal.pB - pal.pB) * 0.01;

      // Fade bg
      ctx!.fillStyle = `rgba(${Math.round(pal.bgR)},${Math.round(pal.bgG)},${Math.round(pal.bgB)},0.12)`;
      ctx!.fillRect(0, 0, W, H);

      for (const p of particlesRef.current) {
        p.life++;

        // Flow field
        const nx = (p.x / W) * 2.5 + t * 0.15 + mx * 0.3;
        const ny = (p.y / H) * 2.5 + t * 0.15 + my * 0.3;
        const n = noise2d(nx, ny);
        const n2 = noise2d(nx + 100, ny + 100);
        const angle = n * Math.PI * 3 + t * 0.3;
        const speed = (n2 + 1) * 0.5 * 0.4 + 0.05;

        p.vx += Math.cos(angle) * speed;
        p.vy += Math.sin(angle) * speed;
        p.vx *= 0.92;
        p.vy *= 0.92;
        p.x += p.vx;
        p.y += p.vy;

        // Edge wrap
        if (p.x < -5) p.x = W + 5;
        if (p.x > W + 5) p.x = -5;
        if (p.y < -5) p.y = H + 5;
        if (p.y > H + 5) p.y = -5;

        const lifeRatio = p.life / p.maxLife;
        const alpha = Math.sin(lifeRatio * Math.PI) * 0.055;

        ctx!.beginPath();
        ctx!.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx!.fillStyle = `rgba(${Math.round(pal.pR)},${Math.round(pal.pG)},${Math.round(pal.pB)},${alpha})`;
        ctx!.fill();

        if (p.life >= p.maxLife) {
          Object.assign(p, spawnParticle());
          p.life = 0;
        }
      }

      animRef.current = requestAnimationFrame(draw);
    }

    // Initial clear
    ctx.fillStyle = `rgb(${14},${14},${14})`;
    ctx.fillRect(0, 0, W, H);

    draw();

    const handleResize = () => {
      W = window.innerWidth;
      H = window.innerHeight;
      canvas.width = W;
      canvas.height = H;
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animRef.current);
      window.removeEventListener('resize', handleResize);
    };
  }, [timeOfDay, temporalDrift]);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        inset: 0,
        width: '100%',
        height: '100%',
        zIndex: 0,
        pointerEvents: 'none',
      }}
    />
  );
}
