import { Activity, Shield, Cpu, Wifi } from 'lucide-react';
import { TaskConsole } from './TaskConsole';
import { Diagnostics } from './Diagnostics';

interface HUDLayoutProps {
  children: React.ReactNode;
  transcript: string;
  events?: any[];
}

export const HUDLayout: React.FC<HUDLayoutProps> = ({ children, transcript, events = [] }) => {
  return (
    <div className="relative h-screen w-screen bg-[#020203] text-cyan-50 font-sans overflow-hidden">
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,210,255,0.05)_0%,transparent_70%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,210,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(0,210,255,0.02)_1px,transparent_1px)] bg-[size:50px_50px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_80%)]" />

      {/* Top Bar: System Status */}
      <div className="absolute top-0 left-0 w-full p-6 flex justify-between items-start z-20">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2 text-cyan-400">
            <Shield size={16} />
            <span className="text-xs font-bold tracking-widest uppercase">FRIDAY PROTOCOL v1.0.4</span>
          </div>
          <span className="text-[10px] text-white/30 font-mono">SECURE_LINK: ESTABLISHED</span>
        </div>
        
        <div className="flex gap-6">
          <Stat icon={<Cpu size={14}/>} label="CORE" value="14%" color="text-cyan-400" />
          <Stat icon={<Activity size={14}/>} label="BIOMETRIC" value="NOMINAL" color="text-green-400" />
          <Stat icon={<Wifi size={14}/>} label="LATENCY" value="24ms" color="text-cyan-400" />
        </div>
      </div>

      {/* Task Console: Side Panel */}
      <TaskConsole events={events} />
      <Diagnostics />

      {/* Central Interactive Area */}
      <main className="relative z-10 h-full flex flex-col items-center justify-center p-12">
        {children}

        {/* Live Transcript Panel */}
        <div className="mt-16 w-full max-w-2xl glass-panel p-6 rounded-2xl border border-white/5 bg-white/5 backdrop-blur-xl">
          <div className="flex items-center gap-2 mb-4">
             <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
             <span className="text-[10px] uppercase tracking-widest text-white/40 font-bold">Live Stream Output</span>
          </div>
          <p className="text-xl font-medium text-white/90 leading-relaxed min-h-[4rem]">
            {transcript || "Awaiting command, Boss..."}
          </p>
        </div>
      </main>

      {/* Decorative Bottom Accents */}
      <div className="absolute bottom-6 left-12 right-12 flex justify-between opacity-20 pointer-events-none">
        <div className="w-32 h-[1px] bg-cyan-500" />
        <div className="w-32 h-[1px] bg-cyan-500" />
      </div>
    </div>
  );
};

const Stat = ({ icon, label, value, color }: any) => (
  <div className="flex flex-col items-end gap-1">
    <div className="flex items-center gap-2 text-white/40 text-[9px] font-bold tracking-tighter uppercase">
      {icon} {label}
    </div>
    <div className={`text-xs font-mono font-bold ${color}`}>{value}</div>
  </div>
);
