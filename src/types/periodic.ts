// types/periodic.ts

export interface ElementData {
  number: number;
  symbol: string;
  name: string;
  category: string;
  xpos: number;
  ypos: number;
  mass: number;
  density?: number;
  melt?: number;
  boil?: number;
  discovered_by?: string;
  summary?: string;
  bohrModelImage?: string; 
  spectralImg: string;
  source: string;
}