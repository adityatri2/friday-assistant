import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect, useRef } from 'react';
import {
  LiveKitRoom,
  RoomAudioRenderer,
  VoiceAssistantControlBar,
  useVoiceAssistant,
} from '@livekit/components-react';
import { SERVER_URL } from '../lib/constants';

/* ── Telemetry ── */
function Telemetry() {
  const [vals, setVals] = useState([0, 0, 0, 0]);
  useEffect(() => {
    const t = setTimeout(() => setVals([99, 85, 96, 100]), 400);
    return () => clearTimeout(t);
  }, []);

  const rows = [
    { label: 'Neural Accuracy', val: vals[0] },
    { label: 'Synaptic Flow',   val: vals[1] },
    { label: 'Core Integrity',  val: vals[2] },
    { label: 'Link Latency',    val: vals[3] },
  ];

  return (
    <motion.div
      className="telemetry glass-cyan"
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.6, duration: 0.8 }}
      style={{ position: 'fixed', top: '50%', right: '4%', transform: 'translateY(-50%)', zIndex: 1001 }}
    >
      <div className="tel-header">Friday OS Telemetry</div>
      {rows.map(r => (
        <div className="tel-row" key={r.label}>
          <div className="tel-label-row">
            <span>{r.label}</span>
            <span className="tel-val">{r.val}%</span>
          </div>
          <div className="tel-track">
            <div className="tel-fill" style={{ width: `${r.val}%` }} />
          </div>
        </div>
      ))}
    </motion.div>
  );
}

