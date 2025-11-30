import React from 'react';
import { Switch } from './UIComponents';
import { Activity, Menu, X } from 'lucide-react';

interface HeaderProps {
  isBotActive: boolean;
  toggleBot: () => void;
  sidebarOpen: boolean;
  toggleSidebar: () => void;
}

const Header: React.FC<HeaderProps> = ({ isBotActive, toggleBot, sidebarOpen, toggleSidebar }) => {
  return (
    <header className="h-[60px] bg-slate-900/80 backdrop-blur-md border-b border-slate-800 flex items-center justify-between px-4 lg:px-8 sticky top-0 z-50">
      <div className="flex items-center gap-4">
        <button 
          onClick={toggleSidebar}
          className="lg:hidden text-slate-300 hover:text-white"
        >
          {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
        <div className="flex items-center gap-2">
           <div className="bg-emerald-500/10 p-1.5 rounded-lg border border-emerald-500/20">
             <Activity size={20} className="text-emerald-400" />
           </div>
           <h1 className="text-lg font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400 hidden sm:block">
             Grepolis Bot
           </h1>
        </div>
      </div>

      <div className="flex items-center gap-4 sm:gap-6">
        <div className="hidden sm:flex items-center gap-2">
          <span className="relative flex h-3 w-3">
            <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${isBotActive ? 'bg-emerald-400' : 'bg-red-400'}`}></span>
            <span className={`relative inline-flex rounded-full h-3 w-3 ${isBotActive ? 'bg-emerald-500' : 'bg-red-500'}`}></span>
          </span>
          <span className={`text-xs font-mono font-medium ${isBotActive ? 'text-emerald-400' : 'text-slate-400'}`}>
            Status: {isBotActive ? 'ONLINE' : 'OFFLINE'}
          </span>
        </div>

        <div className="h-8 w-px bg-slate-700 hidden sm:block"></div>

        <div className="flex items-center gap-3">
          <span className="text-sm font-medium text-slate-300 hidden sm:block">Bot Ativo</span>
          <Switch checked={isBotActive} onChange={toggleBot} />
        </div>
      </div>
    </header>
  );
};

export default Header;