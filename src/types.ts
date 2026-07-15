export type UserRole = 'impresa' | 'direttore' | 'cse';

export interface UserAccount {
  id: UserRole;
  name: string;
  fullName: string;
  description: string;
  iconName: string;
  badgeColor: string;
}

export interface SiteNote {
  id: string;
  role: UserRole;
  author: string;
  text: string;
  timestamp: string;
}

export interface CantiereInfo {
  nome: string;
  committente: string;
  ubicazione: string;
  importoLavori: string;
  dataInizio: string;
  dataFinePrevista: string;
  direttoreLavori: string;
  cseName: string;
  impresaEsecutrice: string;
}
