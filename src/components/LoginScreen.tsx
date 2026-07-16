import React, { useState } from 'react';
import { UserRole } from '../types';
import { HardHat, Shield, Compass, Lock, Eye, EyeOff, AlertCircle } from 'lucide-react';

interface LoginScreenProps {
  onLogin: (role: UserRole, canDownload: boolean) => void;
}

export default function LoginScreen({ onLogin }: LoginScreenProps) {
  const [selectedRole, setSelectedRole] = useState<UserRole | null>(null);
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const roles = [
    {
      id: 'impresa' as UserRole,
      title: 'Impresa Appaltatrice',
      subtitle: 'EDIL VANNI',
      description: 'Accesso riservato alla ditta esecutrice principale EDIL VANNI per la consultazione della documentazione.',
      icon: HardHat,
      color: 'from-amber-500 to-orange-600',
      textColor: 'text-amber-500',
      borderColor: 'hover:border-amber-500/50',
      bgLight: 'bg-amber-50/50',
    },
    {
      id: 'direttore' as UserRole,
      title: 'Direttore dei Lavori',
      subtitle: 'Direzione tecnica & varianti',
      description: 'Accesso riservato al Direttore dei Lavori per la verifica dei documenti e del fascicolo dell\'opera.',
      icon: Compass,
      color: 'from-blue-500 to-indigo-600',
      textColor: 'text-blue-500',
      borderColor: 'hover:border-blue-500/50',
      bgLight: 'bg-blue-50/50',
    },
    {
      id: 'cse' as UserRole,
      title: 'Coordinatore Sicurezza (CSE)',
      subtitle: 'Vigilanza, verbali & PSC',
      description: 'Accesso riservato al CSE per l\'ispezione di sicurezza e l\'aggiornamento del fascicolo dell\'opera.',
      icon: Shield,
      color: 'from-emerald-500 to-teal-600',
      textColor: 'text-emerald-500',
      borderColor: 'hover:border-emerald-500/50',
      bgLight: 'bg-emerald-50/50',
    }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedRole) {
      setError('Seleziona prima un ruolo di accesso.');
      return;
    }

    setIsSubmitting(true);
    setError('');

    // Simulate a brief secure verification delay
    setTimeout(() => {
      const trimmedPassword = password.trim();
      if (selectedRole === 'impresa' && trimmedPassword === 'vanni@2026') {
        // Impresa logged in with full download/print capabilities
        onLogin(selectedRole, true);
      } else if (trimmedPassword === 'modignani@2026') {
        // Any role logged in with read-only restriction
        onLogin(selectedRole, false);
      } else {
        if (selectedRole === 'impresa') {
          setError('Password errata. Per l\'Impresa usa "vanni@2026" (per abilitare i download) o "modignani@2026" (Sola Lettura).');
        } else {
          setError('Password errata. Per DL e CSE la password è "modignani@2026" (Sola Lettura).');
        }
        setIsSubmitting(false);
      }
    }, 400);
  };

  const handleRoleSelect = (roleId: UserRole) => {
    setSelectedRole(roleId);
    setError('');
  };

  return (
    <div className="min-h-screen flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8 bg-slate-900 text-white relative overflow-hidden">
      {/* Background architectural abstract grid pattern */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle, #475569 1px, transparent 1px)',
          backgroundSize: '24px 24px'
        }}></div>
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500 rounded-full blur-3xl opacity-20"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-amber-500 rounded-full blur-3xl opacity-10"></div>
      </div>

      <div className="relative z-10 sm:mx-auto sm:w-full sm:max-w-md text-center">
        {/* Visual Badge representing construction/engineering */}
        <div className="inline-flex items-center justify-center p-3 bg-slate-800 rounded-xl border border-slate-700 shadow-xl mb-4">
          <div className="flex space-x-1">
            <span className="h-3 w-3 rounded-full bg-amber-500 animate-pulse"></span>
            <span className="h-3 w-3 rounded-full bg-slate-600"></span>
            <span className="h-3 w-3 rounded-full bg-slate-600"></span>
          </div>
        </div>
        <h1 className="text-3xl font-bold tracking-tight font-display sm:text-4xl text-white">
          PORTALE CANTIERE
        </h1>
        <p className="mt-2 text-sm text-slate-400 max-w-xs mx-auto">
          AETERNA — Controllo Documentale & Direzione Lavori
        </p>
      </div>

      <div className="relative z-10 mt-8 sm:mx-auto sm:w-full sm:max-w-4xl">
        <div className="bg-slate-800/90 backdrop-blur-md py-8 px-4 shadow-2xl rounded-2xl border border-slate-700/80 sm:px-10">
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-slate-300 text-center sm:text-left mb-4">
                1. Seleziona il tuo ruolo di accesso
              </label>
              
              {/* Role Cards Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {roles.map((role) => {
                  const IconComponent = role.icon;
                  const isSelected = selectedRole === role.id;
                  return (
                    <button
                      key={role.id}
                      type="button"
                      id={`role-btn-${role.id}`}
                      onClick={() => handleRoleSelect(role.id)}
                      className={`relative flex flex-col text-left p-5 rounded-xl border transition-all duration-200 outline-none ${
                        isSelected
                          ? 'border-transparent bg-slate-700/80 ring-2 ring-amber-500 shadow-lg'
                          : 'border-slate-700 bg-slate-800/50 hover:bg-slate-700/30 ' + role.borderColor
                      }`}
                    >
                      <div className="flex items-center justify-between w-full mb-3">
                        <div className={`p-2.5 rounded-lg bg-slate-900/80 ${isSelected ? 'text-amber-400' : 'text-slate-400'}`}>
                          <IconComponent className="h-5 w-5" />
                        </div>
                        {isSelected && (
                          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/20">
                            Selezionato
                          </span>
                        )}
                      </div>
                      
                      <h3 className="text-base font-semibold text-white font-display">
                        {role.title}
                      </h3>
                      <p className="text-xs text-amber-400/90 font-medium mt-0.5">
                        {role.subtitle}
                      </p>
                      <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                        {role.description}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {selectedRole && (
              <form onSubmit={handleSubmit} className="space-y-5 pt-4 border-t border-slate-700/60 animate-fade-in" id="login-form">
                <div>
                  <div className="flex justify-between items-center mb-1.5">
                    <label htmlFor="password-input" className="block text-sm font-medium text-slate-300">
                      2. Inserisci la Password di Accesso
                    </label>
                    <span className="text-xs text-slate-500 font-mono">
                      {selectedRole === 'impresa' ? 'vanni@2026 o modignani@2026' : 'modignani@2026'}
                    </span>
                  </div>
                  
                  <div className="relative rounded-md shadow-sm">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500">
                      <Lock className="h-4 w-4" />
                    </div>
                    <input
                      id="password-input"
                      type={showPassword ? 'text' : 'password'}
                      required
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      disabled={isSubmitting}
                      className="block w-full pl-10 pr-10 py-2.5 bg-slate-900 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all sm:text-sm text-center font-mono tracking-widest"
                    />
                    <button
                      type="button"
                      id="toggle-password-btn"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-white transition-colors"
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>

                {error && (
                  <div className="flex items-start space-x-2 p-3 bg-red-950/40 border border-red-500/20 rounded-xl text-red-200 text-xs animate-fade-in" id="login-error">
                    <AlertCircle className="h-4 w-4 text-red-400 shrink-0 mt-0.5" />
                    <p className="leading-relaxed">{error}</p>
                  </div>
                )}

                <div className="pt-2">
                  <button
                    type="submit"
                    id="submit-login-btn"
                    disabled={isSubmitting}
                    className="w-full flex justify-center items-center py-3 px-4 border border-transparent rounded-xl shadow-lg text-sm font-semibold text-slate-900 bg-amber-500 hover:bg-amber-400 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-800 focus:ring-amber-500 transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <span className="flex items-center space-x-2">
                        <span className="w-4 h-4 border-2 border-slate-900 border-t-transparent rounded-full animate-spin"></span>
                        <span>Verifica in corso...</span>
                      </span>
                    ) : (
                      'Accedi al Portale'
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>

        <div className="text-center mt-6">
          <p className="text-xs text-slate-400 leading-relaxed">
            Impresa (<span className="text-amber-400 font-bold">EDIL VANNI</span>): usa <code className="text-amber-400 font-bold bg-slate-800 px-1.5 py-0.5 rounded">vanni@2026</code> per abilitare download e stampa, oppure <code className="text-slate-400 bg-slate-800 px-1.5 py-0.5 rounded">modignani@2026</code> per sola lettura.<br />
            Esterni (DL/CSE): usa <code className="text-amber-400 bg-slate-800 px-1.5 py-0.5 rounded">modignani@2026</code> (Sola Lettura Sicura).
          </p>
        </div>
      </div>
    </div>
  );
}
