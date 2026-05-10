import { motion } from 'framer-motion';
import { FEATURES } from '../lib/constants';
import { fadeUp, staggerContainer, scaleIn } from '../lib/motion';

const GRID_COLORS: Record<string, string> = {
  sm: 'span 4',
  md: 'span 6',
  lg: 'span 8',
};

export default function FeaturesSection() {
  return (
    <section id="features" className="section">
      <div className="container">
        {/* Header */}
        <motion.div
          style={{ textAlign: 'center', marginBottom: 64 }}
          variants={staggerContainer(0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          <motion.p className="text-mono" variants={fadeUp} style={{ marginBottom: 16 }}>
            Capabilities
          </motion.p>
          <motion.h2 className="text-heading gradient-text-subtle" variants={fadeUp}>
            Built different.
            <br />
            Built for real use.
          </motion.h2>
        </motion.div>

        {/* Bento grid */}
        <motion.div
          className="bento-grid"
          variants={staggerContainer(0.08)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
        >
          {/* Row 1: 3 equal cells */}
          {FEATURES.slice(0, 3).map((f, i) => (
            <motion.div
              key={f.title}
              className="bento-cell bento-cell-sm"
              variants={scaleIn}
              whileHover={{ backgroundColor: 'rgba(255,255,255,0.05)' }}
            >
              <div style={{
                width: 44, height: 44,
                borderRadius: 'var(--r-md)',
                background: 'var(--cyan-100)',
                border: '1px solid var(--border-cyan)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '1.3rem',
                marginBottom: 24,
              }}>
                {f.icon}
              </div>
              <h3 style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 700,
                fontSize: '1.05rem',
                marginBottom: 10,
                color: 'var(--white)',
              }}>
                {f.title}
              </h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--white-muted)', lineHeight: 1.65 }}>
                {f.body}
              </p>

              {/* Decorative corner accent */}
              <div style={{
                position: 'absolute', top: 20, right: 20,
                width: 20, height: 20,
                borderTop: '1px solid var(--border-cyan)',
                borderRight: '1px solid var(--border-cyan)',
                opacity: 0.5,
              }} />
            </motion.div>
          ))}

          {/* Row 2: 8+4 */}
          {/* Featured large cell */}
          <motion.div
            className="bento-cell bento-cell-lg"
            variants={scaleIn}
            style={{
              background: 'linear-gradient(135deg, rgba(34,211,238,0.06) 0%, var(--black-soft) 60%)',
              borderLeft: '2px solid var(--cyan)',
            }}
          >
            <div style={{ display: 'flex', gap: 32, alignItems: 'flex-start' }}>
              <div style={{ flex: 1 }}>
                <div style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                  background: 'var(--cyan-100)',
                  border: '1px solid var(--border-cyan)',
                  borderRadius: 'var(--r-pill)',
                  padding: '4px 12px',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.58rem',
                  color: 'var(--cyan)',
                  letterSpacing: '0.18em',
                  marginBottom: 20,
                }}>
                  <span style={{ width: 5, height: 5, borderRadius: '50%', background: 'var(--cyan)' }} />
                  FEATURED
                </div>
                <h3 style={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 800,
                  fontSize: '1.8rem',
                  marginBottom: 16,
                  letterSpacing: '-0.02em',
                }}>
                  {FEATURES[3].title}
                </h3>
                <p style={{ color: 'var(--white-muted)', lineHeight: 1.7, maxWidth: 380 }}>
                  {FEATURES[3].body}
                </p>
              </div>
              <div style={{ fontSize: '4rem', opacity: 0.6 }}>{FEATURES[3].icon}</div>
            </div>

            {/* Fake terminal snippet */}
            <div style={{
              marginTop: 32,
              background: 'rgba(0,0,0,0.5)',
              borderRadius: 'var(--r-md)',
              padding: '14px 18px',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.68rem',
              color: 'var(--white-muted)',
              border: '1px solid var(--border)',
              lineHeight: 1.8,
            }}>
              <span style={{ color: '#4ade80' }}>BOSS</span>
              {' '}<span style={{ color: 'var(--white-muted)' }}>→</span>{' '}
              <span style={{ color: 'var(--white)' }}>"Open YouTube and play lofi music"</span>
              <br />
              <span style={{ color: 'var(--cyan)' }}>FRIDAY</span>
              {' '}<span style={{ color: 'var(--white-muted)' }}>→</span>{' '}
              <span style={{ color: 'var(--white)' }}>"Opening YouTube... searching for lofi music..."</span>
            </div>
          </motion.div>

          <motion.div
            className="bento-cell bento-cell-sm"
            variants={scaleIn}
          >
            <div style={{ fontSize: '2.5rem', marginBottom: 20 }}>{FEATURES[4].icon}</div>
            <h3 style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 700,
              fontSize: '1.05rem',
              marginBottom: 10,
            }}>
              {FEATURES[4].title}
            </h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--white-muted)', lineHeight: 1.65 }}>
              {FEATURES[4].body}
            </p>

            {/* Encryption visual */}
            <div style={{
              marginTop: 24,
              display: 'flex',
              gap: 4,
              flexWrap: 'wrap',
            }}>
              {Array.from({ length: 24 }).map((_, i) => (
                <div key={i} style={{
                  width: 6, height: 6,
                  borderRadius: 1,
                  background: i < 18 ? 'var(--cyan)' : 'var(--border)',
                  opacity: i < 18 ? 0.3 + Math.random() * 0.7 : 0.2,
                }} />
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
