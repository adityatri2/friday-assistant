import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import HeroScene from '../components/three/HeroScene';
import { useMouse } from '../hooks/useMouse';
import { fadeUp, staggerContainer } from '../lib/motion';

interface HeroSectionProps {
  loading: boolean;
  error: string;
  onConnect: () => void;
}

export default function HeroSection({ loading, error, onConnect }: HeroSectionProps) {
  const ref = useRef<HTMLElement>(null);
  const mouse = useMouse();

  const { scrollY } = useScroll();
  const sceneY   = useTransform(scrollY, [0, 600], [0, -120]);
  const contentY = useTransform(scrollY, [0, 600], [0,  -60]);
  const opacityOut = useTransform(scrollY, [0, 500], [1, 0]);

  return (
    <section
      ref={ref}
      style={{ position: 'relative', height: '100vh', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
    >
      {/* ── 3D scene (parallax on scroll) ── */}
      <motion.div style={{ position: 'absolute', inset: 0, y: sceneY }}>
        <HeroScene />
      </motion.div>

      {/* ── Vignette + depth gradient ── */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 2, pointerEvents: 'none',
        background: `
          radial-gradient(ellipse 60% 60% at 50% 50%, transparent 0%, rgba(3,3,5,0.65) 100%),
          linear-gradient(180deg, rgba(3,3,5,0.4) 0%, transparent 30%, transparent 70%, rgba(3,3,5,0.9) 100%)
        `,
      }} />

      {/* ── Parallax glow layers (react to mouse) ── */}
      <motion.div
        style={{
          position: 'absolute', inset: 0, zIndex: 1, pointerEvents: 'none',
          x: mouse.nx * -25,
          y: mouse.ny * -20,
        }}
      >
        <div style={{
          position: 'absolute', top: '20%', left: '15%',
          width: 500, height: 500, borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(34,211,238,0.06) 0%, transparent 70%)',
          filter: 'blur(40px)',
        }} />
      </motion.div>

      <motion.div
        style={{
          position: 'absolute', inset: 0, zIndex: 1, pointerEvents: 'none',
          x: mouse.nx * 30,
          y: mouse.ny * 25,
        }}
      >
        <div style={{
          position: 'absolute', bottom: '20%', right: '10%',
          width: 400, height: 400, borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(34,211,238,0.04) 0%, transparent 70%)',
          filter: 'blur(60px)',
        }} />
      </motion.div>

      {/* ── Hero content ── */}
      <motion.div
        className="container"
        style={{
          position: 'relative', zIndex: 5, textAlign: 'center',
          y: contentY, opacity: opacityOut,
          /* Subtle parallax on mouse */
          x: mouse.nx * -12,
        }}
        variants={staggerContainer(0.12, 0.2)}
        initial="hidden"
        animate="visible"
      >
        {/* Status pill — floats */}
        <motion.div
          variants={fadeUp}
          style={{ display: 'flex', justifyContent: 'center', marginBottom: 40 }}
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        >
          <div className="status-pill">
            <div className="status-dot" />
            <span className="text-mono text-mono-cyan">Neural Cortex Online · All Systems Nominal</span>
          </div>
        </motion.div>

        {/* Headline — two parallax layers */}
        <div style={{ position: 'relative' }}>
          <motion.div
            style={{ x: mouse.nx * -8, y: mouse.ny * -5 }}
          >
            <motion.h1
              className="text-display"
              variants={fadeUp}
              style={{ marginBottom: 24 }}
            >
              Your AI that
            </motion.h1>
          </motion.div>
          <motion.div style={{ x: mouse.nx * 10, y: mouse.ny * 6 }}>
            <motion.h1
              className="text-display gradient-text"
              variants={fadeUp}
              style={{ marginBottom: 24 }}
            >
              thinks out loud.
            </motion.h1>
          </motion.div>
        </div>

        {/* Sub */}
        <motion.p
          className="text-subheading"
          variants={fadeUp}
          style={{ maxWidth: 520, margin: '0 auto 48px', x: mouse.nx * -5 }}
        >
          F.R.I.D.A.Y. — real-time voice AI powered by LLaMA&nbsp;3.1 on Groq,
          Deepgram speech recognition, and LiveKit WebRTC.
        </motion.p>

        {/* Error */}
        {error && (
          <motion.p variants={fadeUp} style={{
            fontFamily: 'var(--font-mono)', fontSize: '0.7rem',
            color: '#f87171', marginBottom: 20,
          }}>
            ⚠ {error}
          </motion.p>
        )}

        {/* CTAs */}
        <motion.div
          variants={fadeUp}
          style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}
        >
          <motion.button
            id="establish-link-hero"
            className="btn btn-primary"
            onClick={onConnect}
            disabled={loading}
            whileHover={{ scale: 1.05, boxShadow: '0 0 40px rgba(34,211,238,0.5), 0 8px 24px rgba(0,0,0,0.4)' }}
            whileTap={{ scale: 0.97 }}
          >
            {loading && <span className="spinner" style={{ borderTopColor: '#000', borderColor: 'rgba(0,0,0,0.15)' }} />}
            {loading ? 'Initializing...' : '⬡ Establish Link'}
          </motion.button>

          <motion.a
            href="#features"
            className="btn btn-ghost"
            whileHover={{ scale: 1.03, borderColor: 'var(--border-cyan)', color: 'var(--cyan)' }}
            whileTap={{ scale: 0.97 }}
          >
            Explore capabilities →
          </motion.a>
        </motion.div>

        {/* Tech hint */}
        <motion.p
          variants={fadeUp}
          style={{
            fontFamily: 'var(--font-mono)', fontSize: '0.58rem',
            color: 'var(--white-muted)', letterSpacing: '0.15em',
            marginTop: 64, textTransform: 'uppercase',
          }}
        >
          Backend on :8000 · LiveKit Cloud · Groq Neural Core · Deepgram STT
        </motion.p>
      </motion.div>

      {/* ── Scroll cue ── */}
      <motion.div
        style={{
          position: 'absolute', bottom: 32, left: '50%', translateX: '-50%',
          zIndex: 5, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6,
          opacity: opacityOut,
        }}
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
      >
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.55rem', color: 'var(--white-muted)', letterSpacing: '0.2em' }}>
          SCROLL
        </span>
        <div style={{ width: 1, height: 36, background: 'linear-gradient(180deg, var(--border-cyan), transparent)' }} />
      </motion.div>
    </section>
  );
}
