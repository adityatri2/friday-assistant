import React, { useState, useEffect } from 'react';

export const Diagnostics: React.FC = () => {
  const [latency, setLatency] = useState(24);
  const [fps, setFps] = useState(60);

  useEffect(() => {
    const interval = setInterval(() => {
      setLatency(prev => Math.floor(20 + Math.random() * 15));
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="absolute top-24 left-8 flex flex-col gap-2 font-mono text-[9px] uppercase tracking-wider text-white/30">
      <div className="flex items-center gap-2">
        <div className="w-1 h-1 rounded-full bg-green-500 shadow-[0_0_5px_rgba(34,197,94,0.5)]" />
        <span>UPLINK: SECURE (1024kbps)</span>
      </div>
      <div className="flex items-center gap-2">
        <div className={`w-1 h-1 rounded-full ${latency > 35 ? 'bg-yellow-500' : 'bg-cyan-500'}`} />
        <span>LATENCY: {latency}ms</span>
      </div>
      <div className="flex items-center gap-2">
        <div className="w-1 h-1 rounded-full bg-cyan-500" />
        <span>RENDER: {fps} FPS</span>
      </div>
    </div>
  );
};
