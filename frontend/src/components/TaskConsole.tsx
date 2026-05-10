import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal } from 'lucide-react';

interface TaskEvent {
  id: string;
  type: string;
  message: string;
  status: 'pending' | 'success' | 'error';
}

interface TaskConsoleProps {
  events: TaskEvent[];
}

export const TaskConsole: React.FC<TaskConsoleProps> = ({ events }) => {
  return (
    <div className="absolute top-24 right-8 w-64 glass-panel p-4 rounded-xl border border-white/5 overflow-hidden">
      <div className="flex items-center gap-2 mb-3 border-b border-white/10 pb-2">
        <Terminal size={14} className="text-cyan-400" />
        <span className="text-[10px] uppercase tracking-widest font-bold text-white/60">Execution Log</span>
      </div>
      
      <div className="flex flex-col gap-2 max-h-48 overflow-y-auto scrollbar-hide">
        <AnimatePresence initial={false}>
          {events.map((event) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, height: 0 }}
              className="flex flex-col"
            >
              <div className="flex justify-between items-center">
                <span className="text-[9px] font-mono text-cyan-400/80">{event.type}</span>
                <div className={`w-1 h-1 rounded-full ${event.status === 'success' ? 'bg-green-500' : 'bg-yellow-500'}`} />
              </div>
              <div className="text-[10px] text-white/50 font-mono truncate">{event.message}</div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
};
