import { useState, useEffect } from 'react';
import { UserRole } from './types';
import LoginScreen from './components/LoginScreen';
import Header from './components/Header';
import { 
  FolderOpen, 
  ArrowLeft, 
  ShieldCheck, 
  Lock, 
  Ban, 
  Download, 
  Construction,
  AlertTriangle
} from 'lucide-react';

export default function App() {
  const [currentRole, setCurrentRole] = useState<UserRole | null>(null);
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState<'dashboard' | 'viewer'>('dashboard');
  const [securityAlert, setSecurityAlert] = useState<string | null>(null);

  // Check login on startup
  useEffect(() => {
    const storedRole = localStorage.getItem('modignai_cantiere_role');
    if (storedRole && ['impresa', 'direttore', 'cse'].includes(storedRole)) {
      setCurrentRole(storedRole as UserRole);
    }
    setLoading(false);
  }, []);

  // Set up security event listeners (Right click & shortcuts protection)
  useEffect(() => {
    const handleContextMenu = (e: MouseEvent) => {
      e.preventDefault();
      triggerAlert("Funzione Click Destro disabilitata per motivi di sicurezza.");
    };

    const handleCopyCut = (e: Event) => {
      e.preventDefault();
      triggerAlert("La copia di testi e contenuti è disabilitata.");
    };

    const handleDragStart = (e: Event) => {
      e.preventDefault();
    };

    const handleBeforePrint = () => {
      triggerAlert("La stampa del documento è stata inibita per proteggere la riservatezza.");
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      // Print command (Ctrl+P, Cmd+P, Ctrl+Shift+P, etc.)
      if ((e.ctrlKey || e.metaKey) && (e.key === 'p' || e.key === 'P')) {
        e.preventDefault();
        triggerAlert("La stampa del documento è stata inibita per proteggere la riservatezza del cantiere.");
      }
      // Save command (Ctrl+S or Cmd+S)
      if ((e.ctrlKey || e.metaKey) && (e.key === 's' || e.key === 'S')) {
        e.preventDefault();
        triggerAlert("Il salvataggio diretto dei file è bloccato in modalità Sola Lettura.");
      }
      // Copy / Cut commands (Ctrl+C / Cmd+C, Ctrl+X / Cmd+X)
      if ((e.ctrlKey || e.metaKey) && (e.key === 'c' || e.key === 'C' || e.key === 'x' || e.key === 'X')) {
        e.preventDefault();
        triggerAlert("La copia di testi e immagini è stata bloccata.");
      }
      // Devtools (Ctrl+Shift+I or F12)
      if (e.key === 'F12' || ((e.ctrlKey || e.metaKey) && e.shiftKey && (e.key === 'i' || e.key === 'I'))) {
        e.preventDefault();
        triggerAlert("L'ispezione della sorgente è riservata agli amministratori Aeterna.");
      }
    };

    if (view === 'viewer') {
      window.addEventListener('contextmenu', handleContextMenu);
      window.addEventListener('keydown', handleKeyDown);
      window.addEventListener('copy', handleCopyCut);
      window.addEventListener('cut', handleCopyCut);
      window.addEventListener('dragstart', handleDragStart);
      window.addEventListener('beforeprint', handleBeforePrint);
    }

    return () => {
      window.removeEventListener('contextmenu', handleContextMenu);
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('copy', handleCopyCut);
      window.removeEventListener('cut', handleCopyCut);
      window.removeEventListener('dragstart', handleDragStart);
      window.removeEventListener('beforeprint', handleBeforePrint);
    };
  }, [view]);

  const triggerAlert = (message: string) => {
    setSecurityAlert(message);
    // Auto-dismiss after 4 seconds
    setTimeout(() => {
      setSecurityAlert(null);
    }, 4000);
  };

  const handleLogin = (role: UserRole) => {
    setCurrentRole(role);
    localStorage.setItem('modignai_cantiere_role', role);
    setView('dashboard');
  };

  const handleLogout = () => {
    setCurrentRole(null);
    localStorage.removeItem('modignai_cantiere_role');
    setView('dashboard');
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
    <div className={`bg-slate-50 flex flex-col font-sans select-none selection:bg-transparent ${view === 'viewer' ? 'h-screen overflow-hidden' : 'min-h-screen'}`}>
      {/* Dynamic Header */}
      <Header currentRole={currentRole} onLogout={handleLogout} />

      {/* Persistent floating Security Alert Notification */}
      {securityAlert && (
        <div className="fixed top-20 right-4 z-[9999] max-w-sm bg-slate-900 border-l-4 border-amber-500 text-white p-4 rounded-xl shadow-2xl flex items-start space-x-3 animate-bounce">
          <AlertTriangle className="h-5 w-5 text-amber-500 shrink-0 mt-0.5" />
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-amber-500">Avviso di Sicurezza</p>
            <p className="text-xs text-slate-300 mt-1">{securityAlert}</p>
          </div>
        </div>
      )}

      {view === 'dashboard' ? (
        /* MAIN DASHBOARD SCREEN */
        <main className="flex-1 flex items-center justify-center p-4 sm:p-6 lg:p-8">
          <div className="max-w-2xl w-full space-y-6">
            
            {/* Cantiere Info Bar */}
            <div className="bg-slate-900 text-white p-4 rounded-xl border border-slate-800 shadow-md flex items-center justify-between gap-4 animate-fade-in text-xs">
              <div className="flex items-center space-x-2">
                <span className="flex h-2 w-2 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                <span className="font-bold">
                  IMPRESA ESECUTRICE: <span className="text-amber-400 font-extrabold uppercase">EDIL VANNI</span>
                </span>
              </div>
              <div className="hidden sm:flex items-center space-x-1.5 text-slate-400">
                <Construction className="h-3.5 w-3.5 text-amber-500" />
                <span>Cantiere Attivo</span>
              </div>
            </div>

            {/* MAIN PORTAL ACCORDION CARD */}
            <section className="bg-gradient-to-br from-amber-500 to-amber-600 rounded-3xl p-6 sm:p-10 text-slate-950 shadow-xl border border-amber-400/30 flex flex-col items-center text-center space-y-6 relative overflow-hidden animate-fade-in">
              <div className="absolute inset-0 opacity-5 pointer-events-none">
                <div className="absolute inset-0" style={{
                  backgroundImage: 'radial-gradient(circle, #0f172a 1px, transparent 1px)',
                  backgroundSize: '20px 20px'
                }}></div>
              </div>

              <div className="space-y-3 z-10">
                <div className="inline-flex items-center space-x-2 px-3 py-1 bg-slate-950/15 rounded-full text-xs font-bold tracking-wider uppercase">
                  <FolderOpen className="h-4.5 w-4.5" />
                  <span>Documentazione Protetta</span>
                </div>
                <h2 className="text-3xl sm:text-4xl font-extrabold font-display tracking-tight leading-none pt-2">
                  Fascicolo dell'Opera
                </h2>
                <p className="text-sm sm:text-base leading-relaxed text-slate-900/90 max-w-md mx-auto font-medium">
                  Accedi in modalità Sola Lettura Sicura per esaminare piani di sicurezza, verbali, foto, schede tecniche ed elaborati grafici del cantiere.
                </p>
              </div>

              <div className="w-full pt-2 z-10">
                <button
                  onClick={() => setView('viewer')}
                  id="open-secure-viewer-btn"
                  className="w-full inline-flex items-center justify-center space-x-3 px-8 py-5 bg-slate-900 hover:bg-slate-950 text-white font-extrabold rounded-2xl shadow-2xl transition-all duration-200 transform hover:-translate-y-1 cursor-pointer text-base"
                >
                  <Lock className="h-5 w-5 text-amber-400" />
                  <span>Accedi al Fascicolo dell'Opera</span>
                </button>
              </div>

              <div className="text-[11px] font-bold text-slate-900/75 flex justify-center space-x-4">
                <span>Crittografia Attiva</span>
                <span>•</span>
                <span>Stampa Disabilitata</span>
                <span>•</span>
                <span>Sola Lettura</span>
              </div>
            </section>
          </div>
        </main>
      ) : (
        /* SECURE EMBEDDED DOCUMENT VIEWER SCREEN */
        <div className="flex-1 flex flex-col bg-slate-900 overflow-hidden animate-fade-in relative">
          
          {/* Custom Security Subheader for Viewer */}
          <div className="bg-slate-950 border-b border-slate-800 px-4 py-3 flex flex-col sm:flex-row items-center justify-between gap-3 shadow-md z-40">
            <div className="flex items-center space-x-3">
              <button
                onClick={() => setView('dashboard')}
                id="back-to-dashboard-btn"
                className="inline-flex items-center space-x-1.5 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white rounded-lg border border-slate-700 transition-colors text-xs cursor-pointer font-semibold"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Esci dal Fascicolo</span>
              </button>
              
              <div className="h-4 w-px bg-slate-800 hidden sm:block"></div>
              
              <div className="flex items-center space-x-2">
                <ShieldCheck className="h-4.5 w-4.5 text-emerald-400 shrink-0" />
                <span className="text-xs font-bold text-slate-200 tracking-wide font-display">
                  Visualizzatore Sicuro Sola Lettura
                </span>
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse hidden md:inline-block"></span>
              </div>
            </div>

            {/* Displaying active security constraints to reassure user */}
            <div className="flex items-center space-x-3 text-[11px] font-bold text-slate-400 font-mono">
              <span className="flex items-center space-x-1 px-2 py-1 bg-red-950/40 text-red-400 border border-red-900/30 rounded-lg">
                <Ban className="h-3.5 w-3.5" />
                <span>STAMPA INIBITA</span>
              </span>
              <span className="flex items-center space-x-1 px-2 py-1 bg-slate-800/80 text-slate-300 border border-slate-700/60 rounded-lg">
                <Download className="h-3.5 w-3.5" />
                <span>DOWNLOAD PROTETTO</span>
              </span>
            </div>
          </div>

          {/* Secure embedded iframe container */}
          <div className="flex-1 w-full bg-slate-950 relative overflow-hidden">
            <iframe
              src="https://workdrive.zohopublic.eu/folder/ekqyn217cc99a7aec49d9a5efe7df9ac2ae17?layout=list"
              className="absolute top-0 left-0 w-full h-full border-none shadow-inner"
              title="Fascicolo dell'Opera"
              sandbox="allow-scripts allow-same-origin allow-forms"
              referrerPolicy="no-referrer"
              id="secure-document-iframe"
            />
            
            {/* Top-Right Security Click Shield: Covers Zoho's action toolbar (download, print, three dots, share, settings)
                on both folder list and file preview modes, while leaving the top-left navigation (back, breadcrumbs) clickable. */}
            <div 
              onClick={() => triggerAlert("Operazione non consentita. La stampa, il download e la condivisione esterna sono inibiti per motivi di sicurezza del cantiere.")}
              className="absolute top-0 right-0 w-[calc(100%-150px)] h-[58px] z-50 cursor-not-allowed bg-transparent"
              title="Area protetta - Sola consultazione"
            />
            
            {/* Protective visual border to prevent direct access overlay */}
            <div className="absolute inset-x-0 bottom-0 h-2 bg-gradient-to-t from-slate-950 to-transparent pointer-events-none"></div>
          </div>

          <div className="bg-slate-950 text-slate-500 py-2.5 px-4 text-center text-[10px] font-medium border-t border-slate-900/80">
            I documenti visualizzati sono coperti dal segreto professionale. Qualsiasi riproduzione non autorizzata sarà perseguita ai sensi del D.Lgs. 81/08.
          </div>
        </div>
      )}

      {/* Footer (only visible on dashboard) */}
      {view === 'dashboard' && (
        <footer className="bg-slate-900 border-t border-slate-800 text-slate-400 py-6 text-center text-xs mt-auto">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-1">
            <p className="font-semibold font-display text-white tracking-wider text-xs uppercase">
              PORTALE CANTIERE AETERNA — Area Privata & Riservata
            </p>
            <p className="text-slate-500 text-[11px]">
              Conforme al D.Lgs. 81/2008. Accesso protetto e tracciato per ragioni di sicurezza.
            </p>
          </div>
        </footer>
      )}
    </div>
  );
}
