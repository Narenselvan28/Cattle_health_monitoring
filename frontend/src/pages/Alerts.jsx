import React, { useEffect, useState } from 'react';
import { getAlerts } from '../services/api';
import useStore from '../store/useStore';
import { t } from '../i18n';
import StatusBadge from '../components/StatusBadge';

const Alerts = () => {
  const [dbAlerts, setDbAlerts] = useState([]);
  const lang = useStore(state => state.language);
  const liveAlerts = useStore(state => state.alerts);

  useEffect(() => {
    const fetchA = async () => {
      try {
        const res = await getAlerts();
        setDbAlerts(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchA();
  }, []);

  return (
    <div className="max-w-3xl mx-auto py-10">
      <h1 className="text-4xl font-black mb-8 text-white">{t('alerts_title', lang)}</h1>
      
      <div className="flex flex-col gap-4">
        {liveAlerts.map((al, idx) => (
          <div key={`live-${idx}`} className="bg-red-500/20 border-l-8 border-red-500 p-6 rounded-r-xl backdrop-blur-md">
            <h3 className="text-2xl font-bold flex justify-between">
              {al.cattleTag} <span className="text-sm bg-red-600 px-3 py-1 rounded-full text-white">NEW</span>
            </h3>
            <p className="text-xl mt-2 text-white/90">{t(al.messageKey, lang)}</p>
          </div>
        ))}

        {dbAlerts.map(al => (
          <div key={al.id} className="glass-panel border-l-8 border-yellow-500/80 p-6 rounded-r-xl">
             <div className="flex justify-between items-center mb-2">
                <h3 className="text-xl font-bold">{al.cattleName || al.cattleTag}</h3>
                <span className="text-sm text-silver">{new Date(al.time).toLocaleTimeString()}</span>
             </div>
             <p className="text-lg">{t(al.messageKey, lang)}</p>
          </div>
        ))}

        {liveAlerts.length === 0 && dbAlerts.length === 0 && (
          <p className="text-silver text-center text-xl mt-10">No alerts found. Safe!</p>
        )}
      </div>
    </div>
  );
};

export default Alerts;
