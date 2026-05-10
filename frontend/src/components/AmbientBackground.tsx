import { useRef, useEffect } from 'react';

interface Orb {
  x: number; y: number;
  r: number;
  color: [number, number, number];
  alpha: number;
  phase: number;
  speed: number;
  driftR: number;
}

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

    // ── Ambient orbs (the living background) ──
    const orbs: Orb[] = [
      { x: W * 0.15, y: H * 0.25, r: 580, color: [34, 211, 238], alpha: 0.065, phase: 0,   speed: 0.00035, driftR: 0.14 },
      { x: W * 0.82, y: H * 0.65, r: 460, color: [34, 211, 238], alpha: 0.048, phase: 2.1, speed: 0.00028, driftR: 0.18 },
      { x: W * 0.5,  y: H * 0.1,  r: 420, color: [80, 40, 220],  alpha: 0.038, phase: 4.2, speed: 0.00040, driftR: 0.12 },
      { x: W * 0.08, y: H * 0.78, r: 350, color: [34, 211, 238], alpha: 0.038, phase: 1.3, speed: 0.00050, driftR: 0.16 },
      { x: W * 0.9,  y: H * 0.15, r: 300, color: [20, 160, 220], alpha: 0.030, phase: 3.5, speed: 0.00032, driftR: 0.20 },
    ];

    // ── Floating particles ──
    const particles: Particle[] = Array.from({ length: 70 }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.18,
      vy: -(Math.random() * 0.15 + 0.05),
      alpha: Math.random() * 0.4 + 0.1,
      size: Math.random() * 1.5 + 0.5,
      life: Math.random(),
    }));

    let t = 0;
    let raf = 0;

    const animate = () => {
      ctx.clearRect(0, 0, W, H);

      // ── Mouse lerp ──
      mouseX += (targetMX - mouseX) * 0.04;
      mouseY += (targetMY - mouseY) * 0.04;
      const mxN = (mouseX / W - 0.5);  // -0.5 to 0.5
      const myN = (mouseY / H - 0.5);

      // ── Draw orbs ──
      orbs.forEach((orb, i) => {
        const drift = orb.driftR;
        const ox = orb.x
          + Math.sin(t * orb.speed + orb.phase * 1.3) * W * drift
          + mxN * 50 * (i % 2 === 0 ? 1 : -0.7);
        const oy = orb.y
          + Math.cos(t * orb.speed * 0.8 + orb.phase) * H * drift * 0.7
          + myN * 35 * (i % 2 === 0 ? -0.5 : 1);

        const breath = 1 + Math.sin(t * 0.0012 + orb.phase) * 0.18;
        const alpha  = orb.alpha * (0.75 + Math.sin(t * 0.0009 + orb.phase * 0.7) * 0.25);
        const r = orb.r * breath;

        const grad = ctx.createRadialGradient(ox, oy, 0, ox, oy, r);
        grad.addColorStop(0,   `rgba(${orb.color.join(',')}, ${alpha})`);
        grad.addColorStop(0.5, `rgba(${orb.color.join(',')}, ${alpha * 0.4})`);
        grad.addColorStop(1,   `rgba(${orb.color.join(',')}, 0)`);

        ctx.beginPath();
        ctx.arc(ox, oy, r, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.fill();
      });

      // ── Draw floating particles ──
      particles.forEach(p => {
        p.life += 0.003;
        if (p.life > 1) {
          p.life = 0;
          p.x = Math.random() * W;
          p.y = H + 10;
          p.vx = (Math.random() - 0.5) * 0.18;
          p.vy = -(Math.random() * 0.15 + 0.05);
          p.alpha = Math.random() * 0.4 + 0.1;
          p.size = Math.random() * 1.5 + 0.5;
        }

        p.x += p.vx + mxN * 0.05;
        p.y += p.vy;

        const a = p.alpha * Math.sin(p.life * Math.PI);
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(34, 211, 238, ${a})`;
        ctx.fill();
      });

      // ── Animated grid overlay ──
      const gridSize = 72;
      const offsetX = (t * 0.015 + mxN * 8) % gridSize;
      const offsetY = (t * 0.010 + myN * 6) % gridSize;
      ctx.strokeStyle = 'rgba(34,211,238,0.025)';
      ctx.lineWidth = 0.5;

      for (let x = -gridSize + offsetX; x < W + gridSize; x += gridSize) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke();
      }
      for (let y = -gridSize + offsetY; y < H + gridSize; y += gridSize) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
      }

      // ── Scan line ──
      const scanY = (t * 0.4) % (H + 4) - 2;
      const scanGrad = ctx.createLinearGradient(0, scanY - 2, 0, scanY + 2);
      scanGrad.addColorStop(0, 'rgba(34,211,238,0)');
      scanGrad.addColorStop(0.5, 'rgba(34,211,238,0.12)');
      scanGrad.addColorStop(1, 'rgba(34,211,238,0)');
      ctx.fillStyle = scanGrad;
      ctx.fillRect(0, scanY - 2, W, 4);

      t++;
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
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 1,
        pointerEvents: 'none',
        mixBlendMode: 'screen',
      }}
    />
  );
}
