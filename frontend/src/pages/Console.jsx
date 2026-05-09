import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';

const Console = () => {
  const [logs, setLogs] = useState([]);

  const fetchLogs = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/logs');
      setLogs(res.data);
    } catch (err) {
      console.error("Failed to fetch logs", err);
    }
  };

  useEffect(() => {
    fetchLogs();
    const interval = setInterval(fetchLogs, 2000);
    return () => clearInterval(interval);
  }, []);
  
  return (
    <div className="fixed inset-0 bg-black z-[100] flex flex-col font-mono text-[#00ff88] p-4 lg:p-10">
      <div className="flex justify-between items-center border-b border-[#00ff88]/30 pb-4 mb-6">
        <h1 className="text-2xl font-black uppercase tracking-widest">🧠 LIVE DATA FEED</h1>
        <div className="flex gap-4">
            <span className="animate-pulse">● LIVE</span>
            <button onClick={() => window.history.back()} className="text-white hover:text-red-400">CLOSE [X]</button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto space-y-4 pr-4 custom-scrollbar">
        <AnimatePresence initial={false}>
          {logs.map((log) => (
            <motion.div
              key={log.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className={`p-4 rounded-lg border leading-relaxed whitespace-pre-wrap ${
                  log.level === 'critical' ? 'bg-red-500/10 border-red-500/30 text-red-400' : 
                  log.level === 'warning' ? 'bg-yellow-500/10 border-yellow-500/30 text-yellow-400' :
                  'bg-[#00ff88]/5 border-[#00ff88]/20'
              }`}
            >
              <span className="opacity-50 text-xs text-white mr-3">[{log.time}]</span>
              {log.message}
            </motion.div>
          ))}
        </AnimatePresence>
        
        {logs.length === 0 && (
            <div className="h-full flex items-center justify-center opacity-30 italic">
                Waiting for new data...
            </div>
        )}
      </div>

      <style jsx>{`
        .custom-scrollbar::-webkit-scrollbar { width: 6px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: rgba(0,0,0,0.1); }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #00ff8866; border-radius: 10px; }
      `}</style>
    </div>
  );
};

export default Console;
