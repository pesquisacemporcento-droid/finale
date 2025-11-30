import React from 'react';
import { BotConfig } from '../types';
import { Card, Input, Select, Switch } from './UIComponents';
import { Clock, MousePointer } from 'lucide-react';

interface TabFarmProps {
  config: BotConfig;
  updateConfig: (newConfig: BotConfig) => void;
}

const TabFarm: React.FC<TabFarmProps> = ({ config, updateConfig }) => {
  const handleChange = (key: keyof BotConfig['farm'], value: any) => {
    updateConfig({
      ...config,
      farm: { ...config.farm, [key]: value },
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between bg-slate-800/50 p-4 rounded-xl border border-slate-700">
        <div>
            <h2 className="text-xl font-semibold text-white">Automação de Farm</h2>
            <p className="text-sm text-slate-400">Coleta automática de recursos das aldeias bárbaras.</p>
        </div>
        <Switch 
            checked={config.farm.enabled} 
            onChange={(val) => handleChange('enabled', val)} 
            label={config.farm.enabled ? "Ativo" : "Inativo"}
        />
      </div>

      <div className={`space-y-6 transition-opacity ${config.farm.enabled ? 'opacity-100' : 'opacity-50 pointer-events-none'}`}>
        <Card title="Ciclos e Tempo">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                    <h4 className="text-sm font-medium text-emerald-400 flex items-center gap-2">
                        <Clock size={16} /> Loop Geral (minutos)
                    </h4>
                    <div className="flex gap-4">
                        <Input 
                            type="number" 
                            label="Mínimo" 
                            value={config.farm.loopMin}
                            onChange={(e) => handleChange('loopMin', parseInt(e.target.value))}
                        />
                        <Input 
                            type="number" 
                            label="Máximo" 
                            value={config.farm.loopMax}
                            onChange={(e) => handleChange('loopMax', parseInt(e.target.value))}
                        />
                    </div>
                </div>

                <div className="space-y-4">
                     <h4 className="text-sm font-medium text-emerald-400 flex items-center gap-2">
                        <MousePointer size={16} /> Opções de Coleta
                    </h4>
                    <Select
                        label="Tempo de Farm"
                        value={config.farm.farmTime}
                        onChange={(e) => handleChange('farmTime', e.target.value)}
                        options={[
                            { value: '5', label: '5 Minutos' },
                            { value: '10', label: '10 Minutos' },
                            { value: '20', label: '20 Minutos' },
                            { value: '40', label: '40 Minutos' },
                        ]}
                    />
                </div>
            </div>

            <div className="mt-6">
                <h4 className="text-sm font-medium text-slate-300 mb-3">Variação entre coletas (segundos)</h4>
                <div className="flex gap-4">
                    <Input 
                        type="number" 
                        label="Mínimo" 
                        value={config.farm.variationMin}
                        onChange={(e) => handleChange('variationMin', parseInt(e.target.value))}
                    />
                    <Input 
                        type="number" 
                        label="Máximo" 
                        value={config.farm.variationMax}
                        onChange={(e) => handleChange('variationMax', parseInt(e.target.value))}
                    />
                </div>
            </div>
        </Card>

        <Card title="Comportamento">
            <div className="space-y-4">
                <Switch 
                    checked={config.farm.autoSelectAll}
                    onChange={(val) => handleChange('autoSelectAll', val)}
                    label="Selecionar todas as aldeias automaticamente"
                />
                <Switch 
                    checked={config.farm.useCaptain}
                    onChange={(val) => handleChange('useCaptain', val)}
                    label="Usar Capitão (Visão geral das aldeias)"
                />
                
                <div className="bg-blue-900/20 border border-blue-900/50 p-3 rounded-lg mt-4">
                    <p className="text-xs text-blue-200">
                        <strong>Nota:</strong> O script abrirá a janela de aldeias bárbaras, selecionará todas as disponíveis (ou as configuradas) e clicará no botão de coleta automaticamente respeitando os intervalos de tempo definidos acima.
                    </p>
                </div>
            </div>
        </Card>
      </div>
    </div>
  );
};

export default TabFarm;