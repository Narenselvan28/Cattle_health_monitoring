import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';

const SimulationPanel = () => {
    const [scenario, setScenario] = useState('normal');
    const [auto, setAuto] = useState(false);
    const [dbPin, setDbPin] = useState('');
    const [statusLog, setStatusLog] = useState([]);
    const autoRef = useRef(null);

    const triggerScenario = async (manualScenario = null) => {
        const payload = { scenario: manualScenario || scenario };
        try {
            const res = await axios.post('http://localhost:5000/api/simulate/DIGITAL_TWIN', payload);
            setStatusLog(prev => [{ time: new Date().toLocaleTimeString(), msg: `INJECT: ${payload.scenario.toUpperCase()}` }, ...prev].slice(0, 15));
        } catch(err) {
            console.error(err);
        }
    };

    useEffect(() => {
        if (auto) {
            autoRef.current = setInterval(() => triggerScenario(), 5000);
        } else {
            clearInterval(autoRef.current);
        }
        return () => clearInterval(autoRef.current);
    }, [auto, scenario]);

    const resetDatabase = async () => {
        if (!window.confirm("WARNING: This will wipe all cattle records. Proceed?")) return;
        try {
            await axios.post('http://localhost:5000/api/admin/reset-db', { password: dbPin });
            alert("Database wiped. System in Training Mode.");
            setDbPin('');
        } catch(err) {
            alert(err.response?.data?.message || "Invalid PIN!");
        }
    };

    return (
        <div className="pb-20 mt-4 space-y-6">
            <header className="relative p-8 lg:p-12 bg-white/5 backdrop-blur-3xl rounded-3xl border border-white/5 overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-600/20 blur-[60px]" />
                <h1 className="text-4xl lg:text-6xl font-black tracking-tighter text-white uppercase leading-none">
                    Scenario Matrix
                </h1>
                <p className="text-indigo-400 font-black tracking-[0.4em] uppercase mt-4 text-[10px] italic opacity-60">Digital Twin Engine v2.0</p>
            </header>
            
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-14">
                {/* PRIMARY SIMULATION BOX */}
                <div className="bg-white/5 backdrop-blur-2xl border border-white/10 rounded-3xl p-8 lg:p-10">
                    <h2 className="text-[10px] font-black mb-6 text-indigo-400 uppercase tracking-[0.5em]">Primary Directives</h2>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <button onClick={() => triggerScenario('fever')} className="bg-red-600/10 border-2 border-red-500/20 p-5 rounded-2xl text-xl font-black text-red-500 hover:bg-red-600 hover:text-white transition-all active:scale-95 uppercase tracking-tighter leading-none">fever</button>
                        <button onClick={() => triggerScenario('poison')} className="bg-purple-600/10 border-2 border-purple-500/20 p-5 rounded-2xl text-xl font-black text-purple-500 hover:bg-purple-600 hover:text-white transition-all active:scale-95 uppercase tracking-tighter leading-none">poison</button>
                        <button onClick={() => triggerScenario('heat_stress_start')} className="bg-orange-600/10 border-2 border-orange-500/20 p-5 rounded-2xl text-xl font-black text-orange-500 hover:bg-orange-600 hover:text-white transition-all active:scale-95 uppercase tracking-tighter leading-none">heat</button>
                        <button onClick={() => triggerScenario('shock_event')} className="bg-yellow-600/10 border-2 border-yellow-500/20 p-5 rounded-2xl text-xl font-black text-yellow-500 hover:bg-yellow-600 hover:text-white transition-all active:scale-95 uppercase tracking-tighter leading-none">shock</button>
                        <button onClick={() => triggerScenario('collapse_state')} className="bg-white/10 border-2 border-white/20 p-5 rounded-2xl text-xl font-black text-white hover:bg-white hover:text-black transition-all active:scale-95 uppercase tracking-tighter leading-none">collapse</button>
                        <button onClick={() => triggerScenario('normal')} className="bg-green-600/10 border-2 border-green-500/20 p-5 rounded-2xl text-xl font-black text-green-500 hover:bg-green-600 hover:text-white transition-all active:scale-95 uppercase tracking-tighter leading-none">normal</button>
                    </div>
                </div>

                <div className="space-y-14">
                    {/* AUTOMATION CONTROLS */}
                    <div className="bg-[#050515] border border-indigo-500/10 p-8 rounded-3xl shadow-2xl">
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-[10px] font-black uppercase tracking-[0.5em] text-indigo-400">Stream Pipeline</h2>
                            {auto && <span className="flex h-1.5 w-1.5 rounded-full bg-red-500 animate-ping"></span>}
                        </div>
                         <button 
                            onClick={() => setAuto(!auto)}
                            className={`w-full font-black py-4 rounded-2xl text-xl transition-all shadow-xl active:scale-95 ${auto ? 'bg-red-600 shadow-red-500/20 text-white' : 'bg-white text-black'}`}
                        >
                            {auto ? 'KILL FLOW' : 'INIT FLOW'}
                        </button>
                        
                        <div className="mt-6 bg-black/50 rounded-2xl p-6 h-32 overflow-y-auto font-mono text-[9px] border border-white/5 custom-scrollbar">
                            {statusLog.length === 0 && <div className="text-gray-600 italic">No packet history...</div>}
                            {statusLog.map((l, i) => (
                                <div key={i} className="mb-1.5 border-b border-white/5 pb-1 flex justify-between">
                                    <span className="text-indigo-500/50">[{l.time}]</span> 
                                    <span className="text-[#00ff88] font-bold">{l.msg}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* DANGER ZONE */}
                    <div className="bg-red-600/5 border border-red-500/10 p-8 rounded-3xl">
                        <h2 className="text-[10px] font-black mb-4 text-red-500 uppercase tracking-[0.5em]">Emergency Reset</h2>
                        <div className="flex gap-4">
                            <input 
                                type="password" 
                                placeholder="####" 
                                value={dbPin}
                                onChange={e => setDbPin(e.target.value)}
                                maxLength={4}
                                className="w-24 bg-black/40 border border-red-500/20 rounded-2xl p-3 text-center tracking-[0.5em] text-lg font-black text-red-500"
                            />
                            <button 
                                onClick={resetDatabase}
                                disabled={dbPin.length < 4}
                                className="flex-1 bg-red-600 hover:bg-red-500 disabled:opacity-20 text-white font-black py-3 rounded-2xl transition-all shadow-xl shadow-red-600/20 uppercase tracking-widest text-xs"
                            >
                                Wipe CORE DB
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SimulationPanel;
