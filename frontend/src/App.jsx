import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import CattleDetail from './pages/CattleDetail';
import Alerts from './pages/Alerts';
import Settings from './pages/Settings';
import InterruptionControl from './pages/InterruptionControl';
import Console from './pages/Console';
import MLAnalytics from './pages/MLAnalytics';
import useStore from './store/useStore';
import { socket } from './services/api';

function App() {
  const { addAlert, updateCattleStatus } = useStore();
  const [isOpen, setIsOpen] = React.useState(false);

  useEffect(() => {
    socket.on('ALERT', (data) => addAlert(data));
    socket.on('STATS_UPDATE', (data) => updateCattleStatus(data.cattleId, data.status));
    return () => { socket.off('ALERT'); socket.off('STATS_UPDATE'); };
  }, [addAlert, updateCattleStatus]);

  return (
    <BrowserRouter>
      <div className="flex h-screen bg-[#050510] text-gray-100 font-sans selection:bg-indigo-500/30 overflow-hidden relative">
        
        {/* MOBILE TOP BAR (3-BAR NAV) */}
        <div className="lg:hidden fixed top-0 left-0 right-0 h-16 bg-black/40 backdrop-blur-2xl border-b border-white/5 z-[60] flex items-center justify-between px-6">
           <Link to="/" className="text-lg font-black tracking-tighter">🐄 HERD AI</Link>
           <button onClick={() => setIsOpen(!isOpen)} className="w-10 h-10 flex items-center justify-center bg-white/5 rounded-xl border border-white/5 active:scale-95 transition-all">
              {isOpen ? <span className="text-xl">✕</span> : <span className="text-xl">☰</span>}
           </button>
        </div>

        {/* Sidebar Overlay (Mobile) */}
        {isOpen && <div className="lg:hidden fixed inset-0 bg-black/60 backdrop-blur-sm z-[70]" onClick={() => setIsOpen(false)} />}

        {/* Sidebar */}
        <aside className={`
          fixed inset-y-0 left-0 lg:static z-[80] w-64 lg:w-56 bg-black/50 lg:bg-black/20 backdrop-blur-3xl border-r border-white/5 flex flex-col items-start py-6 px-4 transition-transform duration-300 transform
          ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}>
          <Link to="/" className="text-lg font-black mb-8 flex items-center gap-3 px-2">
             <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-sm shadow-[0_0_15px_rgba(79,70,229,0.3)]">🐄</div>
             <span className="bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">HERD AI</span>
          </Link>

          <nav className="flex-1 w-full space-y-1">
            {[
              { path: '/', label: 'Dashboard', icon: '🏠' },
              { path: '/alerts', label: 'Alerts', icon: '🔔' },
              { path: '/stress-test', label: 'Stress Test', icon: '⚡' },
              { path: '/analytics', label: 'Analytics', icon: '🧬' },
              { path: '/console', label: 'Console', icon: '🖥️' },
              { path: '/settings', label: 'Settings', icon: '⚙️' }
            ].map(item => (
              <Link 
                key={item.path} 
                to={item.path} 
                onClick={() => setIsOpen(false)}
                className="flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-white/5 transition-all group overflow-hidden border border-transparent hover:border-white/5"
              >
                <span className="text-lg opacity-60 group-hover:opacity-100 transition-all">{item.icon}</span>
                <span className="text-[10px] font-black uppercase tracking-widest text-gray-500 group-hover:text-white transition-colors">{item.label}</span>
              </Link>
            ))}
          </nav>

          <div className="w-full pt-6 border-t border-white/5">
             <div className="flex items-center gap-3 px-3">
                <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-600"></div>
                <div>
                   <p className="text-[8px] font-black uppercase">NODE_001</p>
                   <p className="text-[7px] text-indigo-400 font-bold uppercase tracking-wider">SECURE</p>
                </div>
             </div>
          </div>
        </aside>
        
        {/* Background Decorators */}
        <div className="fixed inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-indigo-900/10 blur-[150px]" />
        </div>

        <div className="flex-1 flex flex-col overflow-hidden pt-16 lg:pt-0">
          <main className="flex-1 overflow-y-auto p-4 lg:p-6 custom-scrollbar bg-black/10">
            <div className="max-w-[1500px] mx-auto w-full">
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/cattle/:id" element={<CattleDetail />} />
                <Route path="/alerts" element={<Alerts />} />
                <Route path="/stress-test" element={<InterruptionControl />} />
                <Route path="/analytics" element={<MLAnalytics />} />
                <Route path="/console" element={<Console />} />
                <Route path="/settings" element={<Settings />} />
              </Routes>
            </div>
          </main>
        </div>
      </div>
      <style jsx>{`
        .custom-scrollbar::-webkit-scrollbar { width: 3px; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.03); border-radius: 10px; }
      `}</style>
    </BrowserRouter>
  );
}

export default App;
