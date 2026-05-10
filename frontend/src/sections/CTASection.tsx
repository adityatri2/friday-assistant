import { motion } from 'framer-motion';
import { fadeUp, staggerContainer, glowPulse } from '../lib/motion';

interface CTASectionProps {
  loading: boolean;
  onConnect: () => void;
}

export default function CTASection({ loading, onConnect }: CTASectionProps) {
  return (
    <section className="section-sm" style={{ position: 'relative', overflow: 'hidden' }}>
      <div className="container">
        <motion.div
          style={{
            background: 'linear-gradient(135deg, rgba(34,211,238,0.06) 0%, rgba(34,211,238,0.02) 50%, rgba(100,80,200,0.04) 100%)',
            border: '1px solid var(--border-cyan)',
            borderRadius: 'var(--r-xl)',
            padding: '80px 48px',
            textAlign: 'center',
            position: 'relative',
            overflow: 'hidden',
          }}
          variants={staggerContainer(0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
        >
          {/* Corner accents */}
          {['tl','tr','bl','br'].map(pos => (
            <div key={pos} style={{
              position: 'absolute',
              width: 32, height: 32,
              top: pos.includes('t') ? 20 : 'auto',
              bottom: pos.includes('b') ? 20 : 'auto',
              left: pos.includes('l') ? 20 : 'auto',
              right: pos.includes('r') ? 20 : 'auto',
              borderTop: pos.includes('t') ? '1px solid var(--border-cyan)' : 'none',
              borderBottom: pos.includes('b') ? '1px solid var(--border-cyan)' : 'none',
              borderLeft: pos.includes('l') ? '1px solid var(--border-cyan)' : 'none',
              borderRight: pos.includes('r') ? '1px solid var(--border-cyan)' : 'none',
              opacity: 0.5,
            }} />
          ))}

          {/* Glow orb behind */}
          <div style={{
            position: 'absolute', top: '50%', left: '50%',
            transform: 'translate(-50%, -50%)',
            width: 400, height: 400,
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(34,211,238,0.08) 0%, transparent 70%)',
            pointerEvents: 'none',
          }} />

          {/* Status */}
          <motion.div variants={fadeUp} style={{ display: 'flex', justifyContent: 'center', marginBottom: 28 }}>
            <div className="status-pill">
              <div className="status-dot" />
              <span className="text-mono text-mono-cyan">Ready to connect</span>
            </div>
          </motion.div>

          <motion.h2
            className="text-heading"
            variants={fadeUp}
            style={{ marginBottom: 20 }}
          >
            Your assistant is
            <br />
            <span className="gradient-text">waiting for you.</span>
          </motion.h2>

          <motion.p
            className="text-subheading"
            variants={fadeUp}
            style={{ maxWidth: 420, margin: '0 auto 44px', fontSize: '0.95rem' }}
          >
            Click the button below to open a live WebRTC session.
            No account required — just your voice.
          </motion.p>

          <motion.div variants={fadeUp} style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
            <motion.button
              id="cta-establish-link"
              className="btn btn-primary"
              onClick={onConnect}
              disabled={loading}
              style={{ padding: '14px 32px', fontSize: '0.95rem' }}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              animate={glowPulse.animate as any}
            >
              {loading && <span className="spinner" style={{ borderTopColor: '#000', borderColor: 'rgba(0,0,0,0.15)' }} />}
              {loading ? 'Initializing neural link...' : '⬡ Establish Link Now'}
            </motion.button>
          </motion.div>

          <motion.p
            variants={fadeUp}
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.58rem',
              color: 'var(--white-muted)',
              letterSpacing: '0.15em',
              marginTop: 28,
              textTransform: 'uppercase',
            }}
          >
            Secure · Encrypted · Private · No data stored
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
