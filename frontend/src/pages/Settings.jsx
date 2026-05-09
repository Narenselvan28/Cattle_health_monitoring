import React, { useState, useEffect, useCallback } from 'react';
import useStore from '../store/useStore';
import { useTranslation } from 'react-i18next';
import axios from 'axios';
import { getDashboardInfo, updateCattleName } from '../services/api';
import { Save, User, Settings as SettingsIcon, Database } from 'lucide-react';

const Settings = () => {
  const { language, setLanguage } = useStore();
  const { t } = useTranslation();
  const [dbPin, setDbPin] = useState('');
  const [cattleList, setCattleList] = useState([]);
  const [editNames, setEditNames] = useState({});

  const fetchCattle = useCallback(async () => {
    try {
      const res = await getDashboardInfo();
      const list = res.data.cattle || [];
      setCattleList(list);
      const nameMap = {};
      list.forEach(c => { nameMap[c._id] = c.name });
      setEditNames(nameMap);
    } catch (e) { console.error(e); }
  }, []);

  useEffect(() => {
    fetchCattle();
  }, [fetchCattle]);

  const handleNameUpdate = async (id) => {
      try {
          await updateCattleName(id, editNames[id]);
          alert("✓ Cattle name updated successfully.");
      } catch (e) { 
          alert("Error updating name.");
      }
  };

  const resetDatabase = async () => {
      if (!window.confirm("WARNING: This will wipe all cattle records. Proceed?")) return;
      try {
          await axios.post('http://localhost:5000/api/admin/reset-db', { password: dbPin });
          alert("Database wiped. AI System has reverted to Training Mode.");
          setDbPin('');
      } catch(err) {
          alert(err.response?.data?.message || "Invalid PIN!");
      }
  };

  return (
    <div className="max-w-4xl mx-auto py-10 px-4 space-y-10 animate-fade-in mb-32">
      <div className="flex items-center gap-4">
          <SettingsIcon size={32} className="text-white" />
          <h1 className="text-5xl font-black text-white tracking-tighter">System Settings</h1>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* REGION 1: NAMES */}
        <div className="bg-[#0b0b24] p-10 rounded-[3rem] border border-white/5 space-y-8">
            <h2 className="text-indigo-400 text-xs uppercase tracking-[0.3em] font-black flex items-center gap-2">
                <User size={14} /> Herd Management
            </h2>
            <div className="space-y-6">
                {cattleList.map(c => (
                    <div key={c._id} className="group">
                        <label className="text-[10px] text-gray-500 font-bold uppercase mb-2 block tracking-widest">{c.tagId}</label>
                        <div className="flex gap-3">
                            <input 
                                value={editNames[c._id] || ''} 
                                onChange={(e) => setEditNames({...editNames, [c._id]: e.target.value})}
                                className="flex-1 bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white font-bold tracking-tight focus:border-indigo-500 outline-none transition-all"
                            />
                            <button 
                                onClick={() => handleNameUpdate(c._id)}
                                className="bg-indigo-600 hover:bg-indigo-500 p-4 rounded-2xl text-white shadow-lg transition-all active:scale-90"
                            >
                                <Save size={20} />
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>

        {/* REGION 2: LANGUAGE */}
        <div className="bg-[#0b0b24] p-10 rounded-[3rem] border border-white/5 space-y-8">
            <h2 className="text-indigo-400 text-xs uppercase tracking-[0.3em] font-black">
                Display Language
            </h2>
            <div className="grid grid-cols-1 gap-4">
                {['en', 'ta', 'hi'].map(l => (
                    <button 
                      key={l}
                      onClick={() => setLanguage(l)}
                      className={`p-6 rounded-[1.5rem] font-black text-xl transition-all flex justify-between items-center ${language === l ? 'bg-indigo-600 text-white shadow-xl' : 'bg-white/5 text-gray-500 hover:bg-white/10'}`}
                    >
                      {l === 'en' ? 'English' : l === 'ta' ? 'தமிழ்' : 'हिंदी'}
                      {language === l && <div className="w-3 h-3 bg-white rounded-full animate-pulse" />}
                    </button>
                ))}
            </div>
        </div>

        {/* REGION 3: DANGER ZONE */}
        <div className="lg:col-span-2 bg-[#1a0505] p-10 rounded-[3rem] border border-red-900/20 space-y-8">
            <h2 className="text-red-500 text-xs uppercase tracking-[0.3em] font-black flex items-center gap-2">
                <Database size={14} /> Factory Reset
            </h2>
            <div className="flex flex-col md:flex-row gap-6 items-center">
                <input 
                    type="password" 
                    placeholder="Enter Security PIN (0000)" 
                    value={dbPin}
                    onChange={e => setDbPin(e.target.value)}
                    maxLength={4}
                    className="w-full md:w-64 bg-black/40 border border-red-500/20 rounded-2xl p-5 text-center tracking-widest text-2xl font-black text-red-500 focus:border-red-500/60 transition-all"
                />
                <button 
                    onClick={resetDatabase}
                    disabled={dbPin.length < 4}
                    className="flex-1 bg-red-600 hover:bg-red-500 disabled:opacity-30 text-white font-black py-5 rounded-2xl text-xl transition shadow-[0_10px_40px_rgba(220,38,38,0.2)] active:scale-95"
                >
                    WIPE ALL DATABASE RECORDS
                </button>
            </div>
        </div>

      </div>
    </div>
  );
};

export default Settings;
