import React, { useState, useEffect } from 'react';
import { Patient, Appointment, Prescription, User, ConnectionLog } from './types';
import { 
  INITIAL_PATIENTS, 
  INITIAL_APPOINTMENTS, 
  INITIAL_PRESCRIPTIONS,
  INITIAL_CONNECTION_LOGS
} from './seedData';
import LandingPage from './components/LandingPage';
import DoctorDashboard from './components/DoctorDashboard';
import PharmacistDashboard from './components/PharmacistDashboard';
import CashierDashboard from './components/CashierDashboard';
import AdminDashboard from './components/AdminDashboard';
import { 
  HeartPulse, ShieldAlert, LogOut, Bell, PhoneCall,
  MailCheck, CheckCircle2, UserCheck, LayoutDashboard 
} from 'lucide-react';

// Default list of clinical application users
const SEED_USERS: User[] = [
  { id: 'u-1', firstName: 'Jean-Marc', lastName: 'Koffi', role: 'doctor', username: 'docteur', password: '123' },
  { id: 'u-2', firstName: 'Sophie', lastName: 'Mensah', role: 'pharmacist', username: 'pharmacien', password: '123' },
  { id: 'u-3', firstName: 'Afiwa', lastName: 'Lawson', role: 'cashier', username: 'caissier', password: '123' },
  { id: 'u-4', firstName: 'Administrateur', lastName: 'Général', role: 'admin', username: 'admin', password: '123' }
];

