import { useRef, useEffect } from 'react';

export default function CursorGlow() {
  const glowRef  = useRef<HTMLDivElement>(null);
  const trailRef = useRef<HTMLDivElement>(null);
  const dotRef   = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let cx = window.innerWidth / 2, cy = window.innerHeight / 2;
    let glowX = cx,  glowY = cy;
    let trailX = cx, trailY = cy;
    let dotX = cx,   dotY = cy;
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
      glowX  = lerp(glowX,  cx, 0.055);
      glowY  = lerp(glowY,  cy, 0.055);
      // Trail: medium speed
      trailX = lerp(trailX, cx, 0.18);
      trailY = lerp(trailY, cy, 0.18);
      // Dot: near instant
      dotX   = lerp(dotX,   cx, 0.6);
      dotY   = lerp(dotY,   cy, 0.6);

      if (glowRef.current) {
        glowRef.current.style.left  = `${glowX - 280}px`;
        glowRef.current.style.top   = `${glowY - 280}px`;
        glowRef.current.style.opacity = isMoving ? '1' : '0.6';
      }
      if (trailRef.current) {
        trailRef.current.style.left = `${trailX - 80}px`;
        trailRef.current.style.top  = `${trailY - 80}px`;
      }
      if (dotRef.current) {
        dotRef.current.style.left = `${dotX - 4}px`;
        dotRef.current.style.top  = `${dotY - 4}px`;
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
      {/* ── Large ambient glow: illuminates the environment ── */}
      <div
        ref={glowRef}
        style={{
          position: 'fixed',
          width: 560, height: 560,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(34,211,238,0.09) 0%, rgba(34,211,238,0.03) 45%, transparent 70%)',
          pointerEvents: 'none',
          zIndex: 9990,
          transition: 'opacity 0.6s ease',
          mixBlendMode: 'screen',
        }}
      />
      {/* ── Medium halo ── */}
      <div
        ref={trailRef}
        style={{
          position: 'fixed',
          width: 160, height: 160,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(34,211,238,0.12) 0%, transparent 70%)',
          pointerEvents: 'none',
          zIndex: 9991,
          mixBlendMode: 'screen',
        }}
      />
      {/* ── Precision dot ── */}
      <div
        ref={dotRef}
        style={{
          position: 'fixed',
          width: 8, height: 8,
          borderRadius: '50%',
          background: 'var(--cyan)',
          boxShadow: '0 0 12px rgba(34,211,238,0.8), 0 0 24px rgba(34,211,238,0.4)',
          pointerEvents: 'none',
          zIndex: 9999,
          mixBlendMode: 'screen',
        }}
      />
    </>
  );
}
