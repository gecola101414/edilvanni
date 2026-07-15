import { useState, useEffect } from 'react';
import { UserRole } from './types';
import LoginScreen from './components/LoginScreen';
import Header from './components/Header';
import { 
  FolderOpen, 
  ExternalLink, 
  Construction
} from 'lucide-react';

export default function App() {
  const [currentRole, setCurrentRole] = useState<UserRole | null>(null);
  const [loading, setLoading] = useState(true);

  // Check login on startup
  useEffect(() => {
    const storedRole = localStorage.getItem('modignai_cantiere_role');
    if (storedRole && ['impresa', 'direttore', 'cse'].includes(storedRole)) {
      setCurrentRole(storedRole as UserRole);
    }
    setLoading(false);
  }, []);

  const handleLogin = (role: UserRole) => {
    setCurrentRole(role);
    localStorage.setItem('modignai_cantiere_role', role);
  };

  const handleLogout = () => {
    setCurrentRole(null);
    localStorage.removeItem('modignai_cantiere_role');
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-950 text-white">
        <div className="flex flex-col items-center space-y-4">
          <div className="w-10 h-10 border-4 border-amber-500 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-sm tracking-wider font-mono text-slate-400">CARICAMENTO PORTALE...</p>
        </div>
      </div>
    );
  }

  if (!currentRole) {
    return <LoginScreen onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans selection:bg-amber-500/30">
      {/* Navigation Header */}
      <Header currentRole={currentRole} onLogout={handleLogout} />

      {/* Main Content Dashboard */}
      <main className="flex-1 flex items-center justify-center p-4 sm:p-6 lg:p-8">
        
        <div className="max-w-2xl w-full space-y-6">
          {/* Welcome Info bar */}
          <div className="bg-slate-900 text-white p-4 rounded-xl border border-slate-800 shadow-md flex items-center justify-between gap-4 animate-fade-in text-xs">
            <div className="flex items-center space-x-2">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="font-bold">IMPRESA ESECUTRICE: <span className="text-amber-400 font-extrabold uppercase">EDIL VANNI</span></span>
            </div>
            <div className="hidden sm:flex items-center space-x-1.5 text-slate-400">
              <Construction className="h-3.5 w-3.5 text-amber-500" />
              <span>Cantiere Attivo</span>
            </div>
          </div>

          {/* FASCICOLO DELL'OPERA CARD */}
          <section className="bg-gradient-to-br from-amber-500 to-amber-600 rounded-3xl p-6 sm:p-10 text-slate-950 shadow-xl border border-amber-400/30 flex flex-col items-center text-center space-y-6 relative overflow-hidden animate-fade-in" id="fascicolo-opera-section">
            <div className="absolute inset-0 opacity-5 pointer-events-none">
              <div className="absolute inset-0" style={{
                backgroundImage: 'radial-gradient(circle, #0f172a 1px, transparent 1px)',
                backgroundSize: '20px 20px'
              }}></div>
            </div>

            <div className="space-y-3 z-10">
              <div className="inline-flex items-center space-x-2 px-3 py-1 bg-slate-950/15 rounded-full text-xs font-bold tracking-wider uppercase">
                <FolderOpen className="h-4.5 w-4.5" />
                <span>Documentazione Ufficiale</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold font-display tracking-tight leading-none pt-2">
                Fascicolo dell'Opera
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-slate-900/90 max-w-md mx-auto font-medium">
                Accedi direttamente alla cartella sicura di coordinamento per visualizzare piani di sicurezza, verbali di sopralluogo, schede tecniche ed elaborati grafici.
              </p>
            </div>

            <div className="w-full pt-2 z-10">
              <a
                href="https://workdrive.zohopublic.eu/folder/ekqyn217cc99a7aec49d9a5efe7df9ac2ae17?layout=list"
                target="_blank"
                rel="noopener noreferrer"
                id="open-fascicolo-btn"
                className="w-full inline-flex items-center justify-center space-x-3 px-8 py-5 bg-slate-900 hover:bg-slate-950 text-white font-extrabold rounded-2xl shadow-2xl transition-all duration-200 transform hover:-translate-y-1 cursor-pointer text-base"
              >
                <span>Apri Fascicolo dell'Opera</span>
                <ExternalLink className="h-5 w-5" />
              </a>
            </div>

            <div className="text-[11px] font-bold text-slate-900/75 flex justify-center space-x-4">
              <span>Cartella Zoho WorkDrive</span>
              <span>•</span>
              <span>Layout ad Elenco</span>
            </div>
          </section>
        </div>

      </main>

      {/* Bottom status/footer */}
      <footer className="bg-slate-900 border-t border-slate-800 text-slate-400 py-6 text-center text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-1">
          <p className="font-semibold font-display text-white tracking-wider text-xs uppercase">
            PORTALE CANTIERE AETERNA — Area Privata & Riservata
          </p>
          <p className="text-slate-500 text-[11px]">
            Conforme al D.Lgs. 81/2008. Accesso protetto e tracciato per ragioni di sicurezza.
          </p>
        </div>
      </footer>
    </div>
  );
}
