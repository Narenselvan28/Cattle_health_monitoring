import React from 'react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';

/**
 * MATLAB-STYLE ANALYTICAL MODAL
 * High-precision diagnostics for AI Trends
 */
const GraphModal = ({ isOpen, onClose, data, title, color = "#00f2ff" }) => {
  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/95 backdrop-blur-2xl transition-all duration-300 animate-in fade-in"
      onClick={onClose}
    >
      {/* Container */}
      <div 
        className="w-[92vw] h-[85vh] bg-[#050505] border border-white/10 rounded-3xl p-8 flex flex-col shadow-[0_0_100px_rgba(0,242,255,0.05)] overflow-hidden"
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex justify-between items-start mb-8">
          <div>
            <div className="flex items-center gap-3 mb-1">
              <div className="w-3 h-3 bg-cyan-500 rounded-full animate-pulse" />
              <h2 className="text-white text-3xl font-black tracking-tighter uppercase italic">{title}</h2>
            </div>
            <p className="text-cyan-500/50 text-[10px] font-mono tracking-[0.3em] uppercase">
              MATLAB Engine V2.4 | High-Precision Temporal Analysis | Node: COW_001
            </p>
          </div>
          <button 
            onClick={onClose}
            className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-white hover:bg-white/10 transition-all text-xl"
          >
            ✕
          </button>
        </div>

        {/* Analytic View */}
        <div className="flex-1 w-full bg-black rounded-xl border border-white/5 relative overflow-hidden">
          {/* Subtle Grid Background */}
          <div className="absolute inset-0 opacity-20 pointer-events-none" 
               style={{ 
                 backgroundImage: 'radial-gradient(circle, #333 1px, transparent 1px)', 
                 backgroundSize: '30px 30px' 
               }} 
          />

          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data} margin={{ top: 40, right: 40, left: 20, bottom: 40 }}>
              <CartesianGrid 
                strokeDasharray="0" 
                stroke="rgba(255,255,255,0.05)" 
                vertical={true} 
                horizontal={true} 
              />
              <XAxis 
                dataKey="time" 
                stroke="rgba(255,255,255,0.2)" 
                fontSize={10} 
                tick={{ fill: '#444', fontFamily: 'monospace' }}
                axisLine={{ stroke: 'rgba(255,255,255,0.1)' }}
              />
              <YAxis 
                stroke="rgba(255,255,255,0.2)" 
                fontSize={10} 
                tick={{ fill: '#444', fontFamily: 'monospace' }}
                domain={['auto', 'auto']}
                axisLine={{ stroke: 'rgba(255,255,255,0.1)' }}
                tickFormatter={(val) => val.toFixed(3)}
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#000', 
                  border: '1px solid #222', 
                  borderRadius: '0px', 
                  color: '#fff', 
                  fontFamily: 'monospace',
                  fontSize: '11px'
                }}
                itemStyle={{ color: color }}
                cursor={{ stroke: color, strokeWidth: 1, strokeDasharray: '3 3' }}
                formatter={(value) => [value.toFixed(3), 'Value']}
              />
              <Line 
                type="monotone" 
                dataKey="val" 
                stroke={color} 
                strokeWidth={2} 
                dot={{ fill: color, r: 2, strokeWidth: 0 }}
                activeDot={{ r: 5, fill: '#fff', stroke: color, strokeWidth: 2 }}
                animationDuration={0} // MATLAB style immediate update
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Footer Metrics - MATLAB Inspired */}
        <div className="mt-8 grid grid-cols-5 gap-4">
           <div className="bg-white/5 p-4 rounded-xl border border-white/5">
              <span className="block text-[8px] text-gray-500 uppercase font-black mb-1">Max Amplitude</span>
              <span className="text-white font-mono text-lg">{Math.max(...data.map(d => d.val)).toFixed(3)}</span>
           </div>
           <div className="bg-white/5 p-4 rounded-xl border border-white/5">
              <span className="block text-[8px] text-gray-500 uppercase font-black mb-1">Mean Val</span>
              <span className="text-white font-mono text-lg">{(data.reduce((a, b) => a + b.val, 0) / data.length).toFixed(3)}</span>
           </div>
           <div className="bg-white/5 p-4 rounded-xl border border-white/5">
              <span className="block text-[8px] text-gray-500 uppercase font-black mb-1">Samples</span>
              <span className="text-white font-mono text-lg">{data.length}</span>
           </div>
           <div className="bg-white/5 p-4 rounded-xl border border-white/5">
              <span className="block text-[8px] text-gray-500 uppercase font-black mb-1">Delta Index</span>
              <span className="text-cyan-500 font-mono text-lg">σ:0.012</span>
           </div>
           <div className="bg-white/5 p-4 rounded-xl border border-white/5 flex flex-col justify-center">
              <div className="flex items-center gap-2">
                 <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                 <span className="text-[10px] text-green-500 font-mono font-bold uppercase">Streaming live</span>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default GraphModal;
