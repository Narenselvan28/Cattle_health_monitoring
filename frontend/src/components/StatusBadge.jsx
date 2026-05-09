import React from 'react';
import useStore from '../store/useStore';
import { t } from '../i18n';

const StatusBadge = ({ status }) => {
  const lang = useStore(state => state.language);
  
  let colorClass = "bg-green-500/20 text-green-400 border-green-500/30";
  let icon = "🟢";
  
  if (status === 'warning') {
    colorClass = "bg-yellow-500/20 text-yellow-400 border-yellow-500/30";
    icon = "🟡";
  } else if (status === 'critical') {
    colorClass = "bg-red-500/20 text-red-500 border-red-500/30 animate-pulse";
    icon = "🔴";
  }

  return (
    <span className={`px-4 py-2 rounded-full border backdrop-blur-md font-bold flex items-center gap-2 ${colorClass}`}>
      <span>{icon}</span> {t(status, lang)}
    </span>
  );
};

export default StatusBadge;
