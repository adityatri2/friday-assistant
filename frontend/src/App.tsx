import { useState, useEffect, useCallback } from 'react';
import Lenis from '@studio-freight/lenis';
import { motion, AnimatePresence } from 'framer-motion';

import './styles/globals.css';
import '@livekit/components-styles';


import Navbar from './components/layout/Navbar';
import CursorGlow from './components/CursorGlow';
import AmbientBackground from './components/AmbientBackground';
import HeroSection from './sections/HeroSection';
import FeaturesSection from './sections/FeaturesSection';
import HowItWorks from './sections/HowItWorks';
import CTASection from './sections/CTASection';
import FooterSection from './sections/FooterSection';
import SessionOverlay from './components/SessionOverlay';
import { API_BASE } from './lib/constants';

export default function App() {
  const [token,     setToken]     = useState('');
  const [connected, setConnected] = useState(false);
  const [loading,   setLoading]   = useState(false);
  const [error,     setError]     = useState('');

  /* ── Lenis cinematic scroll ── */
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.6,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    const raf = (time: number) => {
      lenis.raf(time);
      requestAnimationFrame(raf);
    };
    requestAnimationFrame(raf);
    return () => lenis.destroy();
  }, []);

  /* ── Cursor Glow is active, but we keep system cursor for better UX if requested ── */


  const connect = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const room = `FRIDAY-${Date.now()}`;
      const res  = await fetch(`${API_BASE}/token?room=${room}&identity=BOSS`);
      if (!res.ok) throw new Error(`Backend error ${res.status} — start the backend on :8000`);
      const data = await res.json();
      setToken(data.token);
      setConnected(true);
    } catch (e: any) {
      setError(e.message ?? 'Connection failed');
    } finally {
      setLoading(false);
    }
  }, []);

  const disconnect = useCallback(() => {
    setToken('');
    setConnected(false);
    setError('');
  }, []);

  return (
    <>
      {/* ── Layer 0: Base dark bg ── */}
      <div style={{ position: 'fixed', inset: 0, background: 'var(--black)', zIndex: 0, cursor: 'auto' }} />

      {/* ── Layer 1: Living ambient canvas (orbs + particles + grid + scan) ── */}
      <AmbientBackground />

      {/* ── Vignette (permanent depth overlay) ── */}
      <div className="vignette" />

      {/* ── Layer 3: Fixed glass navbar ── */}
      <Navbar
        connected={connected}
        loading={loading}
        onConnect={connect}
        onDisconnect={disconnect}
      />

      {/* ── Layer 4: Scrollable page content ── */}
      <AnimatePresence>
        {!connected && (
          <motion.main 
            key="main-content"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.95, filter: 'blur(10px)' }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            style={{ position: 'relative', zIndex: 10 }}
          >
            <HeroSection loading={loading} error={error} onConnect={connect} />
            
            <div style={{
              height: 160,
              background: 'linear-gradient(180deg, transparent 0%, rgba(34,211,238,0.025) 50%, transparent 100%)',
              pointerEvents: 'none',
            }} />

            <FeaturesSection />
            <HowItWorks />
            <CTASection loading={loading} onConnect={connect} />
            <FooterSection />
          </motion.main>
        )}
      </AnimatePresence>

      <CursorGlow />


      {/* ── Layer 5: Session overlay (voice call) ── */}
      <AnimatePresence>
        {connected && token && (
          <SessionOverlay key="session" token={token} onDisconnect={disconnect} />
        )}
      </AnimatePresence>
    </>
  );
}
