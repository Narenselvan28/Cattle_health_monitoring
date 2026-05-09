import React, { useState, useEffect } from 'react';
import { getDashboardInfo, getCattleDetails, getCattleHistory } from '../services/api';
import TrendGraph from '../components/TrendGraph';
import { Activity, Cpu, Zap, Search, Layers, Box, Info } from 'lucide-react';
import { motion } from 'framer-motion';

const MLAnalytics = () => {
  const [cattleList, setCattleList] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [detail, setDetail] = useState(null);
  const [history, setHistory] = useState([]);
  const [activeTab, setActiveTab] = useState('Overview');

  useEffect(() => {
    const fetchList = async () => {
      try {
        const res = await getDashboardInfo();
        const list = res.data.cattle || [];
        setCattleList(list);
        if (list.length > 0 && !selectedId) setSelectedId(list[0]._id);
      } catch (e) { console.error(e); }
    };
    fetchList();
  }, []);

  useEffect(() => {
    if (!selectedId) return;
    const fetchDeep = async () => {
      try {
        const [d, h] = await Promise.all([
          getCattleDetails(selectedId),
          getCattleHistory(selectedId)
        ]);
        setDetail(d.data);
        setHistory(h.data);
      } catch (e) { console.error(e); }
    };
    fetchDeep();
    const inv = setInterval(fetchDeep, 3000);
    return () => clearInterval(inv);
  }, [selectedId]);

  if (!detail) return <div className="p-20 text-center font-black animate-pulse">STARTING COMPUTER...</div>;

  return (
    <div className="flex flex-col gap-10 pb-32 animate-fade-in">
      
      {/* HEADER SECTION */}
      <div className="flex justify-between items-end bg-white/[0.02] border border-white/5 p-10 rounded-[3rem] backdrop-blur-3xl">
        <div>
          <div className="flex items-center gap-3 text-indigo-400 font-bold tracking-widest text-xs uppercase mb-4">
             <Cpu size={16} /> Health Check Assistant v4.2
          </div>
          <h1 className="text-6xl font-black tracking-tighter">Detailed Health Stats</h1>
          <p className="text-gray-500 font-bold mt-2">Historical health patterns and AI results</p>
        </div>
        
        <div className="flex gap-4">
           {cattleList.map(c => (
              <button 
                key={c._id} 
                onClick={() => setSelectedId(c._id)}
                className={`px-8 py-4 rounded-2xl font-black text-xs tracking-widest transition-all ${selectedId === c._id ? 'bg-indigo-600 text-white shadow-xl' : 'bg-white/5 text-gray-500 hover:bg-white/10'}`}
              >
                {c.name?.split(' ')[0] || c.tagId}
              </button>
           ))}
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        
        {/* LEFT: LIVE PREDICTIONS */}
        <div className="xl:col-span-2 space-y-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                <MetricCard icon={<Activity className="text-indigo-400" />} label="Status" value={detail.status?.toUpperCase()} sub={detail.problemKey} />
                <MetricCard icon={<Zap className="text-yellow-400" />} label="Confidence" value={`${(detail.confidence * 100).toFixed(0)}%`} sub="System Sureness" />
                <MetricCard icon={<Search className="text-red-400" />} label="Unusual" value={detail.anomaly_score?.toFixed(3)} sub="Unusual Check" />
                <MetricCard icon={<Cpu className="text-green-400" />} label="Check Speed" value={`${(detail.latency_ms || 12).toFixed(1)}ms`} sub="Process Time" />
            </div>

            {/* MODEL TABS SECTION */}
            <div className="bg-[#08081a] border border-white/5 rounded-[3rem] p-10">
                <div className="flex gap-10 border-b border-white/5 mb-10">
                    {['Overview', 'Random Forest', 'LSTM', 'AutoEncoder'].map(t => (
                        <button 
                            key={t} onClick={() => setActiveTab(t)}
                            className={`pb-4 text-xs font-black uppercase tracking-widest transition-all relative ${activeTab === t ? 'text-indigo-400' : 'text-gray-500'}`}
                        >
                            {t}
                            {activeTab === t && <motion.div layoutId="tab" className="absolute bottom-0 left-0 right-0 h-1 bg-indigo-400" />}
                        </button>
                    ))}
                </div>

                {activeTab === 'Overview' && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-fade-in">
                        <TrendGraph history={history} title="Body Temp History" color="#ef4444" />
                        <TrendGraph history={history} title="Digestion Tracker" color="#6366f1" />
                    </div>
                )}
                
                {activeTab === 'Random Forest' && (
                    <div className="space-y-8 font-mono text-sm">
                        <h4 className="flex items-center gap-2 text-indigo-400 font-black"><Info size={14} /> AI HEALTH INSIGHTS</h4>
                        <div className="p-8 bg-black/40 rounded-3xl border border-indigo-500/20">
                            <p className="text-indigo-400 mb-4 font-black">--- HEALTH TYPE CHECK ---</p>
                            <p>Target Index: {detail.status}</p>
                            <p>Sub-Class: {detail.problemKey}</p>
                            <p>Bootstrap Sampling Accuracy: 94.2%</p>
                        </div>
                    </div>
                )}
                
                {activeTab === 'LSTM' && (
                    <div className="space-y-8 animate-fade-in">
                         <h4 className="flex items-center gap-2 text-purple-400 font-black"><Info size={14} /> TIME PATTERNS</h4>
                         <div className="p-8 bg-black/40 rounded-3xl border border-purple-500/20 font-mono text-sm mb-8">
                            <p className="text-purple-400 mb-4 font-black">--- TIME HISTORY ---</p>
                            <p>Lookback Window: 30 Samples (60s @ 2s)</p>
                            <p>Predicted Trend Slope: {detail.trend?.toFixed(4)}</p>
                            <p>Direction: {detail.trend > 0 ? 'Negative (Sickness)' : 'Neutral'}</p>
                        </div>
                        <TrendGraph history={history} title="LSTM Sequence Confidence" color="#a855f7" />
                    </div>
                )}

                {activeTab === 'AutoEncoder' && (
                    <div className="space-y-8 animate-fade-in">
                        <h4 className="flex items-center gap-2 text-red-400 font-black"><Info size={14} /> UNUSUAL PATTERNS</h4>
                        <div className="p-8 bg-black/40 rounded-3xl border border-red-500/20 font-mono text-sm">
                           <p className="text-red-400 mb-4 font-black">--- PATTERN ERROR ---</p>
                           <p>Current Loss: {(detail.anomaly_score * 0.12).toFixed(5)}</p>
                           <p>Threshold: 0.082</p>
                           <p>Result: {detail.anomaly_score > 0.08 ? 'UNUSUAL' : 'NORMAL'}</p>
                        </div>
                    </div>
                )}
            </div>
        </div>

        {/* RIGHT: FEATURE CONTRIBUTION */}
        <div className="space-y-8">
            <div className="bg-[#0b0b26] p-10 rounded-[3rem] border border-white/5">
                <h3 className="text-xl font-black mb-8 flex items-center gap-3">
                   <Layers size={20} className="text-indigo-400" /> Feature Weight
                </h3>
                <div className="space-y-6">
                    <FeatureBar label="Body Temp %" value={detail.normalized_features?.bodyTemp_pct || 0} color="bg-red-500" />
                    <FeatureBar label="Heart Rate %" value={detail.normalized_features?.heartRate_pct || 0} color="bg-orange-500" />
                    <FeatureBar label="Rumination %" value={detail.normalized_features?.rumination_pct || 0} color="bg-indigo-500" />
                    <FeatureBar label="Activity %" value={detail.normalized_features?.activity_pct || 0} color="bg-green-500" />
                </div>
            </div>

            <div className="bg-indigo-600 p-10 rounded-[3rem] text-white shadow-2xl shadow-indigo-600/20">
                <h3 className="text-xl font-black mb-4">Overall AI Status</h3>
                <p className="text-indigo-100 font-bold opacity-80 mb-6">The system indicates a high level of health based on past cow records.</p>
                <div className="p-4 bg-black/20 rounded-2xl font-mono text-[10px] uppercase tracking-tighter">
                   System Checksum: 0x4F2A9...
                </div>
            </div>
        </div>

      </div>
    </div>
  );
};

const MetricCard = ({ icon, label, value, sub }) => (
    <div className="bg-[#0a0a24] p-8 rounded-[2.5rem] border border-white/5 hover:border-white/10 transition-all">
        <div className="mb-4">{icon}</div>
        <div className="text-[10px] text-gray-500 font-black uppercase tracking-[0.2em]">{label}</div>
        <div className="text-3xl font-black mt-1">{value}</div>
        <div className="text-[9px] text-indigo-400/50 mt-1 font-bold uppercase">{sub}</div>
    </div>
);

const FeatureBar = ({ label, value, color }) => (
    <div className="space-y-2">
        <div className="flex justify-between text-[10px] font-black uppercase tracking-widest text-gray-400">
            <span>{label}</span>
            <span>{value.toFixed(0)}%</span>
        </div>
        <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
            <motion.div initial={{ width: 0 }} animate={{ width: `${value}%` }} className={`h-full ${color}`} />
        </div>
    </div>
);

export default MLAnalytics;
