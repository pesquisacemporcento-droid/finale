export type BuildingType =
  | 'Fazenda' | 'Serraria' | 'Pedreira' | 'Mina de prata' | 'Armazém'
  | 'Quartel' | 'Templo' | 'Mercado' | 'Porto' | 'Academia' | 'Muralha'
  | 'Gruta' | 'Teatro' | 'Termas' | 'Biblioteca' | 'Farol' | 'Torre'
  | 'Estátua Divina' | 'Oráculo' | 'Loja do Mercador' | 'Senado';

export interface CityGroup {
  id: string;
  name: string;
  active: boolean;
}

export interface BuildBlock {
  id: string;
  building: BuildingType;
  levelTarget?: number; // Optional, assumed based on context
}

export interface ConstructionConfig {
  enabled: boolean;
  loopMin: number;
  loopMax: number;
  intervalMin: number;
  intervalMax: number;
  selectedGroup: string;
  blocks: Record<string, BuildBlock[]>; // Keyed by Group ID
}

export interface FarmConfig {
  enabled: boolean;
  loopMin: number;
  loopMax: number;
  farmTime: '5' | '10' | '20' | '40'; // Minutes as string for select
  variationMin: number;
  variationMax: number;
  autoSelectAll: boolean;
  useCaptain: boolean;
}

export interface GeneralConfig {
  playerId: string;
  world: string;
  groups: CityGroup[];
}

export interface BotConfig {
  general: GeneralConfig;
  farm: FarmConfig;
  construction: ConstructionConfig;
}

export const DEFAULT_GROUPS: CityGroup[] = [
  { id: 'all', name: 'Todos', active: true },
  { id: 'def', name: 'Defesa', active: true },
  { id: 'atk', name: 'Ataque', active: true },
];

export const BUILDING_OPTIONS: BuildingType[] = [
  'Senado', 'Fazenda', 'Serraria', 'Pedreira', 'Mina de prata', 'Armazém',
  'Quartel', 'Templo', 'Mercado', 'Porto', 'Academia', 'Muralha',
  'Gruta', 'Teatro', 'Termas', 'Biblioteca', 'Farol', 'Torre',
  'Estátua Divina', 'Oráculo', 'Loja do Mercador'
];