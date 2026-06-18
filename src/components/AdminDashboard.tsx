import React, { useState } from 'react';
import { 
  Users, Plus, ShieldCheck, TrendingUp, BarChart3, Trash2, 
  Calendar, FileText, UserPlus, Clock, Search, RotateCcw, AlertCircle
} from 'lucide-react';
import { User, ConnectionLog } from '../types';

interface AdminDashboardProps {
  users: User[];
  onAddUser: (user: Omit<User, 'id'>) => void;
  onDeleteUser: (id: string) => void;
  patientsCount: number;
  prescriptionsCount: number;
  totalRevenue: number;
  connectionLogs: ConnectionLog[];
  onClearLogs?: () => void;
}

export default function AdminDashboard({
  users,
  onAddUser,
  onDeleteUser,
  patientsCount,
  prescriptionsCount,
  totalRevenue,
  connectionLogs = [],
  onClearLogs
}: AdminDashboardProps) {
  const [activeSubTab, setActiveSubTab] = useState<'stats' | 'users' | 'history'>('stats');

  // Connection search and role filter states
  const [historySearch, setHistorySearch] = useState('');
  const [roleFilter, setRoleFilter] = useState<string>('all');

  // New user form states
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [role, setRole] = useState<'doctor' | 'pharmacist' | 'cashier' | 'admin'>('doctor');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('123');
  const [successMsg, setSuccessMsg] = useState('');

  // Selected month for stats details view
  const [selectedMonth, setSelectedMonth] = useState<string>('Juin');

  // Local filter for connection logs
  const filteredLogs = connectionLogs.filter(log => {
    const matchesSearch = log.userFullName.toLowerCase().includes(historySearch.toLowerCase());
    const matchesRole = roleFilter === 'all' || log.role === roleFilter;
    return matchesSearch && matchesRole;
  });

  // Hardcoded premium monthly historical stats for representation
  const monthlyData = [
    { month: 'Janvier', revenue: 1250000, patients: 45, prescriptions: 38, avgTicket: 32800 },
    { month: 'Février', revenue: 1680000, patients: 58, prescriptions: 50, avgTicket: 33600 },
    { month: 'Mars', revenue: 2100000, patients: 72, prescriptions: 65, avgTicket: 32300 },
    { month: 'Avril', revenue: 2450000, patients: 85, prescriptions: 74, avgTicket: 33100 },
    { month: 'Mai', revenue: 3200000, patients: 110, prescriptions: 98, avgTicket: 32650 },
    { month: 'Juin', revenue: totalRevenue > 0 ? totalRevenue : 2890000, patients: Math.max(patientsCount, 95), prescriptions: Math.max(prescriptionsCount, 82), avgTicket: 34500 }
  ];

  const currentMonthData = monthlyData.find(d => d.month === selectedMonth) || monthlyData[5];

  const handleSubmitUser = (e: React.FormEvent) => {
    e.preventDefault();
    if (!firstName || !lastName || !username || !password) {
      alert("Veuillez remplir tous les champs requis.");
      return;
    }

    // Check if username already exists
    if (users.some(u => u.username.toLowerCase() === username.toLowerCase())) {
      alert("Un utilisateur avec cet identifiant existe déjà !");
      return;
    }

    onAddUser({
      firstName,
      lastName,
      role,
      username,
      password
    });

    setFirstName('');
    setLastName('');
    setRole('doctor');
    setUsername('');
    setPassword('123');
    setSuccessMsg("L'utilisateur a été ajouté avec succès !");
    setTimeout(() => {
      setSuccessMsg('');
    }, 3000);
  };

  // Find max revenue and patients to scale SVG bar charts
  const maxRevenue = Math.max(...monthlyData.map(d => d.revenue));
  const maxPatients = Math.max(...monthlyData.map(d => d.patients));

  return (
    <div className="space-y-6">
      
      {/* Upper Welcoming Panel */}
      <div className="bg-white border border-emerald-100 rounded-3xl p-6 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1.5 bg-emerald-100 text-emerald-800 rounded-lg text-xs font-mono font-bold uppercase">ADMINISTRATION</span>
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          </div>
          <h2 className="text-2xl font-black text-slate-900 mt-1">Espace Super-Contrôle & Gestion</h2>
          <p className="text-xs text-slate-500 mt-1">Gestion complète des équipes, des rôles de l'hôpital et analyse financière mensuelle.</p>
        </div>

        {/* Action switch subtabs */}
        <div className="flex bg-slate-100 p-1 rounded-xl text-xs font-semibold self-stretch md:self-auto flex-wrap gap-1 md:gap-0">
          <button
            onClick={() => setActiveSubTab('stats')}
            className={`flex-1 md:flex-initial px-4 py-2 rounded-lg transition-all flex items-center justify-center gap-2 cursor-pointer ${activeSubTab === 'stats' ? 'bg-emerald-600 text-white shadow-sm font-bold' : 'text-slate-600 hover:text-slate-900'}`}
          >
            <BarChart3 className="w-4 h-4" /> Statistiques d'Activité
          </button>
          <button
            onClick={() => setActiveSubTab('users')}
            className={`flex-1 md:flex-initial px-4 py-2 rounded-lg transition-all flex items-center justify-center gap-2 cursor-pointer ${activeSubTab === 'users' ? 'bg-emerald-600 text-white shadow-sm font-bold' : 'text-slate-600 hover:text-slate-900'}`}
          >
            <Users className="w-4 h-4" /> Gestion Collaborateurs ({users.length})
          </button>
          <button
            onClick={() => setActiveSubTab('history')}
            className={`flex-1 md:flex-initial px-4 py-2 rounded-lg transition-all flex items-center justify-center gap-2 cursor-pointer ${activeSubTab === 'history' ? 'bg-emerald-600 text-white shadow-sm font-bold' : 'text-slate-600 hover:text-slate-900'}`}
          >
            <Clock className="w-4 h-4" /> Historique ({connectionLogs.length})
          </button>
        </div>
      </div>

      {/* RENDER - STATS VIEW */}
      {activeSubTab === 'stats' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* SVG Charts visual representation */}
          <div className="lg:col-span-8 space-y-6">
            <div className="bg-white border border-emerald-100 rounded-3xl p-6 shadow-sm">
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h3 className="font-bold text-slate-900">Chiffre d'Affaires Mensuel (FCFA)</h3>
                  <p className="text-xs text-slate-500">Flux de rentrée financière validé en caisse</p>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-emerald-600 font-bold bg-emerald-50 px-2.5 py-1 rounded-lg">
                  <TrendingUp className="w-3.5 h-3.5" /> +28% Croissance
                </div>
              </div>

              {/* GORGEOUS SVG BAR CHART */}
              <div className="relative h-64 w-full flex items-end justify-between px-2 pt-4 border-b border-slate-150">
                {monthlyData.map((d, index) => {
                  const heightPct = (d.revenue / maxRevenue) * 80; // keep some padding at top
                  const isCurSelected = d.month === selectedMonth;
                  return (
                    <div 
                      key={index} 
                      className="group flex flex-col items-center flex-1 cursor-pointer"
                      onClick={() => setSelectedMonth(d.month)}
                    >
                      {/* Tooltip on hover */}
                      <div className="opacity-0 group-hover:opacity-100 absolute bottom-full mb-1 transition-opacity duration-250 pointer-events-none z-10 bg-slate-900 text-white px-2 py-1 rounded text-[10px] font-mono shadow-md">
                        {d.revenue.toLocaleString('fr-FR')} FCFA
                      </div>

                      {/* Bar fill */}
                      <div 
                        style={{ height: `${heightPct}%` }}
                        className={`w-10 sm:w-12 rounded-t-lg transition-all duration-300 ${isCurSelected ? 'bg-emerald-600 shadow-md shadow-emerald-600/10' : 'bg-emerald-200 group-hover:bg-emerald-300'}`}
                      />

                      {/* Height indicator text */}
                      <span className="text-[9px] font-mono font-medium text-slate-500 mt-2 block">
                        {(d.revenue / 1000000).toFixed(1)}M
                      </span>

                      {/* Month label */}
                      <span className={`text-[11px] font-semibold mt-1 transition-colors ${isCurSelected ? 'text-emerald-700 font-bold' : 'text-slate-500'}`}>
                        {d.month}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Legend */}
              <div className="flex justify-between items-center mt-4 text-xs text-slate-500 pt-2 font-mono">
                <span>Min: {monthlyData[0].revenue.toLocaleString('fr-FR')} FCFA</span>
                <span className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded bg-emerald-600 inline-block"></span> Mois Sélectionné
                  <span className="w-3 h-3 rounded bg-emerald-200 inline-block ml-3"></span> Historique
                </span>
                <span>Max: {maxRevenue.toLocaleString('fr-FR')} FCFA</span>
              </div>
            </div>

            {/* SECONDARY CHART: PATIENTS ATTENDANCE LINE-PATH */}
            <div className="bg-white border border-emerald-100 rounded-3xl p-6 shadow-sm">
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h3 className="font-bold text-slate-900">Fréquentation & Consultations Patients</h3>
                  <p className="text-xs text-slate-500">Volume de patients accueillis et soignés</p>
                </div>
              </div>

              {/* SVG Line Graph representation */}
              <div className="relative h-40 border-b border-slate-100 px-6 flex items-end">
                {/* Embedded dynamic custom dots and connections */}
                <svg className="absolute inset-0 w-full h-full" overflow="visible">
                  {/* Grid lines */}
                  <line x1="0%" y1="20%" x2="100%" y2="20%" stroke="#e2e8f0" strokeDasharray="3" />
                  <line x1="0%" y1="50%" x2="100%" y2="50%" stroke="#e2e8f0" strokeDasharray="3" />
                  <line x1="0%" y1="80%" x2="100%" y2="80%" stroke="#e2e8f0" strokeDasharray="3" />

                  {/* Draw connection line */}
                  <polyline
                    fill="none"
                    stroke="#10b981"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    points={monthlyData.map((d, index) => {
                      const xPct = (index / (monthlyData.length - 1)) * 90 + 5;
                      const yPct = 90 - (d.patients / maxPatients) * 70;
                      return `${xPct}%,${yPct}%`;
                    }).join(' ')}
                  />

                  {/* Animated glowing gradient under the line */}
                  <polygon
                    fill="url(#gradient-area)"
                    opacity="0.1"
                    points={`5%,90% ` + monthlyData.map((d, index) => {
                      const xPct = (index / (monthlyData.length - 1)) * 90 + 5;
                      const yPct = 90 - (d.patients / maxPatients) * 70;
                      return `${xPct}%,${yPct}%`;
                    }).join(' ') + ` ,95%,90%`}
                  />

                  <defs>
                    <linearGradient id="gradient-area" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#10b981" />
                      <stop offset="100%" stopColor="#ffffff" />
                    </linearGradient>
                  </defs>

                  {/* Nodes & tooltip values */}
                  {monthlyData.map((d, index) => {
                    const xPct = `${(index / (monthlyData.length - 1)) * 90 + 5}%`;
                    const yPct = `${90 - (d.patients / maxPatients) * 70}%`;
                    const hasPulse = d.month === selectedMonth;
                    return (
                      <g key={index}>
                        <circle
                          cx={xPct}
                          cy={yPct}
                          r={hasPulse ? "6" : "4.5"}
                          fill={hasPulse ? "#047857" : "#10b981"}
                          stroke="#ffffff"
                          strokeWidth="2"
                          className="cursor-pointer hover:scale-150 transition-transform"
                          onClick={() => setSelectedMonth(d.month)}
                        />
                        {hasPulse && (
                          <circle cx={xPct} cy={yPct} r="12" fill="#10b981" opacity="0.25" className="animate-ping pointer-events-none" />
                        )}
                        <text
                          x={xPct}
                          y={`${90 - (d.patients / maxPatients) * 70 - 12}%`}
                          textAnchor="middle"
                          className="font-mono text-[9px] font-bold fill-slate-700"
                        >
                          {d.patients}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>

              {/* Labels */}
              <div className="flex justify-between items-center mt-4 px-2 text-xs font-semibold text-slate-500">
                {monthlyData.map((d, i) => (
                  <span key={i} className={d.month === selectedMonth ? 'text-emerald-700 font-bold' : ''}>
                    {d.month}
                  </span>
                ))}
              </div>
            </div>

          </div>

          {/* Right Selected Month Info Card */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-emerald-900 text-white rounded-3xl p-6 shadow-md relative overflow-hidden">
              <div className="absolute top-0 right-0 p-8 opacity-10 font-bold text-7xl font-sans pointer-events-none">
                {currentMonthData.month.substring(0, 3)}
              </div>
              <span className="p-1 px-2.5 bg-emerald-500 rounded-lg text-[9px] font-mono tracking-wider font-extrabold uppercase">BILAN INTERNE {currentMonthData.month.toUpperCase()}</span>
              
              <div className="mt-6 space-y-5">
                <div>
                  <span className="text-emerald-300 text-xs font-mono uppercase block">Chiffre d'Affaires</span>
                  <span className="text-2xl font-black font-mono">{currentMonthData.revenue.toLocaleString('fr-FR')} FCFA</span>
                </div>

                <div className="grid grid-cols-2 gap-4 border-t border-emerald-800 pt-4">
                  <div>
                    <span className="text-emerald-300 text-[10px] uppercase font-mono block">Volume Patients</span>
                    <span className="text-lg font-bold font-mono">{currentMonthData.patients} fiches</span>
                  </div>
                  <div>
                    <span className="text-emerald-300 text-[10px] uppercase font-mono block">Ordonnances</span>
                    <span className="text-lg font-bold font-mono">{currentMonthData.prescriptions} émis</span>
                  </div>
                </div>

                <div className="border-t border-emerald-800 pt-4">
                  <span className="text-emerald-300 text-[10px] uppercase font-mono block">Panier Moyen / Patient</span>
                  <span className="text-md font-bold font-mono text-emerald-400">+{currentMonthData.avgTicket.toLocaleString('fr-FR')} FCFA</span>
                </div>
              </div>

              <div className="bg-emerald-850/50 p-3.5 rounded-2xl border border-emerald-850/40 text-xs text-slate-200 mt-6 leading-relaxed">
                ℹ️ Les résultats de ce mois indiquent une excellente fluidité de traitement clinique avec un taux de non-présentation inférieur à 4%.
              </div>
            </div>

            {/* Quick Indicators lists */}
            <div className="bg-white border border-emerald-100 rounded-3xl p-6 shadow-sm">
              <h4 className="font-bold text-slate-900 text-sm mb-4">Indicateurs de Performance Global</h4>
              
              <div className="space-y-4">
                <div className="p-3 bg-slate-50 border border-slate-100 rounded-xl flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-3.5 h-3.5 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-xs font-semibold text-slate-800">Taux de Remise (Pharmacie)</span>
                  </div>
                  <span className="text-xs font-mono font-bold">98.2%</span>
                </div>

                <div className="p-3 bg-slate-50 border border-slate-100 rounded-xl flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-3.5 h-3.5 rounded-full bg-rose-500" />
                    <span className="text-xs font-semibold text-slate-800">No-Shows Non Récupérés</span>
                  </div>
                  <span className="text-xs font-mono font-bold text-rose-600">1.8%</span>
                </div>

                <div className="p-3 bg-slate-50 border border-slate-100 rounded-xl flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-3.5 h-3.5 rounded-full bg-teal-500" />
                    <span className="text-xs font-semibold text-slate-800">Tiers-Payant / Assurances</span>
                  </div>
                  <span className="text-xs font-mono font-bold">42.5%</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      )}

      {/* RENDER - USER MANAGEMENT VIEW (Only Admin can add users) */}
      {activeSubTab === 'users' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Form to add a new user */}
          <div className="lg:col-span-5 bg-white border border-emerald-100 rounded-3xl p-6 shadow-sm h-fit">
            <div className="flex items-center gap-2 mb-4">
              <div className="p-2 bg-emerald-50 text-emerald-700 rounded-xl">
                <UserPlus className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-slate-900 text-base">Ajouter un Collaborateur</h3>
            </div>

            <form onSubmit={handleSubmitUser} className="space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[10px] uppercase font-mono text-slate-400 block mb-1 font-bold">Prénom (Required)</label>
                  <input
                    type="text"
                    required
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    placeholder="Jean"
                    className="w-full bg-slate-50 border border-slate-200 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 rounded-xl px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-[10px] uppercase font-mono text-slate-400 block mb-1 font-bold">Nom (Required)</label>
                  <input
                    type="text"
                    required
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    placeholder="Dupont"
                    className="w-full bg-slate-50 border border-slate-200 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 rounded-xl px-3 py-2 text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="text-[10px] uppercase font-mono text-slate-400 block mb-1 font-bold">Rôle Hospitalier / Droits d'accès</label>
                <select
                  value={role}
                  onChange={(e: any) => setRole(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 focus:border-emerald-500 rounded-xl px-3 py-2 text-xs cursor-pointer"
                >
                  <option value="doctor">Docteur (🩺 Espace Consultation uniquement)</option>
                  <option value="pharmacist">Pharmacien (💊 Espace Dispensaire uniquement)</option>
                  <option value="cashier">Caissière (💳 Espace Encaissement uniquement)</option>
                  <option value="admin">Administrateur (👑 Super-Admin & Plein Pouvoir)</option>
                </select>
              </div>

              <div>
                <label className="text-[10px] uppercase font-mono text-slate-400 block mb-1 font-bold">Identifiant Unique (Username)</label>
                <input
                  type="text"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value.toLowerCase().replace(/\s+/g, ''))}
                  placeholder="ex: dr_martin, sophie_pharma"
                  className="w-full bg-slate-50 border border-slate-200 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 rounded-xl px-3 py-2 text-xs font-mono"
                />
              </div>

              <div>
                <label className="text-[10px] uppercase font-mono text-slate-400 block mb-1 font-bold">Mot de passe réglementaire</label>
                <input
                  type="text"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Saisissez un mot de passe (123 par défaut)"
                  className="w-full bg-slate-50 border border-slate-200 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 rounded-xl px-3 py-2 text-xs font-mono"
                />
              </div>

              {successMsg && (
                <div className="p-2.5 bg-emerald-50 border border-emerald-100 rounded-lg text-emerald-850 font-bold text-xs text-center animate-bounce">
                  ✨ {successMsg}
                </div>
              )}

              <button
                type="submit"
                className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl transition cursor-pointer flex items-center justify-center gap-1.5"
              >
                <Plus className="w-4 h-4" /> Enregistrer le Collaborateur
              </button>
            </form>
          </div>

          {/* Collaborator Lists */}
          <div className="lg:col-span-7 bg-white border border-emerald-100 rounded-3xl p-6 shadow-sm">
            <h3 className="font-bold text-slate-900 mb-4 text-base">Collaborateurs & Équipe Active</h3>
            
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-100 text-[10px] uppercase font-mono text-slate-400">
                    <th className="pb-3 font-semibold">Identité</th>
                    <th className="pb-3 font-semibold">Rôle</th>
                    <th className="pb-3 font-semibold">Identifiant</th>
                    <th className="pb-3 font-semibold">M. de Passe</th>
                    <th className="pb-3 font-semibold text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {users.map((u) => {
                    let roleBadge = "Docteur";
                    let roleCol = "bg-sky-50 text-sky-700 border-sky-100";
                    if (u.role === 'pharmacist') {
                      roleBadge = "Pharmacien";
                      roleCol = "bg-amber-50 text-amber-800 border-amber-100";
                    } else if (u.role === 'cashier') {
                      roleBadge = "Caissière";
                      roleCol = "bg-indigo-50 text-indigo-700 border-indigo-100";
                    } else if (u.role === 'admin') {
                      roleBadge = "Super-Admin";
                      roleCol = "bg-emerald-50 text-emerald-800 border-emerald-200 font-bold";
                    }

                    return (
                      <tr key={u.id}>
                        <td className="py-3.5 font-semibold text-slate-900">
                          {u.firstName} {u.lastName}
                        </td>
                        <td className="py-3.5">
                          <span className={`px-2 py-0.5 border text-[10px] rounded-lg ${roleCol}`}>
                            {roleBadge}
                          </span>
                        </td>
                        <td className="py-3.5 font-mono text-slate-600 text-[11px]">{u.username}</td>
                        <td className="py-3.5 font-mono text-slate-400 text-[11px]">***</td>
                        <td className="py-3.5 text-right">
                          {u.username === 'admin' ? (
                            <span className="text-[10px] text-slate-400 font-mono italic">Système</span>
                          ) : (
                            <button
                              onClick={() => onDeleteUser(u.id)}
                              className="text-slate-400 hover:text-rose-600 p-1 rounded-lg transition hover:bg-rose-50"
                              title="Révoquer l'accès"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

        </div>
      )}

      {/* RENDER - CONNECTION HISTORY VIEW */}
      {activeSubTab === 'history' && (
        <div className="space-y-6">
          
          {/* Mini analytics cards for connection logs */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white border border-emerald-100 p-6 rounded-3xl flex items-center justify-between shadow-sm">
              <div>
                <span className="text-slate-500 text-xs font-mono uppercase block font-bold">Sessions Totales</span>
                <span className="text-3xl font-black text-slate-900 mt-2 block font-mono">{connectionLogs.length} connexions</span>
              </div>
              <div className="p-3 bg-emerald-50 rounded-2xl border border-emerald-100 text-emerald-600">
                <Clock className="w-8 h-8 font-bold animate-pulse" />
              </div>
            </div>

            <div className="bg-white border border-emerald-100 p-6 rounded-3xl flex items-center justify-between shadow-sm">
              <div>
                <span className="text-emerald-800 text-xs font-mono uppercase block font-bold">Collaborateurs Actifs</span>
                <span className="text-3xl font-black text-emerald-600 mt-2 block font-mono">
                  {connectionLogs.filter(log => log.logoutTime === null).length} en ligne
                </span>
              </div>
              <div className="p-3 bg-emerald-50 rounded-2xl border border-emerald-100 text-emerald-600 flex items-center justify-center">
                <span className="relative flex h-3.5 w-3.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-emerald-500"></span>
                </span>
              </div>
            </div>

            <div className="bg-white border border-emerald-100 p-6 rounded-3xl flex items-center justify-between shadow-sm">
              <div>
                <span className="text-slate-500 text-xs font-mono uppercase block font-bold">Sécurité Système</span>
                <span className="text-xl font-bold text-slate-800 mt-2 block leading-snug">Journal Certifié Conforme</span>
              </div>
              <div className="p-3 bg-teal-50 rounded-2xl border border-teal-100 text-teal-600">
                <ShieldCheck className="w-8 h-8" />
              </div>
            </div>
          </div>

          <div className="bg-white border border-emerald-100 rounded-3xl p-6 md:p-8 shadow-sm">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
              <div>
                <h3 className="font-extrabold text-slate-900 text-lg">Registre des Accès & Activités</h3>
                <p className="text-xs text-slate-500 mt-1">
                  Trame chronologique d'ouverture et fermeture de session au portail de la clinique CliniquePlus.
                </p>
              </div>

              {/* Action buttons (Clear logs option) */}
              <div className="flex items-center gap-2 w-full sm:w-auto">
                {onClearLogs && connectionLogs.length > 0 && (
                  <button
                    onClick={() => {
                      if (confirm("Êtes-vous sûr de vouloir vider l'historique de connexion des collaborateurs ? Cette action est définitive.")) {
                        onClearLogs();
                      }
                    }}
                    className="px-4 py-2 bg-rose-50 hover:bg-rose-100 text-rose-750 hover:text-rose-800 border border-rose-200 hover:border-rose-300 font-bold text-xs rounded-xl transition flex items-center justify-center gap-1.5 cursor-pointer ml-auto sm:ml-0"
                  >
                    <Trash2 className="w-3.5 h-3.5" /> Purger le journal
                  </button>
                )}
              </div>
            </div>

            {/* Live Filter Controls */}
            <div className="flex flex-col sm:flex-row gap-3 items-center mb-6 text-xs">
              <div className="relative w-full sm:flex-1">
                <Search className="w-4 h-4 text-emerald-600 absolute left-3 top-3.5" />
                <input
                  type="text"
                  placeholder="Rechercher par nom de collaborateur..."
                  className="w-full bg-slate-50 border border-slate-200 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 rounded-xl pl-9 pr-4 py-2.5 text-xs focus:outline-none"
                  value={historySearch}
                  onChange={(e) => setHistorySearch(e.target.value)}
                />
              </div>

              <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
                <span className="text-slate-500 font-semibold shrink-0">Filtrer par rôle :</span>
                <select
                  value={roleFilter}
                  onChange={(e) => setRoleFilter(e.target.value)}
                  className="bg-slate-50 border border-slate-200 focus:border-emerald-500 rounded-xl px-3 py-2.5 text-xs focus:outline-none cursor-pointer font-medium w-full sm:w-44"
                >
                  <option value="all">Tous les collaborateurs</option>
                  <option value="admin">Administrateur</option>
                  <option value="doctor">Docteur</option>
                  <option value="pharmacist">Pharmacien</option>
                  <option value="cashier">Caissière / Caisse</option>
                </select>
              </div>
            </div>

            {/* Connection Logs Table View */}
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-100 text-[10px] uppercase font-mono text-slate-400">
                    <th className="pb-3 font-semibold">Collaborateur</th>
                    <th className="pb-3 font-semibold">Rôle Hospitalier</th>
                    <th className="pb-3 font-semibold">Date d'accès</th>
                    <th className="pb-3 font-semibold">Connexion</th>
                    <th className="pb-3 font-semibold">Déconnexion</th>
                    <th className="pb-3 font-semibold text-right">Statut de session</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50 text-slate-700">
                  {filteredLogs.map((log) => {
                    let roleBadge = "Docteur";
                    let roleCol = "bg-sky-50 text-sky-700 border-sky-100";
                    if (log.role === 'pharmacist') {
                      roleBadge = "Pharmacien";
                      roleCol = "bg-amber-50 text-amber-800 border-amber-100";
                    } else if (log.role === 'cashier') {
                      roleBadge = "Caissière";
                      roleCol = "bg-indigo-50 text-indigo-700 border-indigo-100";
                    } else if (log.role === 'admin') {
                      roleBadge = "Super-Admin";
                      roleCol = "bg-emerald-50 text-emerald-800 border-emerald-200 font-bold";
                    }

                    const isActive = log.logoutTime === null;

                    return (
                      <tr key={log.id} className="hover:bg-slate-50/50 transition">
                        <td className="py-3.5 font-bold text-slate-900 flex items-center gap-2.5">
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs uppercase ${isActive ? 'bg-emerald-600 text-white shadow-sm' : 'bg-slate-100 text-slate-500 border border-slate-200'}`}>
                            {log.userFullName.substring(0, 2)}
                          </div>
                          <span>{log.userFullName}</span>
                        </td>
                        <td className="py-3.5">
                          <span className={`px-2 py-0.5 border text-[10px] rounded-lg ${roleCol}`}>
                            {roleBadge}
                          </span>
                        </td>
                        <td className="py-3.5 font-mono text-slate-600">{log.date}</td>
                        <td className="py-3.5 font-mono text-slate-600">
                          <span className="px-2 py-1 bg-emerald-50 text-emerald-900 border border-emerald-100 rounded-lg font-semibold">
                            {log.loginTime}
                          </span>
                        </td>
                        <td className="py-3.5 font-mono text-slate-600">
                          {isActive ? (
                            <span className="text-slate-400 italic">Session Active (En cours)</span>
                          ) : (
                            <span className="px-2 py-1 bg-slate-100 border border-slate-200 rounded-lg text-slate-600">
                              {log.logoutTime}
                            </span>
                          )}
                        </td>
                        <td className="py-3.5 text-right font-medium">
                          {isActive ? (
                            <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-emerald-100 text-emerald-800 border border-emerald-200 rounded-full text-[10px] uppercase font-mono font-bold">
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                              ACTIF — EN LIGNE
                            </span>
                          ) : (
                            <span className="inline-flex items-center px-2.5 py-1 bg-slate-100 text-slate-500 border border-slate-200 rounded-full text-[10px] uppercase font-mono">
                              Déconnecté
                            </span>
                          )}
                        </td>
                      </tr>
                    );
                  })}

                  {filteredLogs.length === 0 && (
                    <tr>
                      <td colSpan={6} className="py-12 text-center text-slate-400">
                        <div className="flex flex-col items-center justify-center gap-2">
                          <AlertCircle className="w-8 h-8 text-slate-350 animate-bounce" />
                          <p className="text-sm font-bold text-slate-800">Aucun historique d'activité trouvé</p>
                          <p className="text-[11px] text-slate-450">Veuillez modifier votre terme de recherche ou le filtre de rôle.</p>
                        </div>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
