import type { AssetSource } from '@/lib/assets';

export type ClientDivisionKey = 'sports' | 'aquatics' | 'play' | 'scapes' | 'tech';

export interface ClientProjectItem {
  id: string;
  title: string;
  division: ClientDivisionKey;
  divisionLabel: string;
  year: string;
  location: string;
  scope: string;
  highlights: string[];
  image?: AssetSource | null;
}

export interface ClientProfile {
  id: string;
  name: string;
  sector: string;
  logo: AssetSource;
  summary: string;
  projects: ClientProjectItem[];
}
