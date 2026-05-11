import { motion } from 'framer-motion';
import { FEATURES } from '../lib/constants';
import { fadeUp, staggerContainer, scaleIn } from '../lib/motion';

function ReasoningGrid() {
  return (
    <div style={{ marginTop: 'auto', paddingTop: 40, display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 12 }}>
      {Array.from({ length: 21 }).map((_, i) => (
        <motion.div
          key={i}
          style={{ height: 18, borderRadius: 4, background: 'rgba(34, 211, 238, 0.05)', border: '1px solid rgba(255,255,255,0.03)' }}
          animate={{
            background: [
              'rgba(34, 211, 238, 0.05)',
              'rgba(34, 211, 238, 0.5)',
              'rgba(34, 211, 238, 0.05)',
            ],
            boxShadow: [
              '0 0 0px rgba(34, 211, 238, 0)',
              '0 0 15px rgba(34, 211, 238, 0.4)',
              '0 0 0px rgba(34, 211, 238, 0)',
            ],
          }}
          transition={{
            duration: 2.5,
            repeat: Infinity,
            delay: (i % 7) * 0.2 + (Math.floor(i / 7) * 0.5),
            ease: "easeInOut"
          }}
        />
      ))}
    </div>
  );
}

function MeshRadar() {
  const radius = 110;
  return (
    <div style={{ marginTop: 'auto', paddingTop: 40, display: 'flex', justifyContent: 'center', alignItems: 'center', position: 'relative', height: 280 }}>
       {/* Outer dashed circle */}
       <motion.div 
         style={{ width: 260, height: 260, borderRadius: '50%', border: '1px dashed rgba(255, 255, 255, 0.05)', position: 'absolute', top: '50%', left: '50%', marginTop: -130, marginLeft: -130 }}
         animate={{ rotate: 360 }}
         transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
       />
       {/* Inner dashed circle */}
       <motion.div 
         style={{ width: radius * 2, height: radius * 2, borderRadius: '50%', border: '1px dashed rgba(255, 255, 255, 0.08)', position: 'absolute', top: '50%', left: '50%', marginTop: -radius, marginLeft: -radius }}
         animate={{ rotate: -360 }}
         transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
       />
       
       {/* Connection lines */}
       {[0, 60, 120, 180, 240, 300].map(deg => (
          <motion.div 
            key={`line-${deg}`} 
            style={{ position: 'absolute', width: 1.5, height: radius, background: 'linear-gradient(to top, rgba(34, 211, 238, 0.8), transparent)', transformOrigin: 'bottom', bottom: '50%' }}
            initial={{ transform: `rotate(${deg}deg)` }}
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{ duration: 4, repeat: Infinity, delay: deg / 100, ease: "easeInOut" }}
          />
       ))}

       {/* Outer hollow nodes */}
       {[0, 60, 120, 180, 240, 300].map(deg => {
          // Calculate x, y for the dots. transformOrigin rotates around the center, so we can just use rotate and translateY
          return (
            <motion.div 
              key={deg} 
              style={{ position: 'absolute', width: 12, height: 12, borderRadius: '50%', background: 'transparent', border: '1.5px solid var(--cyan)', zIndex: 3, top: '50%', left: '50%', marginLeft: -6, marginTop: -6 }}
              animate={{ 
                boxShadow: ['0 0 0px rgba(34, 211, 238, 0)', '0 0 10px rgba(34, 211, 238, 0.5)', '0 0 0px rgba(34, 211, 238, 0)']
              }}
              transition={{ 
                duration: 3, 
                repeat: Infinity, 
                delay: deg / 100,
                ease: "easeInOut"
              }}
              initial={{ transform: `rotate(${deg}deg) translateY(-${radius}px)` }}
            />
          )
       })}

       {/* Center glowing core */}
       <motion.div 
         style={{ position: 'absolute', width: 16, height: 16, borderRadius: '50%', background: 'var(--cyan)', boxShadow: '0 0 20px 4px rgba(34, 211, 238, 0.4), 0 0 40px 8px rgba(34, 211, 238, 0.2)', zIndex: 4, top: '50%', left: '50%', marginTop: -8, marginLeft: -8 }}
         animate={{ scale: [1, 1.15, 1], opacity: [0.8, 1, 0.8] }}
         transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
       />
    </div>
  );
}

