import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import {
  LiveKitRoom,
  RoomAudioRenderer,
  VoiceAssistantControlBar,
  BarVisualizer,
  useVoiceAssistant,
} from '@livekit/components-react';
import { SERVER_URL } from '../lib/constants';

/* ── Telemetry (floating, breathing) ── */
function Telemetry() {
  const [vals, setVals] = useState([0, 0, 0, 0]);
  useEffect(() => {
    const t = setTimeout(() => setVals([94, 78, 88, 97]), 400);
    return () => clearTimeout(t);
  }, []);

  const rows = [
    { label: 'Reasoning',    val: vals[0] },
    { label: 'Memory',       val: vals[1] },
    { label: 'Tool Fluency', val: vals[2] },
    { label: 'Latency',      val: vals[3] },
  ];

  return (
    <motion.div
      className="telemetry glass-cyan"
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.6, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* Floating y-axis */}
      <motion.div
        animate={{ y: [0, -5, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <div className="tel-header">
          <motion.span
            style={{ width: 5, height: 5, borderRadius: '50%', background: 'var(--cyan)', display: 'inline-block', boxShadow: '0 0 6px var(--cyan)' }}
            animate={{ opacity: [1, 0.3, 1], boxShadow: ['0 0 6px var(--cyan)', '0 0 2px var(--cyan)', '0 0 6px var(--cyan)'] }}
            transition={{ duration: 1.8, repeat: Infinity }}
          />
          Cortex Telemetry
        </div>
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
    </motion.div>
  );
}

/* ── Agent orb + voice state ── */
function AgentOrb({ onDisconnect }: { onDisconnect: () => void }) {
  const { state } = useVoiceAssistant();
  const speaking  = state === 'speaking';
  const listening = state === 'listening';

  const labels: Record<string, string> = {
    connecting:   'Establishing Link...',
    initializing: 'Initializing Core...',
    listening:    'Listening',
    thinking:     'Processing...',
    speaking:     'Responding',
    idle:         'Standing By',
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 28 }}>
      {/* Status pill */}
      <motion.div
        className="status-pill"
        animate={{ y: [0, -4, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      >
        <div className="status-dot" />
        <span className="text-mono text-mono-cyan">Session Active · Neural Link Established</span>
      </motion.div>

      {/* Orb */}
      <motion.div
        animate={speaking ? {
          boxShadow: [
            '0 0 40px rgba(34,211,238,0.3), 0 0 80px rgba(34,211,238,0.1)',
            '0 0 80px rgba(34,211,238,0.6), 0 0 160px rgba(34,211,238,0.25)',
            '0 0 40px rgba(34,211,238,0.3), 0 0 80px rgba(34,211,238,0.1)',
          ],
        } : {}}
        transition={{ duration: 0.7, repeat: Infinity, ease: 'easeInOut' }}
        className={`session-orb ${speaking ? 'speaking' : ''}`}
      >
        <BarVisualizer style={{ width: '100%', height: '100%' }} barCount={32} />
        <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', pointerEvents: 'none' }}>
          <motion.svg
            width="34" height="34" viewBox="0 0 24 24" fill="none"
            animate={{ filter: listening
              ? ['drop-shadow(0 0 6px #4ade80)', 'drop-shadow(0 0 14px #4ade80)', 'drop-shadow(0 0 6px #4ade80)']
              : ['drop-shadow(0 0 6px #22d3ee)', 'drop-shadow(0 0 14px #22d3ee)', 'drop-shadow(0 0 6px #22d3ee)']
            }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            style={{ color: listening ? '#4ade80' : 'var(--cyan)' }}
          >
            <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" fill="currentColor"/>
            <path d="M19 10v2a7 7 0 0 1-14 0v-2" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            <line x1="12" y1="19" x2="12" y2="23" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            <line x1="8"  y1="23" x2="16" y2="23" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          </motion.svg>
        </div>
      </motion.div>

      {/* State label */}
      <motion.div
        className={`session-state ${['listening','thinking','speaking'].includes(state ?? '') ? state : ''}`}
        key={state}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        {labels[state ?? ''] ?? 'Standing By'}
      </motion.div>

      <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6rem', color: 'rgba(255,255,255,0.2)', letterSpacing: '0.15em', textTransform: 'uppercase' }}>
        Speak naturally — F.R.I.D.A.Y. is listening
      </p>

      {/* Controls */}
      <div className="session-controls-bar">
        <VoiceAssistantControlBar />
        <button className="btn-end-session" onClick={onDisconnect}>End Session</button>
      </div>

      <RoomAudioRenderer />
    </div>
  );
}

/* ── Session Overlay ── */
export default function SessionOverlay({ token, onDisconnect }: { token: string; onDisconnect: () => void }) {
  return (
    <AnimatePresence>
      <motion.div
        className="session-overlay"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.6 }}
      >
        {/* Animated ambient behind orb */}
        <motion.div
          style={{
            position: 'absolute', top: '50%', left: '50%',
            transform: 'translate(-50%, -50%)',
            width: 700, height: 700, borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(34,211,238,0.07) 0%, transparent 65%)',
            pointerEvents: 'none',
          }}
          animate={{ scale: [1, 1.08, 1], opacity: [0.7, 1, 0.7] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        />

        <LiveKitRoom
          serverUrl={SERVER_URL}
          token={token}
          connect={true}
          audio={true}
          onDisconnected={onDisconnect}
          style={{ width: '100%', display: 'contents' }}
        >
          <AgentOrb onDisconnect={onDisconnect} />
        </LiveKitRoom>

        <Telemetry />
      </motion.div>
    </AnimatePresence>
  );
}
