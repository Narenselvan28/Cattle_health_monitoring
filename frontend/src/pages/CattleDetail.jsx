import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getCattleDetails, getCattleHistory } from '../services/api';
import useStore from '../store/useStore';
import CattleCharts from '../components/CattleCharts';
import { Activity, Thermometer, Droplets, Zap } from 'lucide-react';
import { formatValue } from '../utils/precision';

const CattleDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [history, setHistory] = useState([]);
  const lang = useStore(state => state.language);

  useEffect(() => {
    const fetchAll = async () => {
      try {
        const [details, hist] = await Promise.all([
            getCattleDetails(id),
            getCattleHistory(id)
        ]);
        setData(details.data);
        setHistory(hist.data);
      } catch (e) {
        console.error("Failed to fetch data", e);
      }
    };
    fetchAll();
    const interval = setInterval(fetchAll, 3000);
    return () => clearInterval(interval);
  }, [id]);

  // Alert Sound System
  useEffect(() => {
    if (data?.status === 'critical') {
      const audio = new Audio('/alert.mp3');
      audio.loop = true;
      audio.play().catch(e => console.warn("Audio blocked by browser policy"));
      return () => { audio.pause(); audio.src = ""; };
    }
  }, [data?.status]);

  if (!data) return <div className="p-10 text-center text-xl text-white font-bold animate-pulse">Loading...</div>;
 
  const isHealthy = data.status === 'healthy';
  const latestVital = history[history.length - 1] || {};
  
  return (
    <div className="min-h-screen bg-[#050510] text-white p-4 lg:p-8 space-y-8">
      {/* 1. TOP NAVIGATION / STATUS BAR */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 bg-white/5 backdrop-blur-3xl p-6 rounded-3xl border border-white/5">
        <div className="flex items-center gap-6">
          <button 
            onClick={() => navigate('/')} 
            className="w-12 h-12 rounded-2xl bg-white/5 hover:bg-white/10 flex items-center justify-center transition-all"
          >
            <Activity size={20} className="text-indigo-400" />
          </button>
          <div>
            <h1 className="text-2xl font-black uppercase tracking-tighter">{data.name} <span className="text-indigo-500/50 ml-2">#{(data._id || data.id || "0000").slice(-4)}</span></h1>
            <p className="text-[10px] text-gray-500 font-bold uppercase tracking-[0.3em]">Telemetry Active • 0.5s Latency</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className={`px-6 py-2 rounded-2xl border font-black uppercase text-xs tracking-widest ${
              data.status === 'critical' ? 'bg-red-600/20 border-red-500 text-red-500 animate-pulse' :
              data.status === 'warning' ? 'bg-yellow-600/20 border-yellow-500 text-yellow-500' :
              'bg-green-600/20 border-green-500 text-green-500'
          }`}>
            {data.status || 'NORMAL'}
          </div>
          <button className="px-6 py-2 bg-indigo-600 text-white rounded-2xl text-xs font-black uppercase tracking-widest shadow-xl shadow-indigo-600/20">Download Logs</button>
        </div>
      </div>

      {/* 2. MAIN GRID (3 COLUMNS) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* COL 1: REAL-TIME VITALS */}
         <div className="space-y-4">
            <div className="bg-[#0b0b24] p-6 rounded-3xl border border-white/5 hover:border-indigo-500/30 transition-all flex justify-between items-center group">
               <div>
                 <div className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-1 group-hover:text-red-400 transition-colors">Body Temperature</div>
                 <div className="text-4xl font-black">{formatValue(latestVital.body_temperature || latestVital.bodyTemp || 0)}<span className="text-lg text-gray-600 ml-1">°C</span></div>
               </div>
               <Thermometer size={32} className="text-red-400/30 group-hover:text-red-400 transition-all" />
            </div>
 
            <div className="bg-[#0b0b24] p-6 rounded-3xl border border-white/5 hover:border-indigo-500/30 transition-all flex justify-between items-center group">
               <div>
                 <div className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-1 group-hover:text-indigo-400 transition-colors">Heart Rate</div>
                 <div className="text-4xl font-black">{formatValue(latestVital.heart_rate || latestVital.heartRate || 0)}<span className="text-lg text-gray-600 ml-1">BPM</span></div>
               </div>
               <Activity size={32} className="text-indigo-400/30 group-hover:text-indigo-400 transition-all" />
            </div>
 
            <div className="bg-[#0b0b24] p-6 rounded-3xl border border-white/5 hover:border-indigo-500/30 transition-all flex justify-between items-center group">
               <div>
                 <div className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-1 group-hover:text-green-400 transition-colors">Rumination Rate</div>
                 <div className="text-4xl font-black">{formatValue(latestVital.rumination_rate || latestVital.rumination || latestVital.piezo_rumination || 0)}<span className="text-lg text-gray-600 ml-1">%</span></div>
               </div>
               <Droplets size={32} className="text-green-400/30 group-hover:text-green-400 transition-all" />
            </div>
         </div>

        {/* COL 2: AI DIAGNOSIS & REASONING */}
        <div className="lg:col-span-2 bg-gradient-to-br from-indigo-900/10 to-purple-900/10 backdrop-blur-3xl border border-white/10 rounded-[2.5rem] p-8 lg:p-10 flex flex-col justify-between overflow-hidden relative">
            <div className="absolute top-0 right-0 p-10 opacity-5">
               <Zap size={200} className="text-white" />
            </div>
            
            <div className="relative z-10">
               <div className="flex items-center gap-3 mb-6">
                  <span className="flex h-2 w-2 rounded-full bg-indigo-500 animate-ping"></span>
                  <span className="text-[10px] font-black text-indigo-400 uppercase tracking-[0.4em]">Neural Link Processing</span>
               </div>
               
               <h2 className="text-5xl lg:text-7xl font-black tracking-tighter leading-none uppercase mb-6">
                  {isHealthy ? 'System Baseline Nominal' : (data.farmerMessage?.[lang] || 'Anomalous Activity')}
               </h2>
               
               {!isHealthy && data.farmerReason?.[lang] && (
                  <p className="text-xl lg:text-2xl font-bold text-indigo-200/60 leading-tight italic max-w-2xl">
                     "{data.farmerReason[lang]}"
                  </p>
               )}
            </div>

            <div className="relative z-10 grid grid-cols-2 md:grid-cols-4 gap-6 pt-10 mt-10 border-t border-white/5">
                <div>
                   <div className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-1">AI Confidence</div>
                   <div className="text-2xl font-black">{formatValue((isNaN(data.confidence) || !data.confidence) ? 95 : data.confidence * 100)}%</div>
                </div>
                <div>
                   <div className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-1">Anomaly Score</div>
                   <div className="text-2xl font-black">{formatValue(data.anomaly_score || 0)}</div>
                </div>
                <div>
                   <div className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-1">ML Model</div>
                   <div className="text-2xl font-black text-indigo-400">PROD_RF_v4</div>
                </div>
                <div>
                   <div className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-1">Last Prediction</div>
                   <div className="text-2xl font-black text-gray-400">{(data.problemKey || 'NONE').toUpperCase()}</div>
                </div>
            </div>
        </div>
      </div>

      {/* 3. CHART & ACTION LAYER */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          {/* CHARTS (take 2/3) */}
          <div className="xl:col-span-2 bg-[#080816] p-8 rounded-[2.5rem] border border-white/5">
             <div className="flex justify-between items-center mb-8">
                <h3 className="text-xs font-black uppercase tracking-widest text-gray-500 flex items-center gap-2">
                   <Activity size={14} /> Historical Metamorphosis
                </h3>
                <div className="flex gap-2">
                   {['Live', '1H', '24H'].map(t => (
                      <button key={t} className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border border-white/10 ${t === 'Live' ? 'bg-white text-black' : 'text-gray-500'}`}>{t}</button>
                   ))}
                </div>
             </div>
             <div className="h-[400px]">
                <CattleCharts data={data} history={history} />
             </div>
          </div>

          {/* ACTION & CAUSES (take 1/3) */}
          <div className="space-y-8">
             {!isHealthy && (
                <div className="bg-white p-8 rounded-[2.5rem] text-black shadow-2xl flex flex-col justify-between h-full">
                   <div>
                      <span className="inline-block px-3 py-1 bg-red-600 text-white rounded-lg text-[9px] font-black uppercase tracking-widest mb-6">Expert Directive</span>
                      <h3 className="text-3xl lg:text-4xl font-black leading-tight tracking-tighter mb-6 uppercase">
                        {data.farmerAction?.[lang] || 'Immediate Quarantine Recommended'}
                      </h3>
                   </div>
                   <a href="tel:1234567890" className="bg-black text-white hover:bg-gray-800 py-6 rounded-3xl text-center font-black text-lg shadow-xl flex items-center justify-center gap-4 transition-all active:scale-95">
                      <Zap size={20} className="text-yellow-400" /> CALL CLINIC
                   </a>
                </div>
             )}
             
             {isHealthy && (
                <div className="bg-[#0b0b24] p-8 rounded-[2.5rem] border border-white/5 h-full flex flex-col justify-center items-center text-center">
                   <div className="w-20 h-20 bg-green-500/10 rounded-full flex items-center justify-center mb-6 border border-green-500/20">
                      <Activity size={32} className="text-green-500" />
                   </div>
                   <h3 className="text-xl font-black uppercase tracking-widest mb-2">Steady State</h3>
                   <p className="text-sm text-gray-500 font-bold">All physiological markers within established baseline bounds.</p>
                </div>
             )}
          </div>
      </div>

      <style jsx>{`
        .custom-scrollbar::-webkit-scrollbar { width: 0px; }
        .animate-fade-in { animation: fadeIn 0.4s ease-out; }
        @keyframes fadeIn {
            from { opacity: 0; transform: translateY(10px); }
            to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
};
export default CattleDetail;
