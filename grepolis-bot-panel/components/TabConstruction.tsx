import React from 'react';
import { BotConfig, BUILDING_OPTIONS, BuildBlock } from '../types';
import { Card, Input, Select, Switch, Button } from './UIComponents';
import { Hammer, Plus, Trash2, LayoutGrid, Clock } from 'lucide-react';

interface TabConstructionProps {
  config: BotConfig;
  updateConfig: (newConfig: BotConfig) => void;
}

const TabConstruction: React.FC<TabConstructionProps> = ({ config, updateConfig }) => {
  const construction = config.construction;

  const handleChange = (key: keyof BotConfig['construction'], value: any) => {
    updateConfig({
      ...config,
      construction: { ...config.construction, [key]: value },
    });
  };

  const currentGroupBlocks = construction.blocks[construction.selectedGroup] || [];

  const addBlock = () => {
    const newBlock: BuildBlock = {
      id: Math.random().toString(36).substr(2, 9),
      building: 'Senado',
    };
    const newBlocks = {
      ...construction.blocks,
      [construction.selectedGroup]: [...currentGroupBlocks, newBlock]
    };
    handleChange('blocks', newBlocks);
  };

  const removeBlock = (blockId: string) => {
    const newBlocks = {
        ...construction.blocks,
        [construction.selectedGroup]: currentGroupBlocks.filter(b => b.id !== blockId)
    };
    handleChange('blocks', newBlocks);
  };

  const updateBlock = (blockId: string, field: keyof BuildBlock, value: any) => {
    const newGroupList = currentGroupBlocks.map(b => 
        b.id === blockId ? { ...b, [field]: value } : b
    );
    const newBlocks = {
        ...construction.blocks,
        [construction.selectedGroup]: newGroupList
    };
    handleChange('blocks', newBlocks);
  };

  return (
    <div className="space-y-6">
       <div className="flex items-center justify-between bg-slate-800/50 p-4 rounded-xl border border-slate-700">
        <div>
            <h2 className="text-xl font-semibold text-white">Construtor Automático</h2>
            <p className="text-sm text-slate-400">Gerencie filas de construção por grupos de cidades.</p>
        </div>
        <Switch 
            checked={construction.enabled} 
            onChange={(val) => handleChange('enabled', val)} 
            label={construction.enabled ? "Ativo" : "Inativo"}
        />
      </div>

      <div className={`space-y-6 transition-opacity ${construction.enabled ? 'opacity-100' : 'opacity-50 pointer-events-none'}`}>
        <Card>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <h4 className="text-sm font-medium text-emerald-400 flex items-center gap-2 mb-3">
                        <Clock size={16} /> Loop Geral (minutos)
                    </h4>
                    <div className="flex gap-4">
                        <Input 
                            type="number" label="Mínimo" value={construction.loopMin}
                            onChange={(e) => handleChange('loopMin', parseInt(e.target.value))}
                        />
                        <Input 
                            type="number" label="Máximo" value={construction.loopMax}
                            onChange={(e) => handleChange('loopMax', parseInt(e.target.value))}
                        />
                    </div>
                </div>
                <div>
                     <h4 className="text-sm font-medium text-emerald-400 flex items-center gap-2 mb-3">
                        <Hammer size={16} /> Intervalo Construções (segundos)
                    </h4>
                    <div className="flex gap-4">
                        <Input 
                            type="number" label="Mínimo" value={construction.intervalMin}
                            onChange={(e) => handleChange('intervalMin', parseInt(e.target.value))}
                        />
                        <Input 
                            type="number" label="Máximo" value={construction.intervalMax}
                            onChange={(e) => handleChange('intervalMax', parseInt(e.target.value))}
                        />
                    </div>
                </div>
            </div>
        </Card>

        <Card title="Grupos & Blocos de Construção">
            <div className="mb-6">
                <Select 
                    label="Configurar para o Grupo:"
                    value={construction.selectedGroup}
                    onChange={(e) => handleChange('selectedGroup', e.target.value)}
                    options={config.general.groups.map(g => ({ value: g.id, label: g.name }))}
                />
            </div>

            <div className="space-y-3">
                {currentGroupBlocks.length === 0 ? (
                    <div className="text-center py-8 text-slate-500 bg-slate-950/30 rounded-lg border border-slate-800 border-dashed">
                        Nenhum bloco de construção definido para este grupo.
                    </div>
                ) : (
                    currentGroupBlocks.map((block, index) => (
                        <div key={block.id} className="flex flex-col md:flex-row gap-4 items-end p-4 bg-slate-950 rounded-lg border border-slate-700 hover:border-slate-600 transition-colors">
                            <div className="flex-none flex items-center justify-center w-8 h-8 rounded-full bg-slate-800 text-slate-400 font-bold text-sm">
                                {index + 1}
                            </div>
                            <div className="flex-1 w-full">
                                <Select
                                    label="Prédio"
                                    value={block.building}
                                    onChange={(e) => updateBlock(block.id, 'building', e.target.value)}
                                    options={BUILDING_OPTIONS.map(b => ({ value: b, label: b }))}
                                    className="mb-0"
                                />
                            </div>
                            <div className="w-full md:w-32">
                                <Input 
                                    type="number" 
                                    label="Nível Alvo" 
                                    placeholder="Max"
                                    className="mb-0"
                                    value={block.levelTarget || ''}
                                    onChange={(e) => updateBlock(block.id, 'levelTarget', parseInt(e.target.value))}
                                />
                            </div>
                            <Button 
                                variant="danger" 
                                onClick={() => removeBlock(block.id)}
                                className="h-[42px] w-full md:w-auto"
                                title="Remover Bloco"
                            >
                                <Trash2 size={18} />
                            </Button>
                        </div>
                    ))
                )}
            </div>

            <div className="mt-6 pt-4 border-t border-slate-800">
                <Button onClick={addBlock} icon={<Plus size={18} />} className="w-full">
                    Adicionar Bloco de Construção
                </Button>
            </div>
        </Card>
      </div>
    </div>
  );
};

export default TabConstruction;