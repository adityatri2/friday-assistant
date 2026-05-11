import { useRef, useEffect } from 'react';

interface Particle {
  x: number; y: number;
  vx: number; vy: number;
  alpha: number;
  size: number;
  life: number;
}

export default function AmbientBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext('2d')!;
    let W = window.innerWidth;
    let H = window.innerHeight;
    canvas.width = W;
    canvas.height = H;

    let mouseX = W / 2;
    let mouseY = H / 2;
    let targetMX = W / 2;
    let targetMY = H / 2;

    // ── Floating particles ──
    const particles: Particle[] = Array.from({ length: 50 }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.1,
      vy: -(Math.random() * 0.1 + 0.02),
      alpha: Math.random() * 0.3 + 0.1,
      size: Math.random() * 1.2 + 0.5,
      life: Math.random(),
    }));

    let raf = 0;

    const animate = () => {
      ctx.clearRect(0, 0, W, H);

      // ── Mouse lerp ──
      mouseX += (targetMX - mouseX) * 0.05;
      mouseY += (targetMY - mouseY) * 0.05;
      const mxN = (mouseX / W - 0.5);

      // ── Draw floating particles ──
      ctx.fillStyle = 'rgba(34, 211, 238, 1)';
      particles.forEach(p => {
        p.life += 0.002;
        if (p.life > 1) {
          p.life = 0;
          p.x = Math.random() * W;
          p.y = H + 10;
        }

        p.x += p.vx + mxN * 0.05;
        p.y += p.vy;

        const a = p.alpha * Math.sin(p.life * Math.PI);
        ctx.globalAlpha = a;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.globalAlpha = 1;

      raf = requestAnimationFrame(animate);
    };

    animate();

    const onMouse = (e: MouseEvent) => { targetMX = e.clientX; targetMY = e.clientY; };
    const onResize = () => {
      W = canvas.width  = window.innerWidth;
      H = canvas.height = window.innerHeight;
    };

    window.addEventListener('mousemove', onMouse);
    window.addEventListener('resize', onResize);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('mousemove', onMouse);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 1, pointerEvents: 'none', overflow: 'hidden' }}>
      
      {/* Hardware Accelerated Static Background Grid */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundSize: '80px 80px',
        backgroundImage: 'linear-gradient(to right, rgba(34,211,238,0.015) 1px, transparent 1px), linear-gradient(to bottom, rgba(34,211,238,0.015) 1px, transparent 1px)',
        maskImage: 'radial-gradient(circle at 50% 50%, black, transparent 80%)',
        WebkitMaskImage: 'radial-gradient(circle at 50% 50%, black, transparent 80%)',
      }} />

      {/* Hardware Accelerated Glowing Orbs */}
      <div style={{
        position: 'absolute', top: '20%', left: '15%',
        width: '600px', height: '600px',
        background: 'rgba(34, 211, 238, 0.03)',
        filter: 'blur(100px)',
        borderRadius: '50%',
        transform: 'translate(-50%, -50%)',
      }} />
      
      <div style={{
        position: 'absolute', bottom: '10%', right: '10%',
        width: '500px', height: '500px',
        background: 'rgba(80, 40, 220, 0.02)',
        filter: 'blur(100px)',
        borderRadius: '50%',
        transform: 'translate(50%, 50%)',
      }} />

      {/* Lightweight Canvas for Particles Only */}
      <canvas
        ref={canvasRef}
        style={{
          position: 'absolute',
          inset: 0,
          mixBlendMode: 'screen',
        }}
      />
    </div>
  );
}
