import React from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import useStore from '../store/useStore';
import { motion } from 'framer-motion';

const CattleCard = ({ cattle }) => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const lang = useStore(state => state.language);
  
  const status = cattle.status || 'healthy';
  const isActive = cattle.isActive;
  const isHardware = cattle.cattleType === 'hardware';

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      onClick={() => navigate(`/cattle/${cattle._id || cattle.id}`)}
      className={`relative p-5 rounded-3xl cursor-pointer border-2 transition-all active:scale-95 flex flex-col justify-between h-[210px] overflow-hidden group ${
        !isActive ? 'bg-gray-900 border-gray-800 opacity-60' :
        status === 'critical' ? 'bg-red-950 border-red-500 shadow-[0_0_50px_rgba(220,38,38,0.2)]' : 
        status === 'warning' ? 'bg-amber-100 border-amber-400 text-black' : 
        'bg-white/5 backdrop-blur-xl border-white/5 hover:border-white/20'
      }`}
    >
      <div className="relative z-10">
          <div className="flex justify-between items-center mb-2">
             <span className={`font-black uppercase tracking-[0.2em] text-[8px] px-2 py-0.5 rounded-full ${
               isHardware ? 'bg-blue-500/20 text-blue-400' : 'bg-white/10 text-gray-400'
             }`}>
                {isHardware ? 'HARDWARE' : 'SIMULATION'}
             </span>
             
             <div className="flex items-center gap-1.5">
                <span className={`w-1.5 h-1.5 rounded-full ${isActive ? 'bg-green-500 animate-pulse' : 'bg-red-500'}`} />
                <span className={`text-[8px] font-black uppercase tracking-widest ${!isActive ? 'text-red-500' : 'text-gray-500'}`}>
                   {isActive ? t('common.active') : t('common.inactive')}
                </span>
             </div>
          </div>
          
          <h2 className={`text-2xl font-black tracking-tighter uppercase ${status === 'warning' ? 'text-black' : 'text-white'}`}>
            {cattle.name || `NODE ${cattle.tagId?.slice(-2)}`}
          </h2>
      </div>
      
      <div className="relative z-10 space-y-3">
          <div className={`p-4 rounded-2xl ${
            status === 'critical' ? 'bg-red-600 text-white' : 
            status === 'warning' ? 'bg-black text-white' : 
            'bg-white/5 border border-white/5'
          }`}>
              <p className="text-xs font-black leading-tight uppercase tracking-tight">
                 {cattle.farmerMessage?.[lang] || t(`status.${status}`)}
              </p>
          </div>

          <div className="flex items-center justify-between px-1">
              <span className={`text-[9px] font-bold uppercase tracking-widest ${status === 'warning' ? 'text-black/50' : 'text-white/40'}`}>
                {cattle.tagId}
              </span>
              <div className={`w-6 h-6 rounded-lg flex items-center justify-center ${
                  status === 'critical' ? 'bg-white text-red-600' : 
                  status === 'warning' ? 'bg-black text-white' : 
                  'bg-white text-black'
              }`}>
                 <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" d="M9 5l7 7-7 7"></path></svg>
              </div>
          </div>
      </div>
    </motion.div>
  );
};

export default CattleCard;
