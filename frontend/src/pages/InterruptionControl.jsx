import React, { useState } from 'react';
import { triggerInterruption } from '../services/api';
import { Zap, Flame, Droplets, Activity, CloudRain, Timer, Share2 } from 'lucide-react';
import { motion } from 'framer-motion';

const InterruptionControl = () => {
  const [intensity, setIntensity] = useState(80);
  const [duration, setDuration] = useState(15);
  const [loading, setLoading] = useState(false);
  const [activeType, setActiveType] = useState(null);

  const apply = async (type) => {
    setLoading(true);
    setActiveType(type);
    try {
        await triggerInterruption({
            cattleId: "COW_001",
            type,
            intensity,
            duration
        });
    } catch (e) {
        console.error(e);
    }
    setTimeout(() => {
        setLoading(false);
        setActiveType(null);
    }, 2000);
  };

  const types = [
    { id: 'shock', label: 'Shock / Impact', icon: <Zap />, color: 'bg-red-500', desc: 'Instant HR spike + IMU disturbance' },
    { id: 'fever', label: 'Fever Trend', icon: <Flame />, color: 'bg-orange-500', desc: 'Gradual temp & HR increase' },
    { id: 'poison', label: 'Poison / Toxic', icon: <Droplets />, color: 'bg-purple-500', desc: 'Sharp rumination drop' },
    { id: 'lameness', label: 'Lameness', icon: <Activity />, color: 'bg-blue-500', desc: 'Movement & gait imbalance' },
    { id: 'rain', label: 'Rain / Cold', icon: <CloudRain />, color: 'bg-indigo-500', desc: 'Ambient cooling' }
  ];

  return (
    <div className="max-w-5xl mx-auto py-10 px-6 space-y-12 animate-fade-in mb-32">
      
      <div className="flex flex-col gap-4">
          <div className="flex items-center gap-3 text-red-500 font-bold tracking-widest text-xs uppercase">
             <Share2 size={16} /> Live Demo Interruption Hub
          </div>
          <h1 className="text-6xl font-black text-white tracking-tighter">Stress Test Center</h1>
          <p className="text-gray-500 font-bold max-w-2xl">Trigger real-time physiological interruptions for <span className="text-white">Lakshmi (COW_001)</span> to demonstrate AI detection speed and reasoning accuracy.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        
        {/* PANEL: CONTROLS */}
        <div className="bg-[#0b0b24] p-10 rounded-[3rem] border border-white/5 space-y-10 lg:sticky lg:top-10 h-fit">
            <div className="space-y-6">
                <h3 className="text-indigo-400 text-xs font-black uppercase tracking-[0.2em] flex items-center gap-2">
                   <Timer size={14} /> Configuration
                </h3>
                
                <div className="space-y-4">
                    <div className="flex justify-between text-[10px] font-black uppercase">
                        <span>Intensity Magnitude</span>
                        <span className="text-indigo-400">{intensity}%</span>
                    </div>
                    <input 
                        type="range" min="10" max="100" 
                        value={intensity} onChange={e => setIntensity(e.target.value)}
                        className="w-full accent-indigo-500 opacity-70 hover:opacity-100 transition-opacity"
                    />
                </div>

                <div className="space-y-4">
                    <div className="flex justify-between text-[10px] font-black uppercase font-mono">
                        <span>Persistence (Sec)</span>
                        <span className="text-indigo-400">{duration}s</span>
                    </div>
                    <input 
                        type="range" min="5" max="60" 
                        value={duration} onChange={e => setDuration(e.target.value)}
                        className="w-full accent-indigo-500 opacity-70 hover:opacity-100 transition-opacity"
                    />
                </div>
            </div>

            <div className="p-6 bg-red-500/5 rounded-2xl border border-red-500/10">
                <p className="text-[10px] text-red-400 font-bold uppercase leading-tight italic">
                    Note: Interruptions override dataset streams for the specified duration. Sensors return to baseline automatically after cooldown.
                </p>
            </div>
        </div>

        {/* PANEL: TRIGGERS */}
        <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
            {types.map(t => (
                <button 
                    key={t.id}
                    disabled={loading}
                    onClick={() => apply(t.id)}
                    className={`relative overflow-hidden group p-10 rounded-[2.5rem] border transition-all text-left flex flex-col justify-between h-64 active:scale-95 ${activeType === t.id ? 'bg-white border-white scale-105' : 'bg-white/5 border-white/5 hover:border-white/20'}`}
                >
                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-2xl shadow-xl transition-transform group-hover:scale-110 ${activeType === t.id ? 'bg-black text-white' : `${t.color} text-white`}`}>
                        {t.icon}
                    </div>
                    
                    <div className="z-10">
                        <h4 className={`text-2xl font-black tracking-tight ${activeType === t.id ? 'text-black' : 'text-white'}`}>{t.label}</h4>
                        <p className={`text-xs mt-2 font-bold ${activeType === t.id ? 'text-black/60' : 'text-gray-500'}`}>{t.desc}</p>
                    </div>

                    {loading && activeType === t.id && (
                        <motion.div 
                            initial={{ width: 0 }} animate={{ width: '100%' }} transition={{ duration: 1.5 }}
                            className="absolute bottom-0 left-0 h-2 bg-indigo-500" 
                        />
                    )}
                </button>
            ))}
        </div>

      </div>
    </div>
  );
};

export default InterruptionControl;
