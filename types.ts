export interface Investor {
  id: number;
  name: string;
  tier: 'Sovereign' | 'Titan' | 'Vanguard';
  contribution: string;
  equity: string;
}

export interface IdeaResult {
  title: string;
  tagline: string;
  strategy: string[];
}

export enum SectionId {
  HERO = 'hero',
  THINKERS = 'thinkers',
  LEGACY = 'legacy',
  VAULT = 'vault',
  INVESTORS = 'investors',
  MEMBERSHIP = 'membership',
  CONTACT = 'contact',
}