export type ChampionshipEmblemId =
  | 'psa'
  | 'cib'
  | 'egyptian-open'
  | 'wadi-degla'
  | 'black-ball'
  | 'el-gouna'
  | 'fiba'
  | 'fih';

export interface ChampionshipLogoItem {
  id: ChampionshipEmblemId;
  name: string;
  year: string;
}

export const CHAMPIONSHIPS_LIST: ChampionshipLogoItem[] = [
  {
    id: 'psa',
    name: 'PSA Squash Tour',
    year: '2025',
  },
  {
    id: 'cib',
    name: 'CIB Squash Open',
    year: '2024',
  },
  {
    id: 'egyptian-open',
    name: 'Egyptian Open',
    year: '2024',
  },
  {
    id: 'wadi-degla',
    name: 'Wadi Degla Open',
    year: '2023',
  },
  {
    id: 'black-ball',
    name: 'Black Ball Squash Open',
    year: '2023',
  },
  {
    id: 'el-gouna',
    name: 'El Gouna International',
    year: '2023',
  },
  {
    id: 'fiba',
    name: 'FIBA U19 World Cup',
    year: 'Cairo Stadium',
  },
  {
    id: 'fih',
    name: 'FIH Hockey Qualifiers',
    year: 'Port Said',
  },
];
