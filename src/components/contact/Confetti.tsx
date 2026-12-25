import { useEffect, useRef } from 'react';

/** One short burst of hairline confetti. Shown only after EmailJS confirms delivery. */
export function Confetti() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const { width, height } = canvas.getBoundingClientRect();
    const dpr = Math.min(devicePixelRatio, 2);
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.scale(dpr, dpr);
    ctx.strokeStyle = getComputedStyle(canvas).color;
    const bits = Array.from({ length: 90 }, () => {
      const a = -Math.PI / 2 + (Math.random() - 0.5) * 1.9;
      const v = 5 + Math.random() * 9;
      return { x: width / 2, y: height * 0.62, vx: Math.cos(a) * v, vy: Math.sin(a) * v, spin: Math.random() * 6, dv: (Math.random() - 0.5) * 0.4, len: 5 + Math.random() * 9 };
    });
    const start = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      const t = (now - start) / 2200;
      ctx.clearRect(0, 0, width, height);
      if (t >= 1) return;
      ctx.globalAlpha = 1 - t ** 2;
      for (const b of bits) {
        b.vy += 0.22; b.vx *= 0.99; b.x += b.vx; b.y += b.vy; b.spin += b.dv;
        ctx.beginPath();
        ctx.moveTo(b.x - Math.cos(b.spin) * b.len, b.y - Math.sin(b.spin) * b.len);
        ctx.lineTo(b.x + Math.cos(b.spin) * b.len, b.y + Math.sin(b.spin) * b.len);
        ctx.stroke();
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);
  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 size-full text-primary" />;
}
