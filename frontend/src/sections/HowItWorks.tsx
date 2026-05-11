import { motion } from 'framer-motion';
import { HOW_IT_WORKS } from '../lib/constants';
import { fadeUp, staggerContainer, slideRight } from '../lib/motion';

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="section" style={{ position: 'relative' }}>
      <div className="container" style={{ position: 'relative', zIndex: 1, paddingTop: 40 }}>
        {/* Header */}
        <motion.div
          style={{ marginBottom: 120 }}
          variants={staggerContainer(0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
        >
          <motion.div variants={fadeUp} style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24 }}>
            <div style={{ height: 1, width: 40, background: 'var(--cyan)' }} />
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: 'var(--cyan)', letterSpacing: '0.15em' }}>
              PROCESS · 03 PHASES
            </span>
          </motion.div>
          <motion.h2 className="text-display" variants={fadeUp} style={{ lineHeight: 1.1 }}>
            From silence <br />
            <span style={{ color: 'var(--white-muted)' }}>to signal.</span>
          </motion.h2>
        </motion.div>

        {/* Content Grid */}
        <div style={{ position: 'relative' }}>
          {/* Vertical Line */}
          <div style={{ position: 'absolute', left: 24, top: 0, bottom: 0, width: 1, background: 'var(--border-soft)' }} />

          <motion.div
            style={{ display: 'flex', flexDirection: 'column', gap: 100 }}
            variants={staggerContainer(0.1)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
          >
            {HOW_IT_WORKS.map((item, i) => (
              <motion.div key={item.step} variants={slideRight} style={{ display: 'flex', gap: 120, position: 'relative' }}>
                {/* Left side: Timeline step marker */}
                <div style={{ width: 200, display: 'flex', alignItems: 'flex-start', gap: 24, flexShrink: 0 }}>
                   <div style={{ width: 48, height: 48, borderRadius: '50%', background: 'var(--black)', border: '1px solid var(--border-cyan)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 2, position: 'relative', marginTop: -8 }}>
                      <div style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--cyan)', boxShadow: '0 0 12px var(--cyan)' }} />
                   </div>
                   <div style={{ paddingTop: 4 }}>
                      <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6rem', color: 'var(--cyan)', letterSpacing: '0.15em', marginBottom: 8 }}>
                        PHASE / {item.step}
                      </div>
                      <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.4rem' }}>
                        {['Connect', 'Compose', 'Compound'][i]}
                      </div>
                   </div>
                </div>

                {/* Right side: Content */}
                <div style={{ flex: 1, paddingTop: 4 }}>
                  <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '2.2rem', marginBottom: 20, color: 'var(--white)' }}>
                    {item.title}
                  </h3>
                  <p style={{ fontSize: '1.05rem', color: 'var(--white-muted)', lineHeight: 1.7, maxWidth: 600 }}>
                    {item.body}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
