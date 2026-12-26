import type { AssetSource } from '@/lib/assets';

export interface KsaPrinciple {
  title: string;
  text: string;
}

export interface KsaStat {
  value: number;
  from: number;
  suffix: string;
  label: string;
}

export interface KsaCourtPlan {
  name: string;
  lines: string[];
}

export interface KsaAthleteItem {
  id: string;
  name: string;
  src: AssetSource;
  offsetY: number;
}

export interface KsaProjectDiscipline {
  en: string;
  ar: string;
}

export interface KsaProjectItem {
  id: string;
  name: string;
  nameAr?: string;
  logo?: AssetSource;
  cover?: AssetSource;
  gallery: AssetSource[];
  location?: string;
  locationAr?: string;
  category?: string;
  categoryAr?: string;
  description?: string;
  descriptionAr?: string;
  status?: 'completed' | 'contracted';
  statusLabel?: string;
  statusLabelAr?: string;
  disciplines?: KsaProjectDiscipline[];
}

export interface KsaPartnerItem {
  id: string;
  label: string;
  src: AssetSource;
  size: string;
}

export interface KsaNavLinkItem {
  label: string;
  sectionId: string;
}
