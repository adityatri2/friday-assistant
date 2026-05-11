import { useRef, useEffect } from 'react';

export default function CursorGlow() {
  const glowRef = useRef<HTMLDivElement>(null);
  const trailRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let cx = window.innerWidth / 2, cy = window.innerHeight / 2;
    let glowX = cx, glowY = cy;
    let trailX = cx, trailY = cy;
    let dotX = cx, dotY = cy;
    let raf = 0;
    let isMoving = false;
    let moveTimer = 0;

    const onMove = (e: MouseEvent) => {
      cx = e.clientX;
      cy = e.clientY;
      isMoving = true;
      clearTimeout(moveTimer);
      moveTimer = window.setTimeout(() => { isMoving = false; }, 100);
    };

    window.addEventListener('mousemove', onMove);

    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

    const animate = () => {
      // Glow: very slow, creates ambient light trail
      glowX = lerp(glowX, cx, 0.05);
      glowY = lerp(glowY, cy, 0.05);
      // Trail (Ring): following with slight lag
      trailX = lerp(trailX, cx, 0.15);
      trailY = lerp(trailY, cy, 0.15);
      // Dot: fast
      dotX = lerp(dotX, cx, 0.35);
      dotY = lerp(dotY, cy, 0.35);

      if (glowRef.current) {
        glowRef.current.style.left = `${glowX - 200}px`;
        glowRef.current.style.top = `${glowY - 200}px`;
        glowRef.current.style.opacity = isMoving ? '1' : '0.6';
      }
      if (trailRef.current) {
        trailRef.current.style.left = `${trailX - 16}px`;
        trailRef.current.style.top = `${trailY - 16}px`;
      }
      if (dotRef.current) {
        dotRef.current.style.left = `${dotX - 4}px`;
        dotRef.current.style.top = `${dotY - 4}px`;
      }

      raf = requestAnimationFrame(animate);
    };

    animate();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('mousemove', onMove);
    };
  }, []);

  return (
    <>
      {/* ── Large ambient glow: very subtle now ── */}
      <div
        ref={glowRef}
        style={{
          position: 'fixed',
          width: 400, height: 400,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(34,211,238,0.06) 0%, transparent 70%)',
          pointerEvents: 'none',
          zIndex: 99998,
          transition: 'opacity 0.6s ease',
        }}
      />
      {/* ── Outer Ring (Hollow) ── */}
      <div
        ref={trailRef}
        style={{
          position: 'fixed',
          width: 32, height: 32,
          borderRadius: '50%',
          border: '1px solid rgba(34, 211, 238, 0.5)',
          pointerEvents: 'none',
          zIndex: 99999,
        }}
      />
      {/* ── Precision dot (Solid) ── */}
      <div
        ref={dotRef}
        style={{
          position: 'fixed',
          width: 8, height: 8,
          borderRadius: '50%',
          background: 'var(--cyan)',
          boxShadow: '0 0 10px rgba(34, 211, 238, 0.8)',
          pointerEvents: 'none',
          zIndex: 100000,
        }}
      />
    </>
  );
}