/* ── Cinematic FRIDAY Plasma Orb ── */
function NeuralCloud({ onDisconnect }: { onDisconnect: () => void }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { state } = useVoiceAssistant();
  const speaking  = state === 'speaking';
  
  const labels: Record<string, string> = {
    connecting:   'Establishing Neural Link...',
    initializing: 'Booting Cortex...',
    listening:    'F.R.I.D.A.Y. Listening',
    thinking:     'Processing Query...',
    speaking:     'F.R.I.D.A.Y. Responding',
    idle:         'Standing By',
  };

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext('2d')!;
    let W = canvas.width = window.innerWidth;
    let H = canvas.height = window.innerHeight;
    
    interface Ring {
      color: string;
      radius: number;
      width: number;
      speed: number;
      offset: number;
      complexity: number;
      noiseAmp: number;
    }
    
    const colors = [
      'rgba(56, 189, 248, 0.5)',   // Bright Light Blue
      'rgba(139, 92, 246, 0.4)',   // Deep Purple
      'rgba(255, 255, 255, 0.3)',  // Bright Core White
      'rgba(14, 165, 233, 0.6)',   // Deep Cyan
    ];

    const rings: Ring[] = Array.from({ length: 40 }, (_, i) => ({
      color: colors[i % colors.length],
      radius: 120 + Math.random() * 80, 
      width: Math.random() * 2 + 0.5,
      speed: 0.001 + Math.random() * 0.002,
      offset: Math.random() * 1000,
      complexity: 2 + Math.floor(Math.random() * 5),
      noiseAmp: 20 + Math.random() * 40,
    }));
    
    let raf = 0;
    let t = 0;
    let currentScale = 1;
    let targetScale = 1;
    let currentIntensity = 1;
    let targetIntensity = 1;
    
    const animate = () => {
      ctx.clearRect(0, 0, W, H);
      targetScale = speaking ? 1.3 : 1.0;
      targetIntensity = speaking ? 2.5 : 1.0;
      currentScale += (targetScale - currentScale) * 0.05;
      currentIntensity += (targetIntensity - currentIntensity) * 0.05;
      t += currentIntensity * 1.5; 
      
      ctx.globalCompositeOperation = 'screen'; 
      const centerX = W / 2;
      const centerY = H / 2;
      
      rings.forEach((r, idx) => {
        ctx.beginPath();
        ctx.strokeStyle = r.color;
        ctx.shadowColor = r.color;
        ctx.shadowBlur = 15 * currentIntensity; 
        ctx.lineWidth = r.width * (speaking ? 1.5 : 1);
        ctx.lineCap = 'round';
        const points = 150;
        for (let i = 0; i <= points; i++) {
          const angle = (i / points) * Math.PI * 2;
          const noise1 = Math.sin(angle * r.complexity + t * r.speed + r.offset);
          const noise2 = Math.cos(angle * (r.complexity * 1.5) - t * (r.speed * 1.2));
          const dynamicRadius = (r.radius + (noise1 + noise2) * r.noiseAmp * currentIntensity) * currentScale;
          const x = centerX + Math.cos(angle) * dynamicRadius;
          const y = centerY + Math.sin(angle) * dynamicRadius * 0.8; 
          const zRot = Math.sin(t * 0.005 + idx) * 20;
          const finalY = y + Math.cos(angle) * zRot * currentScale;
          if (i === 0) ctx.moveTo(x, finalY);
          else ctx.lineTo(x, finalY);
        }
        ctx.closePath();
        ctx.stroke();
      });
      ctx.shadowBlur = 0;
      ctx.globalCompositeOperation = 'source-over';
      raf = requestAnimationFrame(animate);
    };
    animate();
    const handleResize = () => {
      W = canvas.width = window.innerWidth;
      H = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', handleResize);
    };
  }, [speaking]);

  return (
    <div style={{ position: 'relative', width: '100vw', height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#030305', overflow: 'hidden' }}>
      
      {/* Background Elements */}
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at 50% 50%, rgba(34,211,238,0.04) 0%, transparent 70%)', zIndex: 1 }} />
      
      {/* Top Left Branding */}
      <div style={{ position: 'absolute', top: '5%', left: '4%', display: 'flex', flexDirection: 'column', gap: 4, zIndex: 100 }}>
        <motion.h2 
          initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
          style={{ 
            fontSize: '3rem', 
            fontWeight: 300, 
            color: 'rgba(255,255,255,0.9)', 
            margin: 0, 
            fontFamily: 'Outfit, sans-serif',
            letterSpacing: '0.15em',
            textShadow: '0 0 20px rgba(138, 180, 248, 0.4)'
          }}
        >
          FRIDAY
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          style={{ 
            fontSize: '0.8rem', 
            color: 'rgba(56, 189, 248, 0.7)', 
            margin: 0, 
            fontFamily: 'var(--font-mono)', 
            letterSpacing: '0.4em',
            textTransform: 'uppercase'
          }}
        >
          Neural Interface Active
        </motion.p>
      </div>

      {/* Floating Sparkles */}
      <div style={{ position: 'relative', width: '100%', height: '100%', zIndex: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', pointerEvents: 'none' }}>
        <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
          {Array.from({ length: 50 }).map((_, i) => (
            <motion.div
              key={i}
              style={{ position: 'absolute', width: 2, height: 2, background: 'white', borderRadius: '50%', left: `${Math.random() * 100}%`, top: `${Math.random() * 100}%`, boxShadow: '0 0 10px white' }}
              animate={{ opacity: [0, 0.8, 0], scale: [0.5, 1, 0.5] }}
              transition={{ duration: 4 + Math.random() * 4, repeat: Infinity, delay: Math.random() * 10 }}
            />
          ))}
        </div>
      </div>

      <canvas 
        ref={canvasRef} 
        style={{ 
          position: 'absolute', width: '100%', height: '100%',
          maskImage: 'radial-gradient(circle, black 35%, transparent 75%)',
          WebkitMaskImage: 'radial-gradient(circle, black 35%, transparent 75%)',
          pointerEvents: 'none', zIndex: 5, transform: 'scale(1.1)'
        }} 
      />

      <div style={{ position: 'absolute', bottom: '8%', left: '50%', transform: 'translateX(-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 28, zIndex: 100 }}>
        <motion.div 
          style={{ padding: '10px 36px', borderRadius: '100px', border: '1px solid rgba(34,211,238,0.2)', background: 'rgba(34,211,238,0.08)', backdropFilter: 'blur(20px)', display: 'flex', alignItems: 'center', gap: 12 }}
        >
          <motion.div style={{ width: 6, height: 6, borderRadius: '50%', background: '#22d3ee', boxShadow: '0 0 12px #22d3ee' }} animate={{ opacity: [1, 0.4, 1] }} transition={{ duration: 1.5, repeat: Infinity }} />
          <span style={{ fontSize: '0.85rem', color: '#22d3ee', fontFamily: 'var(--font-mono)', letterSpacing: '0.3em', textTransform: 'uppercase', fontWeight: 600 }}>
            {labels[state ?? ''] ?? 'Neural Link Active'}
          </span>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          style={{ display: 'flex', gap: 24, alignItems: 'center', background: 'rgba(10,10,15,0.92)', padding: '18px 44px', borderRadius: '100px', border: '1px solid rgba(255,255,255,0.08)', backdropFilter: 'blur(50px)', boxShadow: '0 40px 80px rgba(0,0,0,0.8)' }}
        >
          <div style={{ color: 'white' }}>
             <VoiceAssistantControlBar controls={{ leave: false }} style={{ background: 'transparent', boxShadow: 'none', border: 'none', padding: 0 }} />
          </div>
          <div style={{ width: 1, height: 24, background: 'rgba(255,255,255,0.1)' }} />
          <button className="btn" onClick={onDisconnect} style={{ padding: '12px 32px', background: 'rgba(239, 68, 68, 0.12)', color: '#ef4444', border: '1px solid rgba(239, 68, 68, 0.25)', borderRadius: '100px', fontSize: '1rem', fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 10 }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10 10l4 4m0-4l-4 4"/><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"/></svg>
            End Session
          </button>
        </motion.div>
      </div>
    </div>
  );
}

export default function SessionOverlay({ token, onDisconnect }: { token: string; onDisconnect: () => void }) {
  return (
    <AnimatePresence>
      <motion.div
        className="session-overlay"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        transition={{ duration: 0.8 }}
        style={{ position: 'fixed', inset: 0, background: '#030305', zIndex: 1000 }}
      >
        <LiveKitRoom
          serverUrl={SERVER_URL}
          token={token}
          connect={true} audio={true}
          onDisconnected={onDisconnect}
          style={{ width: '100%', display: 'contents' }}
        >
          <NeuralCloud onDisconnect={onDisconnect} />
          <RoomAudioRenderer />
        </LiveKitRoom>
        <Telemetry />
      </motion.div>
    </AnimatePresence>
  );
}
