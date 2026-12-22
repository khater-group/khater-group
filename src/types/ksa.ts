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

export interface KsaProjectItem {
  id: string;
  name: string;
  logo: AssetSource;
  cover: AssetSource;
  gallery: AssetSource[];
  location?: string;
  category?: string;
  description?: string;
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
