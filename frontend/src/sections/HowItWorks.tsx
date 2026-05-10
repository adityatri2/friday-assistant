import { motion } from 'framer-motion';
import { HOW_IT_WORKS } from '../lib/constants';
import { fadeUp, staggerContainer, slideLeft, slideRight } from '../lib/motion';

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="section" style={{ position: 'relative' }}>
      {/* Background accent */}
      <div style={{
        position: 'absolute',
        left: '50%', top: '50%',
        transform: 'translate(-50%, -50%)',
        width: 600, height: 600,
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(34,211,238,0.04) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div className="divider" style={{ marginBottom: 80 }} />

        {/* Header */}
        <motion.div
          style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 64, alignItems: 'start' }}
          variants={staggerContainer(0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
        >
          {/* Left: heading */}
          <div>
            <motion.p className="text-mono" variants={fadeUp} style={{ marginBottom: 16 }}>
              Architecture
            </motion.p>
            <motion.h2 className="text-heading" variants={fadeUp} style={{ marginBottom: 20 }}>
              How F.R.I.D.A.Y.
              <br />
              <span className="gradient-text">actually works.</span>
            </motion.h2>
            <motion.p className="text-subheading" variants={fadeUp} style={{ fontSize: '0.95rem' }}>
              Every voice interaction passes through a precisely orchestrated pipeline —
              designed for minimum latency and maximum reliability.
            </motion.p>

            {/* Stats */}
            <motion.div
              variants={staggerContainer(0.1, 0.3)}
              style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, marginTop: 48 }}
            >
              {[
                { val: '<200ms', label: 'End-to-end latency' },
                { val: '750+', label: 'Tokens per second' },
                { val: '98%', label: 'Transcription accuracy' },
                { val: '24/7', label: 'Neural Core uptime' },
              ].map(s => (
                <motion.div key={s.label} variants={fadeUp}>
                  <div style={{
                    fontFamily: 'var(--font-display)',
                    fontWeight: 800,
                    fontSize: '2.2rem',
                    color: 'var(--cyan)',
                    letterSpacing: '-0.03em',
                    lineHeight: 1,
                    marginBottom: 6,
                  }}>
                    {s.val}
                  </div>
                  <div style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.6rem',
                    color: 'var(--white-muted)',
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                  }}>
                    {s.label}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Right: timeline */}
          <motion.div variants={staggerContainer(0.12, 0.2)}>
            <div className="timeline">
              {HOW_IT_WORKS.map((item, i) => (
                <motion.div key={item.step} className="timeline-item" variants={slideRight}>
                  <div className="timeline-dot">{item.step}</div>
                  <div className="timeline-content">
                    <h3 style={{
                      fontFamily: 'var(--font-display)',
                      fontWeight: 700,
                      fontSize: '1rem',
                      marginBottom: 8,
                      color: 'var(--white)',
                    }}>
                      {item.title}
                    </h3>
                    <p style={{
                      fontSize: '0.85rem',
                      color: 'var(--white-muted)',
                      lineHeight: 1.65,
                    }}>
                      {item.body}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>

        <div className="divider" style={{ marginTop: 80 }} />
      </div>
    </section>
  );
}
