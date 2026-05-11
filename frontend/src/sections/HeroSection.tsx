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
  const sceneY = useTransform(scrollY, [0, 600], [0, -120]);
  const contentY = useTransform(scrollY, [0, 600], [0, -60]);
  const opacityOut = useTransform(scrollY, [0, 500], [1, 0]);

  return (
    <section
      ref={ref}
      style={{ position: 'relative', height: '100vh', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
    >
      {/* ── 3D scene (parallax on scroll) ── */}
      <motion.div style={{ position: 'absolute', inset: 0, left: '10%', y: sceneY }}>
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
          style={{ display: 'flex', justifyContent: 'flex-start', marginBottom: 40 }}
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        >
          <div className="status-pill" style={{ background: 'var(--black)', border: '1px solid var(--border-soft)' }}>
            <div className="status-dot" style={{ background: 'var(--cyan)' }} />
            <span className="text-mono text-mono-cyan" style={{ color: 'var(--white)' }}>LIVE · NEURAL CORTEX ONLINE</span>
          </div>
        </motion.div>

        {/* Headline — two parallax layers */}
        <div style={{ position: 'relative', textAlign: 'left' }}>
          <motion.div
            style={{ x: mouse.nx * -8, y: mouse.ny * -5 }}
          >
            <motion.h1
              className="text-display"
              variants={fadeUp}
              style={{ marginBottom: -10 }}
            >
              Evolution Happened
            </motion.h1>
          </motion.div>
          <motion.div style={{ x: mouse.nx * 10, y: mouse.ny * 6 }}>
            <motion.h1
              className="text-display gradient-text"
              variants={fadeUp}
              style={{ marginBottom: 24 }}
            >
              Behind Screens.
            </motion.h1>
          </motion.div>
        </div>

        {/* Sub */}
        <motion.p
          className="text-subheading"
          variants={fadeUp}
          style={{ maxWidth: 560, margin: '0 0 48px', x: mouse.nx * -5, textAlign: 'left' }}
        >
          F.R.I.D.A.Y. is a multi-modal AI assistant engineered to reason, plan, and execute across your entire workflow — from raw idea to shipped artifact.
        </motion.p>

        {/* Error */}
        {error && (
          <motion.p variants={fadeUp} style={{
            fontFamily: 'var(--font-mono)', fontSize: '0.7rem',
            color: '#f87171', marginBottom: 20, textAlign: 'left'
          }}>
            ⚠ {error}
          </motion.p>
        )}

        {/* CTAs */}
        <motion.div
          variants={fadeUp}
          style={{ display: 'flex', gap: 14, justifyContent: 'flex-start', flexWrap: 'wrap' }}
        >
          <motion.button
            id="establish-link-hero"
            className="btn btn-primary"
            onClick={onConnect}
            disabled={loading}
            whileHover={{ scale: 1.05, boxShadow: '0 0 40px rgba(34,211,238,0.5), 0 8px 24px rgba(0,0,0,0.4)' }}
            whileTap={{ scale: 0.97 }}
            style={{ padding: '16px 32px' }}
          >
            {loading && <span className="spinner" style={{ borderTopColor: '#000', borderColor: 'rgba(0,0,0,0.15)' }} />}
            ✨ Try F.R.I.D.A.Y. free ↗
          </motion.button>

          <motion.button
            className="btn btn-ghost"
            whileHover={{ scale: 1.03, borderColor: 'var(--border)', background: 'var(--black-soft)' }}
            whileTap={{ scale: 0.97 }}
            style={{ background: 'var(--black)', border: '1px solid var(--border-soft)', padding: '16px 32px' }}
          >
            ▶ Watch the demo <span style={{ opacity: 0.5, marginLeft: 8 }}>01:42</span>
          </motion.button>
        </motion.div>

        {/* Social Proof */}
        <motion.div
          variants={fadeUp}
          style={{
            display: 'flex', alignItems: 'center', gap: 16,
            marginTop: 64, justifyContent: 'flex-start'
          }}
        >
          <div style={{ display: 'flex', marginLeft: 8 }}>
            {[0x22d3ee, 0x67e8f9, 0x0ea5e9, 0xf97316].map((color, i) => (
              <div key={i} style={{
                width: 32, height: 32, borderRadius: '50%',
                background: `#${color.toString(16).padStart(6, '0')}`,
                marginLeft: -8, border: '2px solid var(--black)',
                boxShadow: '0 4px 12px rgba(0,0,0,0.5)'
              }} />
            ))}
          </div>
          <div>
            <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '0.9rem' }}>
              50,000+ thinkers
            </div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.55rem', color: 'var(--white-muted)', letterSpacing: '0.1em' }}>
              ALREADY ORBIT F.R.I.D.A.Y.
            </div>
          </div>
        </motion.div>

        {/* Telemetry Box (Absolute positioned to the right) */}
        <motion.div
          variants={fadeUp}
          style={{
            position: 'absolute', right: 0, bottom: 40,
            background: 'rgba(10, 10, 12, 0.6)',
            backdropFilter: 'blur(16px)',
            border: '1px solid var(--border)',
            borderRadius: 'var(--r-md)',
            padding: 24,
            width: 320,
            textAlign: 'left'
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 20 }}>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6rem', color: 'var(--cyan)', letterSpacing: '0.1em' }}>
              CORTEX TELEMETRY
            </span>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6rem', color: 'var(--white-muted)' }}>
              UTC 04:21:09
            </span>
          </div>
          {[
            { label: 'REASONING', val: '94%' },
            { label: 'MEMORY RECALL', val: '88%' },
            { label: 'TOOL FLUENCY', val: '76%' },
            { label: 'LATENCY BUDGET', val: '62%' }
          ].map((item, i) => (
            <div key={i} style={{ marginBottom: 12 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6rem', color: 'var(--white-dim)' }}>{item.label}</span>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6rem', color: 'var(--cyan)' }}>{item.val}</span>
              </div>
              <div style={{ width: '100%', height: 4, background: 'var(--border-soft)', borderRadius: 2, overflow: 'hidden' }}>
                <div style={{ width: item.val, height: '100%', background: 'var(--cyan)', boxShadow: '0 0 8px var(--cyan)' }} />
              </div>
            </div>
          ))}
          <div style={{ marginTop: 24, paddingTop: 16, borderTop: '1px solid var(--border-soft)', fontFamily: 'var(--font-mono)', fontSize: '0.55rem', color: 'var(--white-muted)' }}>
            42 active agents - all systems nominal
          </div>
        </motion.div>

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