export default function FeaturesSection() {
  return (
    <section id="features" className="section">
      <div className="container">
        {/* Header */}
        <motion.div
          style={{ textAlign: 'center', marginBottom: 80 }}
          variants={staggerContainer(0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          <motion.h2 className="text-heading gradient-text-subtle" variants={fadeUp}>
            Deep Reasoning.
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
          {/* Row 1: 8 + 4 */}
          <motion.div className="bento-cell bento-cell-lg" variants={scaleIn} style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontFamily: 'var(--font-mono)', fontSize: '0.6rem', color: 'var(--white-muted)', border: '1px solid var(--border)', padding: '4px 10px', borderRadius: 'var(--r-pill)', marginBottom: 24, alignSelf: 'flex-start' }}>
               <span style={{ color: 'var(--cyan)' }}>⬡</span> DEEP REASONING
            </div>
            <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '2.2rem', marginBottom: 8, color: 'var(--white)' }}>{FEATURES[0].title}</h3>
            <h4 style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '1.4rem', color: 'var(--white-muted)', marginBottom: 20 }}>{FEATURES[0].subtitle}</h4>
            <p style={{ fontSize: '0.95rem', color: 'var(--white-dim)', lineHeight: 1.6, maxWidth: 460 }}>{FEATURES[0].body}</p>
            
            <ReasoningGrid />
          </motion.div>

          <motion.div className="bento-cell bento-cell-sm" variants={scaleIn} style={{ display: 'flex', flexDirection: 'column' }}>
             <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontFamily: 'var(--font-mono)', fontSize: '0.6rem', color: 'var(--white-muted)', border: '1px solid var(--border)', padding: '4px 10px', borderRadius: 'var(--r-pill)', marginBottom: 24, alignSelf: 'flex-start' }}>
               <span style={{ color: 'var(--cyan)' }}>△</span> AGENT MESH
            </div>
            <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.8rem', marginBottom: 4, color: 'var(--white)' }}>{FEATURES[1].title}</h3>
            <h4 style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '1.3rem', color: 'var(--white-muted)', marginBottom: 16 }}>{FEATURES[1].subtitle}</h4>
            <p style={{ fontSize: '0.9rem', color: 'var(--white-dim)', lineHeight: 1.6 }}>{FEATURES[1].body}</p>
            
            <MeshRadar />
          </motion.div>

          {/* Row 2: 4 + 4 + 4 */}
          {FEATURES.slice(2, 5).map((f, i) => (
             <motion.div key={i} className="bento-cell bento-cell-sm" variants={scaleIn}>
               <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontFamily: 'var(--font-mono)', fontSize: '0.55rem', color: 'var(--cyan)', letterSpacing: '0.1em', marginBottom: 16 }}>
                 {f.icon} {['WORKFLOWS', 'SUB-SECOND', 'SOVEREIGN'][i]}
               </div>
               <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.2rem', marginBottom: 12, color: 'var(--white)' }}>{f.title}</h3>
               <p style={{ fontSize: '0.9rem', color: 'var(--white-muted)', lineHeight: 1.6 }}>{f.body}</p>
             </motion.div>
          ))}

          {/* Row 3: 12 */}
          <motion.div className="bento-cell bento-cell-xl" variants={scaleIn} style={{ display: 'flex', gap: 48, alignItems: 'center', flexWrap: 'wrap' }}>
             <div style={{ flex: 1, minWidth: 300 }}>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontFamily: 'var(--font-mono)', fontSize: '0.55rem', color: 'var(--cyan)', letterSpacing: '0.1em', marginBottom: 16 }}>
                  {FEATURES[5].icon} OPEN API
                </div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.6rem', marginBottom: 12, color: 'var(--white)' }}>{FEATURES[5].title}</h3>
                <p style={{ fontSize: '1rem', color: 'var(--white-muted)', lineHeight: 1.6, maxWidth: 500 }}>{FEATURES[5].body}</p>
             </div>
             <div style={{ flex: 1, minWidth: 300 }}>
                 <div style={{ background: 'rgba(0,0,0,0.3)', border: '1px solid var(--border)', borderRadius: 'var(--r-md)', padding: '20px 24px', fontFamily: 'var(--font-mono)', fontSize: '0.85rem', color: 'var(--white)', lineHeight: 1.8 }}>
                    <span style={{ color: '#ec4899' }}>import</span> {'{'} Friday {'}'} <span style={{ color: '#ec4899' }}>from</span> <span style={{ color: '#a78bfa' }}>"@friday/core"</span><br/>
                    <span style={{ color: '#ec4899' }}>const</span> ai = <span style={{ color: '#ec4899' }}>new</span> Friday(process.env.KEY)<br/>
                    <span style={{ color: '#ec4899' }}>const</span> r = <span style={{ color: '#ec4899' }}>await</span> ai.think(<span style={{ color: '#a78bfa' }}>"build it"</span>)<br/>
                    <span style={{ color: 'var(--cyan)' }}>✔ shipped 47 files in 1.2s</span>
                 </div>
             </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
