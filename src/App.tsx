import { useState, useEffect, FormEvent } from 'react';
import { UserRole } from './types';
import Header from './components/Header';
import { 
  FolderOpen, 
  ArrowLeft, 
  ShieldCheck, 
  Lock, 
  Ban, 
  Download, 
  Construction,
  AlertTriangle,
  Building2,
  ExternalLink,
  MapPin,
  Briefcase,
  Eye,
  EyeOff,
  CheckCircle,
  X,
  Compass,
  Shield,
  HardHat,
  LockKeyhole
} from 'lucide-react';

interface Cantiere {
  id: string;
  nome: string;
  committente: string;
  ubicazione: string;
  descrizione: string;
  status: 'In Corso';
  badgeColor: string;
  indicatorColor: string;
  dettagliTecnici: string[];
  linkZoho: string;
  // Role specific passwords for DL and CSE of this project
  passwords: {
    direttore: string;
    cse: string;
  };
}

export default function App() {
  const [currentRole, setCurrentRole] = useState<UserRole | null>(null);
  const [canDownload, setCanDownload] = useState<boolean>(false);
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState<'landing' | 'viewer'>('landing');
  const [selectedCantiere, setSelectedCantiere] = useState<Cantiere | null>(null);
  const [selectedRoleForLogin, setSelectedRoleForLogin] = useState<UserRole | null>(null);
  const [passwordInput, setPasswordInput] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState<string | null>(null);
  const [securityAlert, setSecurityAlert] = useState<string | null>(null);

  // Active cantiere(s) as requested: "in prima pagina metti i cantieri attivi quelli non attivi inventati non metterli..."
  const cantieriAttivi: Cantiere[] = [
    {
      id: 'modignani',
      nome: 'Rifacimento tratto fognario via Modignani, 92 milano',
      committente: 'GREENECO SRL',
      ubicazione: 'Via Modignani, 92 - 20161 Milano (MI)',
      descrizione: 'Rifacimento del tratto fognario composto da 5 camerette per una lunghezza di circa 100 ml.',
      status: 'In Corso',
      badgeColor: 'bg-amber-500/10 text-amber-500 border-amber-500/20',
      indicatorColor: 'bg-emerald-500',
      dettagliTecnici: [
        'Intervento: Rifacimento condotte fognarie acque nere e meteoriche',
        'Lunghezza condotta: circa 100 metri lineari (100 ml)',
        'Camerette di ispezione: 5 pozzetti prefabbricati in cemento armato',
        'Stato lavori: In corso d\'opera'
      ],
      linkZoho: 'https://workdrive.zohopublic.eu/folder/ekqyn217cc99a7aec49d9a5efe7df9ac2ae17?layout=list',
      passwords: {
        direttore: 'modignani@2026',
        cse: 'modignani@2026'
      }
    }
  ];

  // Set first cantiere as highlighted by default
  useEffect(() => {
    if (cantieriAttivi.length > 0) {
      setSelectedCantiere(cantieriAttivi[0]);
    }
  }, []);

  // Check login on startup
  useEffect(() => {
    const storedRole = localStorage.getItem('modignai_cantiere_role');
    const storedCanDownload = localStorage.getItem('modignai_cantiere_can_download') === 'true';
    const storedView = localStorage.getItem('modignai_cantiere_view') as 'landing' | 'viewer';
    
    if (storedRole && ['impresa', 'direttore', 'cse'].includes(storedRole)) {
      setCurrentRole(storedRole as UserRole);
      setCanDownload(storedCanDownload);
      if (storedView) {
        setView(storedView);
      }
    }
    setLoading(false);
  }, []);

  // Set up security event listeners (Right click & shortcuts protection) - ONLY for read-only mode
  useEffect(() => {
    if (canDownload) {
      // Impresa with vanni@2026 password has full capabilities unlocked
      return;
    }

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
  }, [view, canDownload]);

  const triggerAlert = (message: string) => {
    setSecurityAlert(message);
    // Auto-dismiss after 4 seconds
    setTimeout(() => {
      setSecurityAlert(null);
    }, 4000);
  };

  const handleOpenLoginModal = (role: UserRole) => {
    setSelectedRoleForLogin(role);
    setPasswordInput('');
    setShowPassword(false);
    setLoginError(null);
  };

  const handleCloseLoginModal = () => {
    setSelectedRoleForLogin(null);
    setPasswordInput('');
    setLoginError(null);
  };

  const handleLoginSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!selectedCantiere || !selectedRoleForLogin) return;

    const password = passwordInput.trim();

    if (selectedRoleForLogin === 'impresa') {
      // Impresa login with vanni@2026 enables download/print privileges
      if (password === 'vanni@2026') {
        performLogin('impresa', true);
      } else if (password === 'modignani@2026') {
        // Impresa logged in with read-only
        performLogin('impresa', false);
      } else {
        setLoginError('Password errata per il ruolo Impresa. Usa "vanni@2026" (download abilitato) o "modignani@2026" (sola lettura).');
      }
    } else {
      // For DL or CSE, check dedicated passwords
      const correctPassword = selectedCantiere.passwords[selectedRoleForLogin];
      if (password === correctPassword) {
        performLogin(selectedRoleForLogin, false); // DL & CSE are always read-only/no-download
      } else {
        setLoginError(`Password errata per ${getRoleLabel(selectedRoleForLogin)}. Per questo cantiere usa la password dedicata.`);
      }
    }
  };

  const performLogin = (role: UserRole, hasDownloadPermission: boolean) => {
    setCurrentRole(role);
    setCanDownload(hasDownloadPermission);
    localStorage.setItem('modignai_cantiere_role', role);
    localStorage.setItem('modignai_cantiere_can_download', String(hasDownloadPermission));
    localStorage.setItem('modignai_cantiere_view', 'viewer');
    setView('viewer');
    setSelectedRoleForLogin(null);
  };

  const handleLogout = () => {
    setCurrentRole(null);
    setCanDownload(false);
    localStorage.removeItem('modignai_cantiere_role');
    localStorage.removeItem('modignai_cantiere_can_download');
    localStorage.removeItem('modignai_cantiere_view');
    setView('landing');
  };

  const getRoleLabel = (role: UserRole) => {
    switch (role) {
      case 'impresa': return 'Impresa (Edil Vanni)';
      case 'direttore': return 'Direttore dei Lavori (DL)';
      case 'cse': return 'Coordinatore Sicurezza (CSE)';
    }
  };

  const getRoleIcon = (role: UserRole) => {
    switch (role) {
      case 'impresa': return <HardHat className="h-5 w-5 text-amber-500" />;
      case 'direttore': return <Compass className="h-5 w-5 text-blue-500" />;
      case 'cse': return <Shield className="h-5 w-5 text-emerald-500" />;
    }
  };

  return (
    <div className={`bg-slate-50 flex flex-col font-sans ${canDownload ? '' : 'select-none selection:bg-transparent'} ${view === 'viewer' ? 'h-screen overflow-hidden' : 'min-h-screen'}`}>
      
      {/* App Header (visible in both view modes, acts differently if logged in) */}
      {currentRole ? (
        <Header currentRole={currentRole} canDownload={canDownload} onLogout={handleLogout} />
      ) : (
        <header className="bg-slate-900 border-b border-slate-800 text-white sticky top-0 z-50 shadow-md">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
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
              <div className="flex items-center space-x-2">
                <span className="flex h-2 w-2 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                <span className="text-[10px] uppercase tracking-widest text-emerald-400 font-mono font-bold">
                  Portale Attivo
                </span>
              </div>
            </div>
          </div>
        </header>
      )}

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

      {view === 'landing' ? (
        /* FIRST PAGE / LANDING: Choose active project and click role underneath */
        <main className="flex-1 max-w-4xl w-full mx-auto p-4 sm:p-6 lg:p-8 flex flex-col justify-center space-y-8 animate-fade-in">
          
          <div className="text-center space-y-3 max-w-xl mx-auto">
            <h1 className="text-3xl sm:text-4xl font-extrabold font-display tracking-tight text-slate-900">
              Fascicolo dell'Opera Digitale
            </h1>
            <p className="text-sm text-slate-600 leading-relaxed font-medium">
              Benvenuto nel portale sicuro di gestione documentale Aeterna. Seleziona il cantiere attivo ed esegui l'accesso con il tuo ruolo dedicato.
            </p>
          </div>

          {/* Cantieri Attivi Section */}
          <div className="space-y-5">
            <div className="flex items-center space-x-2 text-slate-800">
              <Construction className="h-5 w-5 text-amber-500" />
              <h2 className="text-lg font-bold font-display tracking-tight">Cantiere Attivo Selezionato:</h2>
            </div>

            {cantieriAttivi.map((cantiere) => {
              const isSelected = selectedCantiere?.id === cantiere.id;
              return (
                <div
                  key={cantiere.id}
                  onClick={() => setSelectedCantiere(cantiere)}
                  id={`cantiere-card-${cantiere.id}`}
                  className={`bg-white rounded-3xl border p-6 sm:p-8 transition-all duration-300 cursor-pointer text-left relative overflow-hidden ${
                    isSelected
                      ? 'border-amber-400 shadow-xl ring-2 ring-amber-400/20'
                      : 'border-slate-200/80 hover:border-slate-300 shadow-sm'
                  }`}
                >
                  {/* Subtle decorative background pattern */}
                  <div className="absolute inset-0 opacity-[0.02] pointer-events-none">
                    <div className="absolute inset-0" style={{
                      backgroundImage: 'radial-gradient(circle, #0f172a 1px, transparent 1px)',
                      backgroundSize: '24px 24px'
                    }}></div>
                  </div>

                  <div className="space-y-4 relative z-10">
                    <div className="flex justify-between items-center">
                      <span className="inline-flex items-center px-3 py-1 bg-amber-500/10 text-amber-700 border border-amber-500/20 rounded-full text-xs font-bold uppercase tracking-wider">
                        <span className="h-2 w-2 rounded-full bg-emerald-500 mr-2 animate-pulse"></span>
                        {cantiere.status}
                      </span>
                      <span className="text-[11px] font-mono font-bold text-slate-400">ID: {cantiere.id.toUpperCase()}</span>
                    </div>

                    <div className="space-y-2">
                      <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight font-display">
                        {cantiere.nome}
                      </h3>
                      <p className="text-sm text-slate-600 flex items-center gap-1.5 font-semibold">
                        <Building2 className="h-4 w-4 text-slate-400 shrink-0" />
                        <span>Committente: <strong className="text-slate-800">{cantiere.committente}</strong></span>
                      </p>
                      <p className="text-xs text-slate-500 flex items-center gap-1.5">
                        <MapPin className="h-4 w-4 text-slate-400 shrink-0" />
                        <span>{cantiere.ubicazione}</span>
                      </p>
                    </div>

                    <hr className="border-slate-100" />

                    {/* Scheda Lavoro Description */}
                    <div className="space-y-1 bg-slate-50 p-4 rounded-2xl border border-slate-100">
                      <h4 className="text-xs font-extrabold text-slate-400 uppercase tracking-widest font-mono">Scheda Lavoro</h4>
                      <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
                        {cantiere.descrizione}
                      </p>
                    </div>

                    {/* Technical details list - WITHOUT DL and CSE names */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                      {cantiere.dettagliTecnici.map((det, index) => (
                        <div key={index} className="flex items-center space-x-2 text-xs text-slate-600 font-medium bg-slate-100/50 px-3 py-2 rounded-xl">
                          <CheckCircle className="h-4.5 w-4.5 text-emerald-500 shrink-0" />
                          <span>{det}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Highlighted Cantiere Action - Choose Role Underneath */}
          {selectedCantiere && (
            <div className="bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-800 text-white space-y-6 shadow-xl relative overflow-hidden">
              <div className="space-y-1">
                <span className="text-[10px] uppercase font-mono font-bold tracking-widest text-amber-400">FASE SUCCESSIVA</span>
                <h3 className="text-lg font-bold font-display tracking-tight">
                  Accedi alla Documentazione di Cantiere
                </h3>
                <p className="text-xs text-slate-400">
                  Per procedere ed esaminare il Fascicolo dell'Opera, clicca sotto selezionando il tuo ruolo d'accesso:
                </p>
              </div>

              {/* Role Selection Buttons */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* 1. IMPRESA */}
                <button
                  onClick={() => handleOpenLoginModal('impresa')}
                  id="btn-login-as-impresa"
                  className="bg-slate-800 hover:bg-slate-750 border border-slate-700/60 hover:border-amber-500/50 p-4 rounded-2xl flex flex-col items-center text-center space-y-3 transition-all duration-200 group cursor-pointer"
                >
                  <div className="p-3 bg-amber-500/10 rounded-xl border border-amber-500/20 text-amber-400 group-hover:scale-110 transition-transform">
                    <HardHat className="h-6 w-6" />
                  </div>
                  <div>
                    <span className="block text-sm font-bold tracking-tight text-white">IMPRESA</span>
                    <span className="text-[10px] text-slate-400 block font-medium mt-0.5">EDIL VANNI</span>
                  </div>
                  <span className="text-[9px] text-emerald-400 font-mono font-bold bg-emerald-950/40 border border-emerald-900/30 px-2 py-0.5 rounded-full">
                    Download Abilitato
                  </span>
                </button>

                {/* 2. DIRETTORE DEI LAVORI */}
                <button
                  onClick={() => handleOpenLoginModal('direttore')}
                  id="btn-login-as-dl"
                  className="bg-slate-800 hover:bg-slate-750 border border-slate-700/60 hover:border-blue-500/50 p-4 rounded-2xl flex flex-col items-center text-center space-y-3 transition-all duration-200 group cursor-pointer"
                >
                  <div className="p-3 bg-blue-500/10 rounded-xl border border-blue-500/20 text-blue-400 group-hover:scale-110 transition-transform">
                    <Compass className="h-6 w-6" />
                  </div>
                  <div>
                    <span className="block text-sm font-bold tracking-tight text-white">DIRETTORE LAVORI</span>
                    <span className="text-[10px] text-slate-400 block font-medium mt-0.5">AETERNA STUDIO</span>
                  </div>
                  <span className="text-[9px] text-slate-400 font-mono font-bold bg-slate-900 border border-slate-700 px-2 py-0.5 rounded-full">
                    Sola Lettura Sicura
                  </span>
                </button>

                {/* 3. COORDINATORE SICUREZZA */}
                <button
                  onClick={() => handleOpenLoginModal('cse')}
                  id="btn-login-as-cse"
                  className="bg-slate-800 hover:bg-slate-750 border border-slate-700/60 hover:border-emerald-500/50 p-4 rounded-2xl flex flex-col items-center text-center space-y-3 transition-all duration-200 group cursor-pointer"
                >
                  <div className="p-3 bg-emerald-500/10 rounded-xl border border-emerald-500/20 text-emerald-400 group-hover:scale-110 transition-transform">
                    <Shield className="h-6 w-6" />
                  </div>
                  <div>
                    <span className="block text-sm font-bold tracking-tight text-white">COORD. SICUREZZA</span>
                    <span className="text-[10px] text-slate-400 block font-medium mt-0.5">CSE Cantiere</span>
                  </div>
                  <span className="text-[9px] text-slate-400 font-mono font-bold bg-slate-900 border border-slate-700 px-2 py-0.5 rounded-full">
                    Sola Lettura Sicura
                  </span>
                </button>
              </div>
            </div>
          )}

          {/* Secure login modal overlay */}
          {selectedRoleForLogin && selectedCantiere && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
              <div 
                className="bg-slate-900 border border-slate-800 rounded-3xl max-w-md w-full shadow-2xl relative text-white"
                id="login-modal-box"
              >
                {/* Close Button */}
                <button 
                  onClick={handleCloseLoginModal}
                  className="absolute top-4 right-4 text-slate-400 hover:text-white transition-colors cursor-pointer"
                  title="Chiudi"
                >
                  <X className="h-5 w-5" />
                </button>

                <form onSubmit={handleLoginSubmit} className="p-6 sm:p-8 space-y-5">
                  <div className="flex items-center space-x-3 pb-2 border-b border-slate-800">
                    <div className="p-2.5 bg-amber-500/10 rounded-xl border border-amber-500/20">
                      <LockKeyhole className="h-5 w-5 text-amber-500" />
                    </div>
                    <div>
                      <h4 className="text-base font-bold font-display text-white">Richiesta Credenziali</h4>
                      <p className="text-[10px] text-slate-400 uppercase tracking-widest font-mono">Accesso Protetto</p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <p className="text-xs text-slate-300 leading-relaxed">
                      Stai accedendo come <strong className="text-amber-400 font-bold">{getRoleLabel(selectedRoleForLogin)}</strong> per il cantiere:
                    </p>
                    <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                      <p className="text-xs font-bold text-white leading-tight font-display">
                        {selectedCantiere.nome}
                      </p>
                      <p className="text-[10px] text-slate-500 mt-1">Committente: {selectedCantiere.committente}</p>
                    </div>
                  </div>

                  {/* Password Input field */}
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <label className="text-xs font-bold text-slate-300 uppercase tracking-wide">
                        Inserisci Password d'Accesso
                      </label>
                      <span className="text-[9px] font-mono text-slate-500">
                        {selectedRoleForLogin === 'impresa' ? 'Password globale' : 'Password dedicata cantiere'}
                      </span>
                    </div>

                    <div className="relative rounded-xl shadow-sm">
                      <input
                        type={showPassword ? 'text' : 'password'}
                        value={passwordInput}
                        onChange={(e) => setPasswordInput(e.target.value)}
                        placeholder="Password di sicurezza"
                        required
                        className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-sm text-white focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent font-mono placeholder-slate-600 transition-all"
                        id="password-modal-input"
                        autoFocus
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-500 hover:text-slate-300 cursor-pointer"
                      >
                        {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>

                    {loginError && (
                      <div className="p-3 bg-red-950/50 border border-red-900/30 rounded-xl flex items-start space-x-2 text-[11px] text-red-200">
                        <AlertTriangle className="h-4 w-4 text-red-400 shrink-0 mt-0.5" />
                        <span>{loginError}</span>
                      </div>
                    )}
                  </div>

                  {/* Dynamic Help Privileges Note inside the Modal */}
                  <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 text-[10.5px] leading-relaxed text-slate-400 space-y-1.5 font-medium">
                    <span className="font-bold text-[11px] text-slate-300 block uppercase tracking-wider">Note Autorizzative:</span>
                    {selectedRoleForLogin === 'impresa' ? (
                      <p>
                        Usa la password <code className="text-amber-400 font-bold bg-slate-900 px-1 py-0.5 rounded">vanni@2026</code> per abilitare la stampa e il download di file e tavole grafiche. In alternativa, puoi usare <code className="text-slate-300 bg-slate-900 px-1 py-0.5 rounded">modignani@2026</code> per accedere in sola lettura protetta.
                      </p>
                    ) : (
                      <p>
                        La password d'accesso dedicata è <code className="text-amber-400 bg-slate-900 px-1 py-0.5 rounded">modignani@2026</code>. Questo ruolo accede in modalità Sola Lettura Sicura (copia, stampa e download sono bloccati).
                      </p>
                    )}
                  </div>

                  {/* Modal Action Buttons */}
                  <div className="flex space-x-3 pt-2">
                    <button
                      type="button"
                      onClick={handleCloseLoginModal}
                      className="w-1/2 py-3 border border-slate-800 hover:bg-slate-800 text-slate-300 hover:text-white rounded-xl text-xs font-bold transition-all cursor-pointer uppercase tracking-wider"
                    >
                      Annulla
                    </button>
                    <button
                      type="submit"
                      id="modal-submit-login-btn"
                      className="w-1/2 py-3 bg-amber-500 hover:bg-amber-600 text-slate-950 rounded-xl text-xs font-extrabold shadow-lg transition-all transform hover:-translate-y-0.5 cursor-pointer uppercase tracking-wider"
                    >
                      Conferma Accesso
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}
        </main>
      ) : (
        /* SECURE EMBEDDED DOCUMENT VIEWER SCREEN */
        <div className="flex-1 flex flex-col bg-slate-900 overflow-hidden animate-fade-in relative">
          
          {/* Custom Security Subheader for Viewer */}
          <div className="bg-slate-950 border-b border-slate-800 px-4 py-3 flex flex-col sm:flex-row items-center justify-between gap-3 shadow-md z-40">
            <div className="flex items-center space-x-3">
              <button
                onClick={() => {
                  setView('landing');
                  localStorage.setItem('modignai_cantiere_view', 'landing');
                }}
                id="back-to-dashboard-btn"
                className="inline-flex items-center space-x-1.5 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white rounded-lg border border-slate-700 transition-colors text-xs cursor-pointer font-semibold"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Indietro ai Cantieri</span>
              </button>
              
              <div className="h-4 w-px bg-slate-800 hidden sm:block"></div>
              
              <div className="flex flex-col">
                <div className="flex items-center space-x-1.5">
                  <ShieldCheck className={`h-4 w-4 shrink-0 ${canDownload ? 'text-emerald-400' : 'text-amber-400'}`} />
                  <span className="text-xs font-bold text-slate-200 tracking-wide font-display">
                    Fascicolo: via Modignani, 92 (GREENECO SRL)
                  </span>
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                </div>
                <span className="text-[9px] text-slate-500 font-medium hidden sm:inline">
                  Archivio Workdrive Zoho connesso in modalità protetta
                </span>
              </div>
            </div>

            {/* Displaying active security constraints/access according to privileges */}
            <div className="flex items-center space-x-3 text-[11px] font-bold font-mono">
              {canDownload ? (
                <>
                  <span className="flex items-center space-x-1 px-2.5 py-1 bg-emerald-950/50 text-emerald-400 border border-emerald-900/40 rounded-lg">
                    <CheckCircle className="h-3.5 w-3.5" />
                    <span>DOWNLOAD ABILITATO</span>
                  </span>
                  <a
                    href="https://workdrive.zohopublic.eu/folder/ekqyn217cc99a7aec49d9a5efe7df9ac2ae17?layout=list"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center space-x-1.5 px-3 py-1 bg-amber-500 hover:bg-amber-400 text-slate-950 rounded-lg transition-colors text-xs cursor-pointer"
                    title="Apri l'archivio Zoho in una nuova finestra per scaricare o stampare facilmente i file"
                  >
                    <ExternalLink className="h-3 w-3" />
                    <span>Scarica File</span>
                  </a>
                </>
              ) : (
                <>
                  <span className="flex items-center space-x-1 px-2 py-1 bg-red-950/40 text-red-400 border border-red-900/30 rounded-lg">
                    <Ban className="h-3.5 w-3.5" />
                    <span>STAMPA INIBITA</span>
                  </span>
                  <span className="flex items-center space-x-1 px-2 py-1 bg-slate-800 text-slate-300 border border-slate-700/60 rounded-lg">
                    <Lock className="h-3.5 w-3.5" />
                    <span>DOWNLOAD PROTETTO</span>
                  </span>
                </>
              )}
            </div>
          </div>

          {/* Secure embedded iframe container */}
          <div className="flex-1 w-full bg-slate-950 relative overflow-hidden">
            <iframe
              src="https://workdrive.zohopublic.eu/folder/ekqyn217cc99a7aec49d9a5efe7df9ac2ae17?layout=list"
              className="absolute top-0 left-0 w-full h-full border-none shadow-inner"
              title="Fascicolo dell'Opera"
              sandbox="allow-scripts allow-same-origin allow-forms allow-downloads allow-popups"
              referrerPolicy="no-referrer"
              id="secure-document-iframe"
            />
            
            {/* Top-Right Security Click Shield: Covers Zoho's action toolbar
                ONLY for users without download permission. When canDownload is true, 
                this shield is completely absent, allowing clicking Zoho's native download/print. */}
            {!canDownload && (
              <div 
                onClick={() => triggerAlert("Operazione non consentita. La stampa, il download e la condivisione esterna sono inibiti per motivi di sicurezza del cantiere.")}
                className="absolute top-0 right-0 w-[calc(100%-150px)] h-[58px] z-50 cursor-not-allowed bg-transparent"
                title="Area protetta - Sola consultazione"
              />
            )}
            
            {/* Protective visual border to prevent direct access overlay */}
            <div className="absolute inset-x-0 bottom-0 h-2 bg-gradient-to-t from-slate-950 to-transparent pointer-events-none"></div>
          </div>

          <div className="bg-slate-950 text-slate-500 py-2.5 px-4 text-center text-[10px] font-medium border-t border-slate-900/80">
            {canDownload 
              ? "Accesso Impresa EDIL VANNI: autorizzato allo scarico e alla stampa della documentazione tecnica di cantiere."
              : "I documenti visualizzati sono coperti dal segreto professionale. Qualsiasi riproduzione non autorizzata sarà perseguita ai sensi del D.Lgs. 81/08."
            }
          </div>
        </div>
      )}

      {/* Footer (only visible on landing page) */}
      {view === 'landing' && (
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
