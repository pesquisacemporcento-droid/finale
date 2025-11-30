import React, { useState } from 'react';
import { BotConfig } from '../types';
import { Card, Input, Button, Switch } from './UIComponents';
import { Save, FileJson, Upload, Plus, Trash2 } from 'lucide-react';

interface TabGeneralProps {
  config: BotConfig;
  updateConfig: (newConfig: BotConfig) => void;
}

const TabGeneral: React.FC<TabGeneralProps> = ({ config, updateConfig }) => {
  const [jsonModalOpen, setJsonModalOpen] = useState(false);
  const [importText, setImportText] = useState('');

  const handleGeneralChange = (key: keyof BotConfig['general'], value: any) => {
    updateConfig({
      ...config,
      general: { ...config.general, [key]: value },
    });
  };

  const toggleGroup = (id: string) => {
    const newGroups = config.general.groups.map(g => 
      g.id === id ? { ...g, active: !g.active } : g
    );
    handleGeneralChange('groups', newGroups);
  };

  const updateGroupName = (id: string, name: string) => {
    const newGroups = config.general.groups.map(g => 
      g.id === id ? { ...g, name } : g
    );
    handleGeneralChange('groups', newGroups);
  };

  const addGroup = () => {
    const newId = Math.random().toString(36).substr(2, 9);
    handleGeneralChange('groups', [
      ...config.general.groups,
      { id: newId, name: 'Novo Grupo', active: true }
    ]);
  };

  const removeGroup = (id: string) => {
    handleGeneralChange('groups', config.general.groups.filter(g => g.id !== id));
  };

  const handleImport = () => {
    try {
      const parsed = JSON.parse(importText);
      // Basic validation could go here
      updateConfig(parsed);
      setJsonModalOpen(false);
      setImportText('');
      alert('Configurações importadas com sucesso!');
    } catch (e) {
      alert('Erro ao importar JSON. Verifique o formato.');
    }
  };

  const handleExport = () => {
    setImportText(JSON.stringify(config, null, 2));
    setJsonModalOpen(true);
  };

  return (
    <div className="space-y-6">
      <Card title="Identificação">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input 
            label="ID do Jogador" 
            placeholder="Ex: 123456"
            value={config.general.playerId}
            onChange={(e) => handleGeneralChange('playerId', e.target.value)}
          />
          <Input 
            label="Mundo / Servidor" 
            placeholder="Ex: br75"
            value={config.general.world}
            onChange={(e) => handleGeneralChange('world', e.target.value)}
          />
        </div>
      </Card>

      <Card title="Grupos de Cidades">
        <div className="space-y-4">
          {config.general.groups.map((group) => (
            <div key={group.id} className="flex items-center gap-3 p-3 bg-slate-950/50 rounded-lg border border-slate-800">
              <Switch 
                checked={group.active} 
                onChange={() => toggleGroup(group.id)} 
              />
              <input
                type="text"
                value={group.name}
                onChange={(e) => updateGroupName(group.id, e.target.value)}
                className="flex-1 bg-transparent border-b border-transparent focus:border-emerald-500 focus:outline-none text-slate-200 px-2 py-1"
              />
              <button 
                onClick={() => removeGroup(group.id)}
                className="p-2 text-slate-500 hover:text-red-400 transition-colors"
                title="Remover grupo"
              >
                <Trash2 size={18} />
              </button>
            </div>
          ))}
          <Button onClick={addGroup} variant="secondary" icon={<Plus size={16}/>} className="w-full border-dashed border-2 border-slate-700 bg-transparent hover:bg-slate-800">
            Adicionar Grupo
          </Button>
        </div>
      </Card>

      <Card title="Salvar Configurações">
        <div className="flex flex-wrap gap-4">
          <Button icon={<Save size={18} />} className="flex-1" onClick={() => alert('Configurações Salvas!')}>
            Salvar Tudo
          </Button>
          <Button icon={<FileJson size={18} />} variant="secondary" onClick={handleExport}>
            Exportar JSON
          </Button>
          <Button icon={<Upload size={18} />} variant="outline" onClick={() => { setImportText(''); setJsonModalOpen(true); }}>
            Importar JSON
          </Button>
        </div>
      </Card>

      {/* JSON Modal */}
      {jsonModalOpen && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
          <div className="bg-slate-900 border border-slate-700 rounded-xl w-full max-w-2xl p-6 shadow-2xl">
            <h3 className="text-xl font-bold text-white mb-4">Importar / Exportar Configurações</h3>
            <textarea
              className="w-full h-64 bg-slate-950 border border-slate-700 rounded-lg p-4 text-xs font-mono text-slate-300 focus:ring-emerald-500 focus:border-emerald-500 mb-4"
              value={importText}
              onChange={(e) => setImportText(e.target.value)}
              placeholder="Cole o JSON aqui..."
            ></textarea>
            <div className="flex justify-end gap-3">
              <Button variant="secondary" onClick={() => setJsonModalOpen(false)}>Cancelar</Button>
              <Button onClick={handleImport}>Aplicar JSON</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TabGeneral;