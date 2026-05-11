import { motion } from 'framer-motion';
import { fadeUp, staggerContainer } from '../lib/motion';

interface CTASectionProps {
  loading: boolean;
  onConnect: () => void;
}

export default function CTASection({ loading, onConnect }: CTASectionProps) {
  return (
    <section id="pricing" className="section" style={{ position: 'relative', overflow: 'hidden', paddingTop: 160, paddingBottom: 160 }}>
      {/* ── Background Elements ── */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundSize: '80px 80px',
        backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.015) 1px, transparent 1px)',
        maskImage: 'radial-gradient(ellipse 70% 70% at 50% 50%, black, transparent)',
        WebkitMaskImage: 'radial-gradient(ellipse 70% 70% at 50% 50%, black, transparent)',
        pointerEvents: 'none', zIndex: -1
      }} />
      
      <div style={{
        position: 'absolute', top: '50%', left: '50%',
        width: '600px', height: '400px',
        background: 'radial-gradient(circle, rgba(34,211,238,0.04) 0%, transparent 70%)',
        transform: 'translate(-50%, -50%)',
        pointerEvents: 'none', zIndex: -1
      }} />

      <div className="container">
        <motion.div
          style={{
            textAlign: 'center',
            position: 'relative',
            zIndex: 1,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center'
          }}
          variants={staggerContainer(0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
        >
          {/* Status Badge */}
          <motion.div variants={fadeUp} style={{ display: 'flex', justifyContent: 'center', marginBottom: 40 }}>
            <div style={{ 
              display: 'inline-flex', 
              alignItems: 'center', 
              gap: 10, 
              fontFamily: 'var(--font-mono)', 
              fontSize: '0.6rem', 
              color: 'var(--cyan)', 
              letterSpacing: '0.15em', 
              padding: '8px 20px', 
              background: 'rgba(34, 211, 238, 0.03)', 
              borderRadius: 'var(--r-pill)', 
              border: '1px solid rgba(34, 211, 238, 0.15)',
              boxShadow: '0 0 20px rgba(34, 211, 238, 0.05)'
            }}>
              <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--cyan)', boxShadow: '0 0 10px var(--cyan)' }} />
              ONBOARDING · 60 SECONDS
            </div>
          </motion.div>

          {/* Headline */}
          <motion.h2
            style={{ 
              fontFamily: 'var(--font-display)', 
              fontWeight: 800, 
              fontSize: '4.8rem', 
              lineHeight: 1.0, 
              marginBottom: 32, 
              letterSpacing: '-0.045em', 
              color: 'var(--white)' 
            }}
            variants={fadeUp}
          >
            Ready to initiate
            <br />
            <span style={{ 
              background: 'linear-gradient(to bottom, var(--white) 0%, var(--cyan) 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              display: 'inline-block',
              marginTop: 10
            }}>F.R.I.D.A.Y.?</span>
          </motion.h2>

          {/* Body */}
          <motion.p
            variants={fadeUp}
            style={{ 
              maxWidth: 520, 
              margin: '0 auto 56px', 
              fontSize: '1.15rem', 
              color: 'var(--white-muted)', 
              lineHeight: 1.6,
              fontWeight: 400
            }}
          >
            No credit card. No telemetry by default. Just a single sign-in and your cortex spins up — yours.
          </motion.p>

          {/* Buttons */}
          <motion.div variants={fadeUp} style={{ display: 'flex', gap: 20, justifyContent: 'center', flexWrap: 'wrap' }}>
            <motion.button
              id="cta-establish-link"
              className="btn"
              onClick={onConnect}
              disabled={loading}
              style={{ 
                padding: '20px 48px', 
                fontSize: '1.2rem', 
                background: 'var(--white)', 
                color: 'var(--black)', 
                fontWeight: 700, 
                border: 'none', 
                borderRadius: 'var(--r-pill)', 
                display: 'flex', 
                alignItems: 'center', 
                gap: 12,
                boxShadow: '0 20px 40px rgba(0,0,0,0.4), 0 0 20px rgba(255,255,255,0.1)'
              }}
              whileHover={{ scale: 1.05, boxShadow: '0 25px 50px rgba(0,0,0,0.5), 0 0 30px rgba(255,255,255,0.2)' }}
              whileTap={{ scale: 0.98 }}
            >
              {loading ? (
                <span className="spinner" style={{ borderTopColor: '#000', borderColor: 'rgba(0,0,0,0.15)' }} />
              ) : (
                <>
                  <span style={{ fontSize: '1.4rem', filter: 'drop-shadow(0 0 4px rgba(0,0,0,0.1))' }}>✨</span>
                  Try F.R.I.D.A.Y. free ↗
                </>
              )}
            </motion.button>
            
            <motion.button
              className="btn"
              style={{ 
                padding: '20px 44px', 
                fontSize: '1.1rem', 
                background: 'transparent', 
                color: 'var(--white-dim)', 
                border: '1px solid rgba(255,255,255,0.1)', 
                borderRadius: 'var(--r-lg)',
                fontWeight: 600
              }}
              whileHover={{ scale: 1.02, background: 'rgba(255,255,255,0.03)', borderColor: 'rgba(255,255,255,0.2)', color: 'var(--white)' }}
              whileTap={{ scale: 0.98 }}
            >
              Talk to sales
            </motion.button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

