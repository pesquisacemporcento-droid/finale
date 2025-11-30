import React from 'react';
import { Settings, Wheat, Hammer, Landmark, Ship } from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  isOpen: boolean;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab, isOpen }) => {
  const menuItems = [
    { id: 'geral', label: 'Geral', icon: <Settings size={20} /> },
    { id: 'farm', label: 'Farm', icon: <Wheat size={20} /> },
    { id: 'construcao', label: 'Construção', icon: <Hammer size={20} /> },
    { id: 'cultura', label: 'Cultura', icon: <Landmark size={20} /> },
    { id: 'nc', label: 'Navio Col.', icon: <Ship size={20} /> },
  ];

  return (
    <aside className={`${isOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 fixed lg:static top-[60px] lg:top-0 left-0 h-[calc(100vh-60px)] lg:h-screen w-64 bg-slate-900 border-r border-slate-800 z-40 transition-transform duration-300 ease-in-out`}>
      <div className="flex flex-col h-full py-6">
        <nav className="flex-1 space-y-1 px-3">
          {menuItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 group ${
                  isActive 
                    ? 'bg-emerald-600/10 text-emerald-400 border border-emerald-500/20 shadow-[0_0_15px_-3px_rgba(16,185,129,0.2)]' 
                    : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
                }`}
              >
                <span className={`${isActive ? 'text-emerald-400' : 'text-slate-500 group-hover:text-slate-300'}`}>
                  {item.icon}
                </span>
                <span className="font-medium">{item.label}</span>
              </button>
            );
          })}
        </nav>
        
        <div className="px-6 pb-4">
          <div className="p-4 rounded-lg bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700">
            <p className="text-xs text-slate-400 text-center font-mono">v2.4.1-beta</p>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;