import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface VoiceOrbProps {
  state: 'idle' | 'listening' | 'thinking' | 'speaking';
  volume: number;
}

export const VoiceOrb: React.FC<VoiceOrbProps> = ({ state, volume }) => {
  return (
    <div className="relative flex items-center justify-center w-80 h-80">
      {/* Outer Glow Ring */}
      <motion.div
        className="absolute inset-0 rounded-full border border-cyan-500/20"
        animate={{
          scale: state === 'speaking' ? [1, 1.15, 1] : 1,
          opacity: [0.2, 0.5, 0.2],
          rotate: 360
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
      />

      {/* Reactive Pulse Layer */}
      <AnimatePresence>
        {(state === 'listening' || state === 'speaking') && (
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ 
              scale: 1 + (volume * 2), 
              opacity: 0.4,
              borderWidth: [1, 4, 1]
            }}
            exit={{ scale: 0.8, opacity: 0 }}
            className="absolute inset-4 rounded-full border-2 border-cyan-400/50 blur-sm"
          />
        )}
      </AnimatePresence>

      {/* Core AI Orb */}
      <motion.div
        className="relative w-40 h-40 rounded-full bg-gradient-to-tr from-cyan-600 via-blue-500 to-indigo-600 shadow-[0_0_60px_rgba(6,182,212,0.6)]"
        animate={{
          boxShadow: state === 'thinking' 
            ? ["0 0 20px rgba(6,182,212,0.4)", "0 0 80px rgba(6,182,212,0.8)", "0 0 20px rgba(6,182,212,0.4)"]
            : "0 0 30px rgba(6,182,212,0.5)"
        }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        {/* Internal Tech Detail */}
        <div className="absolute inset-4 rounded-full border border-white/10 flex items-center justify-center overflow-hidden">
           <motion.div 
             className="w-full h-1 bg-white/20 blur-md"
             animate={{ y: [-40, 40] }}
             transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
           />
        </div>
      </motion.div>

      {/* State Label */}
      <motion.div 
        className="absolute -bottom-12 font-mono text-xs tracking-[0.4em] text-cyan-400 uppercase"
        animate={{ opacity: [0.4, 1, 0.4] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        {state}
      </motion.div>
    </div>
  );
};
