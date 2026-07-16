import { UserRole } from '../types';
import { HardHat, Compass, Shield, LogOut, Building2 } from 'lucide-react';

interface HeaderProps {
  currentRole: UserRole;
  canDownload?: boolean;
  onLogout: () => void;
}

export default function Header({ currentRole, canDownload = false, onLogout }: HeaderProps) {
  const getRoleDetails = (role: UserRole) => {
    switch (role) {
      case 'impresa':
        return {
          title: 'EDIL VANNI (Impresa)',
          icon: HardHat,
          badgeColor: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
          indicatorColor: 'bg-amber-500'
        };
      case 'direttore':
        return {
          title: 'Direttore dei Lavori',
          icon: Compass,
          badgeColor: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
          indicatorColor: 'bg-blue-500'
        };
      case 'cse':
        return {
          title: 'Coordinatore Sicurezza (CSE)',
          icon: Shield,
          badgeColor: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
          indicatorColor: 'bg-emerald-500'
        };
    }
  };

  const details = getRoleDetails(currentRole);
  const IconComponent = details.icon;

  return (
    <header className="bg-slate-900 border-b border-slate-800 text-white sticky top-0 z-50 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Brand/Logo Section */}
          <div className="flex items-center space-x-3">
            <div className="flex items-center justify-center p-2 bg-amber-500/10 rounded-lg border border-amber-500/20 text-amber-400">
              <Building2 className="h-5 w-5" />
            </div>
            <div>
              <span className="font-display font-bold text-lg tracking-wider block">
                AETERNA
              </span>
              <span className="text-[10px] uppercase tracking-widest text-slate-400 -mt-1 block">
                Costruzioni & Sicurezza
              </span>
            </div>
          </div>

          {/* User Details & Logout Section */}
          <div className="flex items-center space-x-4">
            {/* Download permission mode badge */}
            <div className={`hidden md:flex items-center space-x-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border ${
              canDownload 
                ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' 
                : 'bg-slate-800 text-slate-400 border-slate-700/60'
            }`}>
              <span>{canDownload ? 'Full Access' : 'Sola Lettura'}</span>
            </div>

            {/* Authenticated User Badge */}
            <div className={`hidden sm:flex items-center space-x-2 px-3 py-1.5 rounded-full border text-xs font-semibold ${details.badgeColor}`}>
              <span className={`h-2 w-2 rounded-full ${details.indicatorColor} animate-pulse`}></span>
              <IconComponent className="h-3.5 w-3.5" />
              <span>{details.title}</span>
            </div>

            {/* Mobile simplified badge */}
            <div className={`sm:hidden flex items-center justify-center p-1.5 rounded-full border ${details.badgeColor}`}>
              <IconComponent className="h-4 w-4" />
            </div>

            {/* Logout Button */}
            <button
              onClick={onLogout}
              id="logout-btn"
              title="Disconnetti"
              className="flex items-center space-x-1 px-3 py-1.5 rounded-lg border border-slate-700 bg-slate-800 hover:bg-slate-700/60 text-slate-300 hover:text-white transition-all text-xs cursor-pointer"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Esci</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
