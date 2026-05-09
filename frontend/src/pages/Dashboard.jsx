import React, { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { getDashboardInfo } from '../services/api';
import CattleCard from '../components/CattleCard';
import useStore from '../store/useStore';

const Dashboard = () => {
  const { cattleList, setCattleList } = useStore();
  const { t } = useTranslation();

  const fetchDashboard = async () => {
    try {
      const res = await getDashboardInfo();
      setCattleList(res.data.cattle || []);
    } catch (err) {
      console.error('Failed to load dashboard', err);
    }
  };

  useEffect(() => {
    fetchDashboard();
  }, [fetchDashboard]);

  const sortedCattle = [...cattleList].sort((a, b) => {
      if (a.status === 'critical' && b.status !== 'critical') return -1;
      if (a.status !== 'critical' && b.status === 'critical') return 1;
      return 0;
  });

  return (
    <div className="flex flex-col gap-4 pb-8 mt-2">
      
      {/* ULTRA-GLASS HERO HEADER */}
      <div className="relative group backdrop-blur-3xl bg-white/5 p-4 lg:p-6 rounded-xl border border-white/5 overflow-hidden">
         <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-indigo-500 to-purple-600" />
         
         <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div>
                <div className="flex items-center gap-2 mb-2">
                    <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                    </span>
                    <span className="text-gray-400 font-black uppercase tracking-[0.2em] text-[9px]">
                        {t('common.live_intelligence')}
                    </span>
                </div>
                
                <h1 className="text-2xl lg:text-3xl font-black text-white tracking-tighter leading-none uppercase">
                    Cow Health List
                </h1>
                
                <div className="mt-4 flex items-center gap-2">
                    <div className="bg-indigo-500/20 px-3 py-1 rounded-full border border-indigo-500/30">
                        <span className="text-indigo-400 font-black uppercase tracking-widest text-[9px]">
                           {cattleList.length} {t('common.units_online')}
                        </span>
                    </div>
                </div>
            </div>

            <button 
              onClick={fetchDashboard}
              className="px-4 py-2 bg-white text-black rounded-xl font-black uppercase tracking-widest text-[10px] hover:bg-gray-200 active:scale-95 transition-all shadow-2xl flex items-center justify-center gap-2"
            >
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path></svg>
              {t('common.refresh')}
            </button>
         </div>
      </div>

      {/* HIGH-DENSITY DYNAMIC GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 xxl:grid-cols-5 gap-6">
        {sortedCattle.map(cattle => (
          <CattleCard key={cattle._id || cattle.id} cattle={cattle} />
        ))}
      </div>
      
      {cattleList.length === 0 && (
        <div className="text-center p-32 text-indigo-400/30 font-black text-4xl bg-white/5 border border-white/5 rounded-[3.5rem] backdrop-blur-xl animate-pulse uppercase tracking-tighter">
          Looking for cows...
        </div>
      )}
    </div>
  );
};

export default Dashboard;