export default function App() {
  // Session / Authentication state
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  // Users state
  const [users, setUsers] = useState<User[]>([]);

  // Navigation tab inside clinical portals
  const [activeTab, setActiveTab] = useState<'admin' | 'doctor' | 'pharmacist' | 'cashier'>('doctor');

  // Persistence States
  const [patients, setPatients] = useState<Patient[]>([]);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [prescriptions, setPrescriptions] = useState<Prescription[]>([]);
  const [connectionLogs, setConnectionLogs] = useState<ConnectionLog[]>([]);

  // Simulation emergency contact warning states
  const [triggeredAlertAppt, setTriggeredAlertAppt] = useState<Appointment | null>(null);
  const [alertActionStatus, setAlertActionStatus] = useState<'idle' | 'calling' | 'success'>('idle');

  // Load state and cache data on mount
  useEffect(() => {
    // 1. Load clinical users lists
    const cachedUsers = localStorage.getItem('cp_users');
    if (cachedUsers) {
      setUsers(JSON.parse(cachedUsers));
    } else {
      setUsers(SEED_USERS);
      localStorage.setItem('cp_users', JSON.stringify(SEED_USERS));
    }

    // 2. Load standard seed clinical data (Patients, appointments, prescriptions)
    const cachedPatients = localStorage.getItem('cp_patients');
    const cachedAppts = localStorage.getItem('cp_appointments');
    const cachedPrescs = localStorage.getItem('cp_prescriptions');
    const cachedLogs = localStorage.getItem('cp_connection_logs');

    if (cachedPatients) {
      setPatients(JSON.parse(cachedPatients));
    } else {
      setPatients(INITIAL_PATIENTS);
      localStorage.setItem('cp_patients', JSON.stringify(INITIAL_PATIENTS));
    }

    if (cachedAppts) {
      setAppointments(JSON.parse(cachedAppts));
    } else {
      setAppointments(INITIAL_APPOINTMENTS);
      localStorage.setItem('cp_appointments', JSON.stringify(INITIAL_APPOINTMENTS));
    }

    if (cachedPrescs) {
      setPrescriptions(JSON.parse(cachedPrescs));
    } else {
      setPrescriptions(INITIAL_PRESCRIPTIONS);
      localStorage.setItem('cp_prescriptions', JSON.stringify(INITIAL_PRESCRIPTIONS));
    }

    if (cachedLogs) {
      setConnectionLogs(JSON.parse(cachedLogs));
    } else {
      setConnectionLogs(INITIAL_CONNECTION_LOGS);
      localStorage.setItem('cp_connection_logs', JSON.stringify(INITIAL_CONNECTION_LOGS));
    }
  }, []);

  // Update lists with local persistence
  const updatePatients = (updatedList: Patient[]) => {
    setPatients(updatedList);
    localStorage.setItem('cp_patients', JSON.stringify(updatedList));
  };

  const updateAppointments = (updatedList: Appointment[]) => {
    setAppointments(updatedList);
    localStorage.setItem('cp_appointments', JSON.stringify(updatedList));
  };

  const updatePrescriptions = (updatedList: Prescription[]) => {
    setPrescriptions(updatedList);
    localStorage.setItem('cp_prescriptions', JSON.stringify(updatedList));
  };

  const updateUsers = (updatedUsers: User[]) => {
    setUsers(updatedUsers);
    localStorage.setItem('cp_users', JSON.stringify(updatedUsers));
  };

  // Actions handlers
  const handleAddPatient = (newPat: Patient) => {
    updatePatients([newPat, ...patients]);
  };

  const handleAddAppointment = (newApp: Appointment) => {
    updateAppointments([newApp, ...appointments]);
  };

  const handleAddPrescription = (newPres: Prescription) => {
    updatePrescriptions([newPres, ...prescriptions]);
  };

  const handleUpdateAppointmentStatus = (id: string, status: 'Scheduled' | 'Present' | 'Absent') => {
    const updated = appointments.map(appt => {
      if (appt.id === id) {
        return { ...appt, status };
      }
      return appt;
    });
    updateAppointments(updated);
  };

  const handleDispensePrescription = (id: string) => {
    const updated = prescriptions.map(p => {
      if (p.id === id) {
        return { ...p, isDispensed: true };
      }
      return p;
    });
    updatePrescriptions(updated);
  };

  const handleCashPrescription = (id: string) => {
    const updated = prescriptions.map(p => {
      if (p.id === id) {
        return { ...p, isPaid: true };
      }
      return p;
    });
    updatePrescriptions(updated);
  };

  // Admin user management functions
  const handleAddNewUser = (newUser: Omit<User, 'id'>) => {
    const formattedUser: User = {
      ...newUser,
      id: `u-${Date.now()}`
    };
    const updated = [...users, formattedUser];
    updateUsers(updated);
  };

  const handleDeleteUser = (id: string) => {
    const updated = users.filter(u => u.id !== id);
    updateUsers(updated);
  };

  // Login action callback called by LandingPage
  const handleLogin = (role: 'doctor' | 'pharmacist' | 'cashier' | 'admin', loggedUser: any) => {
    setCurrentUser(loggedUser);

    // Save login log
    try {
      const now = new Date();
      const dateStr = now.toISOString().split('T')[0];
      const timeStr = now.toTimeString().split(' ')[0];

      const newLog: ConnectionLog = {
        id: `log-${Date.now()}`,
        userId: loggedUser.id,
        userFullName: `${loggedUser.firstName} ${loggedUser.lastName}`,
        role: loggedUser.role,
        date: dateStr,
        loginTime: timeStr,
        logoutTime: null
      };

      const updated = [newLog, ...connectionLogs];
      setConnectionLogs(updated);
      localStorage.setItem('cp_connection_logs', JSON.stringify(updated));
    } catch (e) {
      console.warn("Failed to create connection log", e);
    }

    // Automatically pre-route the tab to their role
    if (role === 'admin') {
      setActiveTab('admin');
    } else {
      setActiveTab(role as any);
    }
  };

  const handleLogout = () => {
    if (currentUser) {
      try {
        const now = new Date();
        const timeStr = now.toTimeString().split(' ')[0];
        
        // Find the active login log for this user (the first one that has no logoutTime yet)
        const updated = connectionLogs.map(log => {
          if (log.userId === currentUser.id && log.logoutTime === null) {
            return { ...log, logoutTime: timeStr };
          }
          return log;
        });

        setConnectionLogs(updated);
        localStorage.setItem('cp_connection_logs', JSON.stringify(updated));
      } catch (e) {
        console.warn("Failed to update connection log for logout", e);
      }
    }
    setCurrentUser(null);
  };

  const handleClearLogs = () => {
    setConnectionLogs([]);
    localStorage.removeItem('cp_connection_logs');
  };

  // Find missed (Absent) appointments to display global alerts
  const missedAppointments = appointments.filter(a => a.status === 'Absent');

  const triggerMockContact = (appt: Appointment) => {
    setTriggeredAlertAppt(appt);
    setAlertActionStatus('idle');
  };

  const handleSendSimulatedNotification = (method: 'sms' | 'call' | 'email') => {
    setAlertActionStatus('calling');
    setTimeout(() => {
      setAlertActionStatus('success');
      setTimeout(() => {
        if (triggeredAlertAppt) {
          const updated = appointments.map(a => {
            if (a.id === triggeredAlertAppt.id) {
              return { ...a, status: 'Scheduled' as const };
            }
            return a;
          });
          updateAppointments(updated);
        }
        setTriggeredAlertAppt(null);
      }, 2000);
    }, 2000);
  };

  // Calculate stats for Admin monthly views (live dynamic variables)
  const totalRevenue = prescriptions.filter(p => p.isPaid).reduce((acc, curr) => acc + curr.totalPrice, 0);

  // If not logged in, show the beautiful green & white Landing page
  if (!currentUser) {
    return (
      <LandingPage 
        onLogin={handleLogin}
        users={users}
      />
    );
  }

  return (
    <div className="relative min-h-screen bg-emerald-50/20 text-slate-800 font-sans flex flex-col justify-between">
      
      {/* GLOBAL HEALTH HUB NAVIGATION HEADER - Beautiful White & Emerald Design */}
      <header className="bg-white border-b border-emerald-100 text-slate-800 sticky top-0 z-40 non-printable shadow-sm backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col md:flex-row justify-between items-center gap-4">
          
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="p-2 bg-emerald-600 rounded-xl text-white shadow-md">
              <HeartPulse className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <span className="text-xl font-extrabold tracking-tight text-slate-900">
                CliniquePlus
              </span>
              <span className="text-[10px] font-mono text-emerald-600 block tracking-wider uppercase font-semibold">Portail Professionnel</span>
            </div>
          </div>

          {/* ACTIVE PORTAL TAB SWITCHER - Restricted based on role */}
          {currentUser.role === 'admin' ? (
            // Admin has total rights over the application! Can toggle everything!
            <div className="flex bg-slate-100 p-1 rounded-xl border border-slate-200 text-xs font-semibold shadow-inner flex-wrap justify-center">
              <button
                onClick={() => setActiveTab('admin')}
                className={`px-4 py-2.5 rounded-lg transition-all flex items-center gap-1.5 cursor-pointer ${activeTab === 'admin' ? 'bg-emerald-600 text-white shadow-sm font-bold' : 'text-slate-600 hover:text-emerald-700'}`}
              >
                Super-Admin 👑
              </button>
              <button
                onClick={() => setActiveTab('doctor')}
                className={`px-4 py-2.5 rounded-lg transition-all flex items-center gap-1.5 cursor-pointer ${activeTab === 'doctor' ? 'bg-emerald-600 text-white shadow-sm font-bold' : 'text-slate-600 hover:text-emerald-700'}`}
              >
                Docteur 🩺
              </button>
              <button
                onClick={() => setActiveTab('pharmacist')}
                className={`px-4 py-2.5 rounded-lg transition-all flex items-center gap-1.5 cursor-pointer ${activeTab === 'pharmacist' ? 'bg-emerald-600 text-white shadow-sm font-bold' : 'text-slate-600 hover:text-emerald-700'}`}
              >
                Pharmacien 💊
              </button>
              <button
                onClick={() => setActiveTab('cashier')}
                className={`px-4 py-2.5 rounded-lg transition-all flex items-center gap-1.5 cursor-pointer ${activeTab === 'cashier' ? 'bg-emerald-600 text-white shadow-sm font-bold' : 'text-slate-600 hover:text-emerald-700'}`}
              >
                Caisse 💳
              </button>
            </div>
          ) : (
            // Other staff members are confined strictly to their dedicated module! No switches allowed.
            <div className="flex bg-slate-50 border border-slate-100 px-4 py-2 rounded-2xl text-xs font-mono font-bold text-slate-600 items-center gap-2">
              <div className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-pulse" />
              <span>Session Active : </span>
              <span className="uppercase text-emerald-800 font-extrabold">{currentUser.role === 'doctor' ? 'Docteur' : currentUser.role === 'pharmacist' ? 'Pharmacien' : 'Caissière'}</span>
            </div>
          )}

          {/* User badge and Logout */}
          <div className="flex items-center gap-3">
            <div className="text-right">
              <p className="text-xs font-bold text-slate-900">{currentUser.firstName} {currentUser.lastName}</p>
              <span className="text-[10px] uppercase font-mono text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded font-bold">{currentUser.role}</span>
            </div>
            
            <button
              onClick={handleLogout}
              className="p-2.5 bg-slate-100 hover:bg-rose-50 hover:text-rose-600 border border-slate-200 hover:border-rose-100 rounded-xl transition text-slate-600 cursor-pointer"
              title="Se déconnecter"
            >
              <LogOut className="w-4.5 h-4.5" />
            </button>
          </div>

        </div>
      </header>

      {/* NO SHOW CLINICAL WARNINGS BAR - Styled clear white-emerald warning */}
      {missedAppointments.length > 0 && (
        <section className="bg-rose-50 border-b border-rose-100 px-6 py-3.5 text-rose-950 flex flex-col sm:flex-row items-center justify-between gap-4 non-printable relative z-20 shadow-sm animate-pulse">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-rose-600 text-white rounded-lg">
              <Bell className="w-4 h-4" />
            </div>
            <div>
              <p className="text-xs font-extrabold uppercase font-mono tracking-wider text-rose-700">Alerte Clinique de Rendez-vous Non-Honoré</p>
              <p className="text-[11px] text-slate-500 font-medium">Les patients programmés ci-dessous ne se sont pas présentés à leur consultation.</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 items-center">
            {missedAppointments.map((appt) => (
              <button
                key={appt.id}
                onClick={() => triggerContactAlertAction(appt)}
                className="bg-white hover:bg-rose-600 hover:text-white text-rose-700 font-bold text-[11px] border border-rose-200 hover:border-rose-600 px-3 py-1.5 rounded-lg transition flex items-center gap-1 shadow-sm cursor-pointer"
              >
                📞 {appt.patientName} ({appt.time})
              </button>
            ))}
          </div>
        </section>
      )}

      {/* MAIN WORKSTATION PORTAL */}
      <main className="max-w-7xl mx-auto w-full px-6 py-8 flex-grow">
        
        {/* CONDITIONAL RENDER ACCORDING TO ACTIVE USER ACCESS RIGTHS */}
        {activeTab === 'admin' && currentUser.role === 'admin' && (
          <AdminDashboard
            users={users}
            onAddUser={handleAddNewUser}
            onDeleteUser={handleDeleteUser}
            patientsCount={patients.length}
            prescriptionsCount={prescriptions.length}
            totalRevenue={totalRevenue}
            connectionLogs={connectionLogs}
            onClearLogs={handleClearLogs}
          />
        )}

        {activeTab === 'doctor' && (
          <DoctorDashboard
            patients={patients}
            appointments={appointments}
            prescriptions={prescriptions}
            onAddPatient={handleAddPatient}
            onAddAppointment={handleAddAppointment}
            onAddPrescription={handleAddPrescription}
            onUpdateAppointmentStatus={handleUpdateAppointmentStatus}
          />
        )}

        {activeTab === 'pharmacist' && (
          <PharmacistDashboard
            prescriptions={prescriptions}
            onDispensePrescription={handleDispensePrescription}
          />
        )}

        {activeTab === 'cashier' && (
          <CashierDashboard
            patients={patients}
            appointments={appointments}
            prescriptions={prescriptions}
            onCashPrescription={handleCashPrescription}
          />
        )}

      </main>

      {/* MOCK COMMUNICATION TRIGGER ALERT MODAL */}
      {triggeredAlertAppt && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 non-printable">
          <div className="bg-white rounded-3xl w-full max-w-md overflow-hidden shadow-2xl border border-slate-100">
            <div className="bg-emerald-600 p-6 text-white flex justify-between items-center">
              <h3 className="font-extrabold text-sm tracking-tight uppercase font-mono flex items-center gap-2 text-white">
                <ShieldAlert className="w-5 h-5 text-white animate-bounce" /> Relancer le Patient Absent
              </h3>
              <button onClick={() => setTriggeredAlertAppt(null)} className="text-white hover:text-slate-100 transition font-bold text-xl cursor-pointer">×</button>
            </div>

            <div className="p-6 md:p-8 space-y-4 text-center">
              <p className="text-sm font-semibold text-slate-800">
                Vous allez émettre un rappel clinique automatique de rendez-vous manqué à <strong>{triggeredAlertAppt.patientName}</strong>.
              </p>
              
              <div className="bg-emerald-50 border border-emerald-100 p-3.5 rounded-xl text-left text-xs text-slate-750">
                <strong>Motif de consultation archivé : </strong>
                {triggeredAlertAppt.reason}
              </div>

              {alertActionStatus === 'idle' && (
                <div className="grid grid-cols-1 gap-2 pt-4 text-xs font-bold">
                  <button
                    onClick={() => handleSendSimulatedNotification('sms')}
                    className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl flex items-center justify-center gap-2 cursor-pointer shadow-sm"
                  >
                    <MailCheck className="w-4 h-4 text-white" /> Transmettre un SMS de Relance Patient
                  </button>
                  <button
                    onClick={() => handleSendSimulatedNotification('call')}
                    className="w-full py-3 border border-slate-200 hover:bg-slate-50 text-slate-700 rounded-xl flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <PhoneCall className="w-4 h-4 text-emerald-600" /> Lancer l'Appel Vocal Automatisé
                  </button>
                </div>
              )}

              {alertActionStatus === 'calling' && (
                <div className="p-8 space-y-3">
                  <div className="w-8 h-8 lg:w-10 lg:h-10 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
                  <p className="text-xs text-slate-500 font-medium">Relance téléphonique en cours sur les réseaux...</p>
                </div>
              )}

              {alertActionStatus === 'success' && (
                <div className="p-8 space-y-3 text-emerald-700">
                  <CheckCircle2 className="w-12 h-12 mx-auto text-emerald-600 animate-bounce" />
                  <p className="text-xs font-bold font-mono">Notification transmise avec succès !</p>
                  <p className="text-[10px] text-slate-400">Statut du patient réinitialisé "À reprogrammer"</p>
                </div>
              )}

            </div>
          </div>
        </div>
      )}

      {/* FOOTER METADATA BAR */}
      <footer className="bg-white py-6 text-center text-xs text-slate-500 border-t border-emerald-100 non-printable shadow-inner">
        <p>© 2026 CliniquePlus — Tous droits réservés. Gestion et suivi médical temps réel.</p>
      </footer>

    </div>
  );

  function triggerContactAlertAction(appt: Appointment) {
    triggerMockContact(appt);
  }
}
