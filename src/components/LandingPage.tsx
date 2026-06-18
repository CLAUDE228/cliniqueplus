import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { HeartPulse, ArrowRight, UserCheck, Shield, KeyRound, Check, Activity, Bell } from 'lucide-react';
import { User } from '../types';

interface LandingPageProps {
  onLogin: (role: 'doctor' | 'pharmacist' | 'cashier' | 'admin', user: any) => void;
  users: User[];
}

const HOSPITAL_SLIDES = [
  "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=1600",
  "https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&q=80&w=1600",
  "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=1600",
  "https://images.unsplash.com/photo-1579684389782-64d84b5e901d?auto=format&fit=crop&q=80&w=1600"
];

export default function LandingPage({ onLogin, users }: LandingPageProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [showLoginDrawer, setShowLoginDrawer] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [errorMess, setErrorMess] = useState('');

  // Auto rotate background slideshow
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HOSPITAL_SLIDES.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleCustomLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!username || !password) {
      setErrorMess("Veuillez saisir votre identifiant et votre mot de passe.");
      return;
    }

    // Try finding in users state
    const found = users.find(u => u.username.toLowerCase() === username.toLowerCase());
    if (found && (password === '123' || password === found.password)) {
      // successful login
      setErrorMess('');
      onLogin(found.role, found);
    } else {
      setErrorMess("Identifiant ou mot de passe incorrect. (Utilisez les boutons d'accès rapide ou '123' par défaut)");
    }
  };

  const handleQuickLogin = (u: any) => {
    onLogin(u.role, u);
  };

  return (
    <div className="relative min-h-screen font-sans bg-emerald-50/30 overflow-x-hidden text-slate-800">
      
      {/* Background Slideshow back drop */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 0.15, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5 }}
            className="absolute inset-0 w-full h-full"
          >
            <img 
              src={HOSPITAL_SLIDES[currentSlide]} 
              alt="Arrière-plan Clinique" 
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </motion.div>
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-r from-white via-white/90 to-emerald-50/80"></div>
      </div>

      {/* Main Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 min-h-screen flex flex-col justify-between">
        
        {/* Navigation Header */}
        <header className="py-6 flex justify-between items-center border-b border-emerald-100">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-emerald-600 text-white rounded-xl shadow-md">
              <HeartPulse className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <span className="text-2xl font-black text-emerald-950 tracking-tight">CliniquePlus</span>
              <span className="text-[10px] font-mono text-emerald-600 block uppercase tracking-wider font-semibold">Portail Hospitalier Unifié</span>
            </div>
          </div>

          <button 
            onClick={() => setShowLoginDrawer(true)}
            className="px-5 py-2.5 bg-emerald-600 shadow-md shadow-emerald-600/10 hover:bg-emerald-700 text-white rounded-xl transition font-bold text-xs flex items-center gap-2 cursor-pointer"
          >
            <UserCheck className="w-4 h-4" /> Accéder à la Caisse/Soin
          </button>
        </header>

        {/* Hero Area */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 py-16 items-center flex-grow">
          
          {/* Left Text Column */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-105 bg-emerald-50 text-emerald-700 border border-emerald-150 rounded-full text-xs font-mono font-bold uppercase">
              ✨ Solution Numérique de Santé
            </div>

            <h1 className="text-4xl md:text-6xl font-black tracking-tight text-slate-900 leading-none">
              Simplifiez le parcours de vos <span className="text-emerald-600">patients</span> de bout en bout.
            </h1>

            <p className="text-base md:text-lg text-slate-650 max-w-xl leading-relaxed">
              CliniquePlus intègre harmonieusement la gestion clinique du <strong>Médecin</strong>, la vérification & délivrance du <strong>Pharmacien</strong>, la facturation directe du <strong>Caissier</strong>, sous la supervision éclairée de l'<strong>Administrateur</strong>.
            </p>

            {/* Quick Feature Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
              <div className="p-4 bg-white/90 border border-emerald-100 rounded-2xl flex gap-3.5 shadow-sm">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">🩺</div>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">Fiche Médicale Digitale</h4>
                  <p className="text-xs text-slate-500 mt-0.5">Suivi de santé confidentiel, ordonnances informatisées.</p>
                </div>
              </div>

              <div className="p-4 bg-white/90 border border-emerald-100 rounded-2xl flex gap-3.5 shadow-sm">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">💊</div>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">Dispensaire Synchronisé</h4>
                  <p className="text-xs text-slate-500 mt-0.5">Fli d'attente automatisé après validation de paiement.</p>
                </div>
              </div>

              <div className="p-4 bg-white/90 border border-emerald-100 rounded-2xl flex gap-3.5 shadow-sm">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">💳</div>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">Caisse & Reçus</h4>
                  <p className="text-xs text-slate-500 mt-0.5">Comptabilité instantanée, impression réglementaire et reçu d'encaissement.</p>
                </div>
              </div>

              <div className="p-4 bg-white/90 border border-emerald-100 rounded-2xl flex gap-3.5 shadow-sm animate-pulse border-emerald-300">
                <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold">📈</div>
                <div>
                  <h4 className="font-bold text-emerald-800 text-sm">Espace Super-Admin</h4>
                  <p className="text-xs text-emerald-600 mt-0.5">Ajout d'utilisateurs et rapports de statistiques mensuelles.</p>
                </div>
              </div>
            </div>

            <div className="pt-6 flex flex-wrap gap-4">
              <button
                onClick={() => setShowLoginDrawer(true)}
                className="px-8 py-4 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-2xl shadow-lg shadow-emerald-600/20 active:scale-95 transition-all text-sm flex items-center gap-2 cursor-pointer"
              >
                Ouvrir la session de travail <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Right Presentation Image/Visual */}
          <div className="lg:col-span-5 relative">
            <div className="absolute -inset-2 bg-emerald-500/10 rounded-3xl blur-2xl"></div>
            <div className="relative bg-white border border-emerald-150 p-4 rounded-3xl shadow-xl overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=800" 
                alt="Docteur à la clinique" 
                referrerPolicy="no-referrer"
                className="w-full h-80 object-cover rounded-2xl"
              />
              <div className="mt-4 p-3 bg-emerald-50/50 rounded-xl border border-emerald-100 flex items-center gap-3">
                <div className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-bounce"></div>
                <p className="text-xs text-emerald-800 font-mono font-medium">Clinique opérationnelle — Synchronisation en temps réel active</p>
              </div>
            </div>
          </div>

        </div>

        {/* Footer Area with Unsplash credit */}
        <footer className="py-6 border-t border-emerald-100 text-center text-xs text-slate-500">
          <p>© 2026 CliniquePlus — Application hospitalière sécurisée pour le tiers payant et la pharmacie.</p>
        </footer>

      </div>

      {/* Floating Glide Login Side Panel / Fake Login State Drawer */}
      <AnimatePresence>
        {showLoginDrawer && (
          <div className="fixed inset-0 z-50 flex justify-end">
            {/* Backdrop cover overlay */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowLoginDrawer(false)}
              className="absolute inset-0 bg-slate-900"
            />

            {/* Sliding login Drawer */}
            <motion.div 
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="relative w-full max-w-md bg-white h-screen shadow-2xl border-l border-emerald-100 flex flex-col p-6 z-10 overflow-y-auto"
            >
              <div className="flex justify-between items-center pb-4 border-b border-slate-100 mb-6">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 bg-emerald-50 text-emerald-600 rounded-lg">
                    <HeartPulse className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-slate-900 text-lg">Espace Connexion</h3>
                </div>
                <button 
                  onClick={() => setShowLoginDrawer(false)}
                  className="w-8 h-8 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-900 flex items-center justify-center font-bold text-xl cursor-pointer"
                >
                  ×
                </button>
              </div>

              {/* Banner */}
              <div className="p-4 bg-emerald-50 border border-emerald-100 rounded-2xl mb-6">
                <p className="text-xs text-emerald-800 font-medium leading-relaxed">
                  Connectez-vous pour accéder à vos droits. Les directeurs et employés se connectent avec leurs identifiants réglementaires ci-dessous.
                </p>
              </div>

              {/* Login Form */}
              <form onSubmit={handleCustomLogin} className="space-y-4">
                <div>
                  <label className="text-xs uppercase font-mono font-bold tracking-wider text-slate-500 block mb-1">Identifiant professionnel</label>
                  <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="docteur, pharmacien, caissier, admin..."
                    className="w-full bg-slate-50 border border-slate-200 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 rounded-xl px-4 py-3 text-sm transition outline-none"
                  />
                </div>

                <div>
                  <label className="text-xs uppercase font-mono font-bold tracking-wider text-slate-500 block mb-1">Mot de passe secret</label>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Entrez votre mot de passe (ex: 123)"
                    className="w-full bg-slate-50 border border-slate-200 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 rounded-xl px-4 py-3 text-sm transition outline-none"
                  />
                </div>

                {errorMess && (
                  <p className="text-rose-600 text-xs font-semibold bg-rose-50 border border-rose-100 p-2.5 rounded-lg">
                    ⚠️ {errorMess}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-sm font-bold shadow-md transition cursor-pointer"
                >
                  Se connecter de façon sécurisée
                </button>
              </form>

              {/* Quick access cards header */}
              <div className="py-6 mt-4">
                <div className="flex items-center gap-2 text-xs font-mono font-bold text-slate-400 uppercase mb-4">
                  <KeyRound className="w-3.5 h-3.5 text-emerald-400" />
                  Boutons d'Accès Rapide (Démo)
                </div>

                <div className="space-y-2.5">
                  {users.map((u) => {
                    let roleEmoji = "🩺";
                    let col = "border-sky-100 hover:border-sky-300 bg-sky-50/40 text-sky-800";
                    if (u.role === 'pharmacist') {
                      roleEmoji = "💊";
                      col = "border-amber-100 hover:border-amber-300 bg-amber-50/40 text-amber-805 text-amber-800";
                    } else if (u.role === 'cashier') {
                      roleEmoji = "💳";
                      col = "border-indigo-100 hover:border-indigo-300 bg-indigo-50/40 text-indigo-800";
                    } else if (u.role === 'admin') {
                      roleEmoji = "👑";
                      col = "border-emerald-200 hover:border-emerald-400 bg-emerald-50 text-emerald-900";
                    }

                    return (
                      <button
                        key={u.id}
                        type="button"
                        onClick={() => handleQuickLogin(u)}
                        className={`w-full p-3 border rounded-xl flex items-center justify-between text-left transition cursor-pointer hover:shadow-sm ${col}`}
                      >
                        <div>
                          <p className="font-bold text-xs">{roleEmoji} {u.firstName} {u.lastName}</p>
                          <p className="text-[10px] opacity-75">Statut: <span className="font-mono uppercase">{u.role}</span> (id: {u.username})</p>
                        </div>
                        <div className="text-[10.5px] uppercase font-mono font-semibold opacity-85 underline">Connexion rapide →</div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Notice */}
              <div className="mt-auto pt-6 text-[11px] text-slate-400 text-center border-t border-slate-100">
                <p>Authentification interne CliniquePlus © 2026. Cryptage de données certifié.</p>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
