import React from 'react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';

import { formatValue, smoothValue } from '../utils/precision';

const CattleCharts = ({ data, history }) => {
  // Format history for LSTM Trend Graph with Smoothing Pipeline
  const chartData = (history || []).map((h, i, arr) => {
    const tempHistory = arr.slice(Math.max(0, i-2), i+1).map(x => x.bodyTemp || 0);
    const rumHistory = arr.slice(Math.max(0, i-2), i+1).map(x => x.rumination || x.rumination_rate || 0);
    
    return {
      time: new Date(h.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
      temp: smoothValue(tempHistory),
      rum: smoothValue(rumHistory),
      hr: formatValue(h.heartRate || 0)
    };
  });

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      
      {/* TEMP TREND - THE PRIMARY INDICATOR */}
      <div className="bg-[#0a0a1f] p-8 rounded-[2rem] border border-white/5 shadow-2xl relative overflow-hidden group">
        <div className="absolute top-0 left-0 w-full h-1 bg-red-500/30" />
        <h3 className="text-gray-500 font-bold uppercase tracking-[0.3em] mb-8 flex justify-between">
           LSTM Body Temp Trend
           <span className="text-red-400 animate-pulse">● LIVE</span>
        </h3>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="colorTemp" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#ffffff08" vertical={false} />
              <XAxis dataKey="time" hide />
              <YAxis domain={['dataMin - 1', 'dataMax + 1']} hide />
              <Tooltip 
                contentStyle={{ backgroundColor: '#050510', border: 'none', borderRadius: '1rem', color: '#fff' }}
                itemStyle={{ color: '#ef4444' }}
              />
              <Area type="monotone" dataKey="temp" stroke="#ef4444" strokeWidth={4} fillOpacity={1} fill="url(#colorTemp)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* RUMINATION TREND */}
      <div className="bg-[#0a0a1f] p-8 rounded-[2rem] border border-white/5 shadow-2xl relative overflow-hidden group">
        <div className="absolute top-0 left-0 w-full h-1 bg-indigo-500/30" />
        <h3 className="text-gray-500 font-bold uppercase tracking-[0.3em] mb-8">
           Digestion Analytics
        </h3>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#ffffff08" vertical={false} />
              <XAxis dataKey="time" hide />
              <YAxis domain={[0, 100]} hide />
              <Tooltip 
                contentStyle={{ backgroundColor: '#050510', border: 'none', borderRadius: '1rem', color: '#fff' }}
                itemStyle={{ color: '#6366f1' }}
              />
              <Line type="stepAfter" dataKey="rum" stroke="#6366f1" strokeWidth={4} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

    </div>
  );
};

export default CattleCharts;
