import React, { useState, useRef } from 'react';
import { 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';
import GraphModal from './GraphModal';

/**
 * PROFESSIONAL TREND GRAPH
 * Minimalist Design for AI Expert View
 * Added: Fluctuation Filter & MATLAB Modal Zoom
 */
const TrendGraph = ({ history, title, color = "#6366f1" }) => {
  const [modalOpen, setModalOpen] = useState(false);
  const lastAcceptedValue = useRef(null);
  
  // LOGIC RULE: Filter noise & Fluctuations (< 0.01)
  const chartData = (history || []).reduce((acc, h, i) => {
    const rawVal = h.bodyTemp;
    const roundedVal = Number(rawVal.toFixed(3));
    const time = new Date(h.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });

    if (lastAcceptedValue.current === null) {
      lastAcceptedValue.current = roundedVal;
      acc.push({ time, val: roundedVal });
    } else {
      const diff = Math.abs(roundedVal - lastAcceptedValue.current);
      if (diff >= 0.01) {
        lastAcceptedValue.current = roundedVal;
        acc.push({ time, val: roundedVal });
      } else {
        // Carry forward previous point if difference is too small to avoid jitter
        acc.push({ time, val: lastAcceptedValue.current });
      }
    }
    return acc;
  }, []);

  return (
    <>
      <div 
        onClick={() => setModalOpen(true)}
        className="bg-white/5 border border-white/10 rounded-[2.5rem] p-10 backdrop-blur-2xl shadow-xl transition-all hover:border-white/20 hover:scale-[1.01] cursor-zoom-in h-full flex flex-col group"
      >
        <div className="flex justify-between items-center mb-8">
            <div>
              <h3 className="text-gray-400 font-black uppercase tracking-[0.3em] text-[10px]">{title}</h3>
              <p className="text-[9px] text-gray-500 mt-1 uppercase font-bold">Stable Trend Factor: 0.01</p>
            </div>
            <div className="flex gap-2">
                <span className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: color }} />
                <span className="text-[10px] text-gray-500 font-bold uppercase">LIVE FEED</span>
            </div>
        </div>

        <div className="flex-1 min-h-[250px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id={`colorTrend_${title}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={color} stopOpacity={0.2}/>
                  <stop offset="95%" stopColor={color} stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#ffffff08" vertical={false} />
              <XAxis dataKey="time" hide />
              <YAxis domain={['auto', 'auto']} hide />
              <Tooltip 
                contentStyle={{ backgroundColor: '#050510', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '1.5rem', color: '#fff', fontSize: '12px' }}
                itemStyle={{ color: color }}
                labelStyle={{ display: 'none' }}
                cursor={{ stroke: 'rgba(255,255,255,0.1)', strokeWidth: 2 }}
                formatter={(val) => val.toFixed(3)}
              />
              <Area 
                type="monotone" 
                dataKey="val" 
                stroke={color} 
                strokeWidth={4} 
                fillOpacity={1} 
                fill={`url(#colorTrend_${title})`} 
                animationDuration={300} 
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="mt-8 flex justify-between items-center pt-8 border-t border-white/5 opacity-40 group-hover:opacity-100 transition-opacity">
            <div className="text-[9px] text-gray-600 font-bold uppercase">Sequential Basis: Last 30 Samples</div>
            <div className="text-[10px] font-black uppercase tracking-widest text-cyan-500">Click for Deep Analysis</div>
        </div>
      </div>

      {/* FULL-SCREEN ANALYTICAL MODAL */}
      <GraphModal 
        isOpen={modalOpen} 
        onClose={() => setModalOpen(false)} 
        data={chartData} 
        title={title}
        color={color}
      />
    </>
  );
};

export default TrendGraph;
