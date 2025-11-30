import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import TabGeneral from './components/TabGeneral';
import TabFarm from './components/TabFarm';
import TabConstruction from './components/TabConstruction';
import { BotConfig, DEFAULT_GROUPS } from './types';
import { Ship, Landmark } from 'lucide-react';

const App: React.FC = () => {
  const [isBotActive, setIsBotActive] = useState(false);
  const [activeTab, setActiveTab] = useState('geral');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [config, setConfig] = useState<BotConfig>({
    general: {
      playerId: '',
      world: '',
      groups: DEFAULT_GROUPS,
    },
    farm: {
      enabled: false,
      loopMin: 10,
      loopMax: 15,
      farmTime: '10',
      variationMin: 2,
      variationMax: 8,
      autoSelectAll: true,
      useCaptain: false,
    },
    construction: {
      enabled: false,
      loopMin: 5,
      loopMax: 15,
      intervalMin: 10,
      intervalMax: 60,
      selectedGroup: 'all',
      blocks: {},
    },
  });

  const renderContent = () => {
    switch (activeTab) {
      case 'geral':
        return <TabGeneral config={config} updateConfig={setConfig} />;
      case 'farm':
        return <TabFarm config={config} updateConfig={setConfig} />;
      case 'construcao':
        return <TabConstruction config={config} updateConfig={setConfig} />;
      case 'cultura':
        return (
            <div className="flex flex-col items-center justify-center h-96 text-slate-500">
                <Landmark size={64} className="mb-4 opacity-20" />
                <h3 className="text-xl font-medium mb-2">Módulo de Cultura</h3>
                <p>Em desenvolvimento...</p>
            </div>
        );
      case 'nc':
        return (
             <div className="flex flex-col items-center justify-center h-96 text-slate-500">
                <Ship size={64} className="mb-4 opacity-20" />
                <h3 className="text-xl font-medium mb-2">Navio Colonizador (NC)</h3>
                <p>Em desenvolvimento...</p>
            </div>
        );
      default:
        return <div>Selecione uma aba</div>;
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col">
      <Header 
        isBotActive={isBotActive} 
        toggleBot={() => setIsBotActive(!isBotActive)} 
        sidebarOpen={sidebarOpen}
        toggleSidebar={() => setSidebarOpen(!sidebarOpen)}
      />
      
      <div className="flex flex-1 overflow-hidden">
        <Sidebar activeTab={activeTab} setActiveTab={(t) => { setActiveTab(t); setSidebarOpen(false); }} isOpen={sidebarOpen} />
        
        <main className="flex-1 overflow-y-auto p-4 lg:p-8 relative w-full">
          <div className="max-w-4xl mx-auto pb-20">
            {renderContent()}
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;