import React, { useState } from 'react';
import { Patient, Appointment, Prescription, MedicationItem } from '../types';
import { 
  UserPlus, Calendar, Plus, Trash2, FileText, ClipboardList, 
  Search, ShieldAlert, CheckCircle2, User, HelpCircle, FileCheck2, UserCheck
} from 'lucide-react';

interface DoctorDashboardProps {
  patients: Patient[];
  appointments: Appointment[];
  prescriptions: Prescription[];
  onAddPatient: (patient: Patient) => void;
  onAddAppointment: (appointment: Appointment) => void;
  onAddPrescription: (prescription: Prescription) => void;
  onUpdateAppointmentStatus: (id: string, status: 'Scheduled' | 'Present' | 'Absent') => void;
}

export default function DoctorDashboard({
  patients,
  appointments,
  prescriptions,
  onAddPatient,
  onAddAppointment,
  onAddPrescription,
  onUpdateAppointmentStatus
}: DoctorDashboardProps) {

  // Search state
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(patients[0] || null);
  
  // Forms states
  const [showAddPatient, setShowAddPatient] = useState(false);
  const [showAddPrescription, setShowAddPrescription] = useState(false);
  const [showAddAppointment, setShowAddAppointment] = useState(false);

  // New Patient Form state
  const [newPatient, setNewPatient] = useState({
    firstName: '',
    lastName: '',
    birthDate: '',
    gender: 'M' as 'M' | 'F' | 'Autre',
    phone: '',
    email: '',
    address: '',
    bloodType: 'O+',
    allergies: '',
    medicalHistory: '',
    antecedents: ''
  });

  // New Prescription Form state
  const [prescMedications, setPrescMedications] = useState<MedicationItem[]>([]);
  const [newMed, setNewMed] = useState({
    name: '',
    dosage: '',
    frequency: '',
    duration: '',
    quantity: 1,
    unitPrice: 1500
  });
  const [prescInstructions, setPrescInstructions] = useState('');

  // New Appointment Form state
  const [newAppt, setNewAppt] = useState({
    patientId: '',
    time: '09:00',
    date: new Date().toISOString().split('T')[0],
    reason: ''
  });

  // Filter patients by search term
  const filteredPatients = patients.filter(p => 
    `${p.firstName} ${p.lastName}`.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.phone.includes(searchTerm)
  );

  const handleCreatePatient = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPatient.firstName || !newPatient.lastName) return;

    const patientToAdd: Patient = {
      id: `pat-${Date.now()}`,
      firstName: newPatient.firstName,
      lastName: newPatient.lastName,
      birthDate: newPatient.birthDate || "1990-01-01",
      gender: newPatient.gender,
      phone: newPatient.phone || "Non spécifié",
      email: newPatient.email || "Non spécifié",
      address: newPatient.address || "Non spécifié",
      bloodType: newPatient.bloodType,
      allergies: newPatient.allergies ? newPatient.allergies.split(',').map(s => s.trim()) : ["Aucune"],
      medicalHistory: newPatient.medicalHistory ? newPatient.medicalHistory.split(',').map(s => s.trim()) : [],
      antecedents: newPatient.antecedents || "Aucun antécédent particulier.",
      createdAt: new Date().toISOString()
    };

    onAddPatient(patientToAdd);
    setSelectedPatient(patientToAdd);
    setShowAddPatient(false);
    // Reset
    setNewPatient({
      firstName: '',
      lastName: '',
      birthDate: '',
      gender: 'M',
      phone: '',
      email: '',
      address: '',
      bloodType: 'O+',
      allergies: '',
      medicalHistory: '',
      antecedents: ''
    });
  };

  const handleAddMedToPrescription = () => {
    if (!newMed.name) return;
    const medItem: MedicationItem = {
      id: `med-${Date.now()}`,
      name: newMed.name,
      dosage: newMed.dosage || "1 comprimé",
      frequency: newMed.frequency || "1 fois par jour",
      duration: newMed.duration || "7 jours",
      quantity: Number(newMed.quantity) || 1,
      unitPrice: Number(newMed.unitPrice) || 1500
    };
    setPrescMedications([...prescMedications, medItem]);
    setNewMed({
      name: '',
      dosage: '',
      frequency: '',
      duration: '',
      quantity: 1,
      unitPrice: 1500
    });
  };

  const handleRemoveMedFromPrescription = (id: string) => {
    setPrescMedications(prescMedications.filter(m => m.id !== id));
  };

  const handleCreatePrescription = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPatient || prescMedications.length === 0) return;

    const total = prescMedications.reduce((acc, current) => {
      return acc + (current.unitPrice * current.quantity);
    }, 0);

    const presc: Prescription = {
      id: `pres-${Date.now()}`,
      patientId: selectedPatient.id,
      patientName: `${selectedPatient.firstName} ${selectedPatient.lastName}`,
      doctorName: "Dr. Françoise Bernard", // current simulated practitioner
      date: new Date().toISOString().split('T')[0],
      medications: prescMedications,
      instructions: prescInstructions || "Prendre conformément à la prescription.",
      totalPrice: total,
      isPaid: false,
      isDispensed: false
    };

    onAddPrescription(presc);
    setShowAddPrescription(false);
    setPrescMedications([]);
    setPrescInstructions('');
  };

  const handleCreateAppointment = (e: React.FormEvent) => {
    e.preventDefault();
    const pat = patients.find(p => p.id === newAppt.patientId);
    if (!pat) return;

    const appt: Appointment = {
      id: `app-${Date.now()}`,
      patientId: pat.id,
      patientName: `${pat.firstName} ${pat.lastName}`,
      doctorName: "Dr. Françoise Bernard",
      date: newAppt.date,
      time: newAppt.time,
      status: 'Scheduled',
      reason: newAppt.reason || "Consultation médicale de suivi"
    };

    onAddAppointment(appt);
    setShowAddAppointment(false);
    setNewAppt({
      patientId: '',
      time: '09:00',
      date: new Date().toISOString().split('T')[0],
      reason: ''
    });
  };

  // Get current patient prescriptions
  const patientPrescriptions = selectedPatient 
    ? prescriptions.filter(p => p.patientId === selectedPatient.id)
    : [];

  // Get current patient appointments
  const patientAppointments = selectedPatient
    ? appointments.filter(a => a.patientId === selectedPatient.id)
    : [];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 text-slate-800">
      
      {/* LEFT COLUMN: PATIENTS SEARCH & SIDEBAR */}
      <div className="lg:col-span-4 bg-white border border-slate-200 shadow-sm rounded-3xl p-6">
        <div className="flex justify-between items-center mb-6">
          <h3 className="font-bold text-lg text-slate-900 flex items-center gap-2">
            <ClipboardList className="w-5 h-5 text-emerald-500" /> Patients ({patients.length})
          </h3>
          <button
            onClick={() => setShowAddPatient(true)}
            className="p-2 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 rounded-xl transition flex items-center gap-1.5 text-xs font-semibold border border-emerald-100"
          >
            <UserPlus className="w-4 h-4" /> Nouveau
          </button>
        </div>

        {/* Search */}
        <div className="relative mb-6">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3.5" />
          <input
            type="text"
            placeholder="Rechercher nom ou téléphone..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-4 py-2.5 text-sm focus:outline-none focus:border-emerald-500 transition"
          />
        </div>

        {/* Patients List */}
        <div className="space-y-2 max-h-[500px] overflow-y-auto">
          {filteredPatients.map((p) => (
            <button
              key={p.id}
              onClick={() => setSelectedPatient(p)}
              className={`w-full text-left p-3.5 rounded-2xl border transition duration-200 flex justify-between items-center ${selectedPatient?.id === p.id ? 'bg-emerald-50 border-emerald-200 text-emerald-950' : 'bg-slate-50 hover:bg-slate-100 border-slate-100 text-slate-700'}`}
            >
              <div>
                <p className="font-bold text-sm">{p.firstName} {p.lastName}</p>
                <p className="text-xs text-slate-500 mt-0.5">{p.phone}</p>
              </div>
              <div className="text-right flex flex-col items-end gap-1">
                <span className={`px-2 py-0.5 text-[10px] uppercase font-mono tracking-wider rounded-md font-semibold ${p.gender === 'M' ? 'bg-blue-100 text-blue-800' : p.gender === 'F' ? 'bg-pink-100 text-pink-800' : 'bg-purple-100 text-purple-800'}`}>
                  {p.gender}
                </span>
                <span className="text-[10px] bg-slate-200/60 dark:bg-slate-200 font-bold px-1.5 py-0.5 rounded text-slate-700 font-mono">
                  {p.bloodType}
                </span>
              </div>
            </button>
          ))}
          {filteredPatients.length === 0 && (
            <p className="text-center text-slate-400 py-8 text-sm">Aucun patient trouvé.</p>
          )}
        </div>

        {/* Quick add appointment */}
        <button
          onClick={() => setShowAddAppointment(true)}
          className="mt-6 w-full py-3 border border-dashed border-slate-300 hover:border-emerald-500 rounded-2xl flex items-center justify-center gap-2 text-sm font-semibold text-slate-600 hover:text-emerald-700 hover:bg-emerald-50/20 transition duration-200"
        >
          <Calendar className="w-4 h-4 text-emerald-500" /> Planifier un Rendez-vous
        </button>
      </div>

      {/* RIGHT COLUMN: PATIENT DOSSIER & COMPREHENSIVE ACTIONS */}
      <div className="lg:col-span-8 space-y-6">
        
        {selectedPatient ? (
          <div className="bg-white border border-slate-200 shadow-sm rounded-3xl overflow-hidden">
            {/* Header banner */}
            <div className="bg-emerald-950 p-6 md:p-8 text-white flex flex-col md:flex-row justify-between items-start md:items-center gap-4 animate-fadeIn">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-emerald-500 rounded-2xl flex items-center justify-center text-xl font-bold">
                  {selectedPatient.firstName[0]}{selectedPatient.lastName[0]}
                </div>
                <div>
                  <h2 className="text-2xl font-extrabold tracking-tight">{selectedPatient.firstName} {selectedPatient.lastName}</h2>
                  <p className="text-xs font-mono text-emerald-400 mt-1">Dossier ID: {selectedPatient.id} • Inscrit le {new Date(selectedPatient.createdAt).toLocaleDateString()}</p>
                </div>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => setShowAddPrescription(true)}
                  className="px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold text-sm rounded-xl transition flex items-center gap-2"
                >
                  <Plus className="w-4 h-4" /> Prescrire Ordonnance
                </button>
              </div>
            </div>

            {/* Dossier info rows */}
            <div className="p-6 md:p-8 space-y-8">
              
              {/* Patient Profile Details Grid */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 p-4 bg-slate-50 rounded-2xl text-xs">
                <div>
                  <span className="text-slate-400 uppercase font-mono tracking-wider block mb-1">Date de Naissance</span>
                  <span className="font-semibold text-slate-900">{selectedPatient.birthDate}</span>
                </div>
                <div>
                  <span className="text-slate-400 uppercase font-mono tracking-wider block mb-1">Téléphone</span>
                  <span className="font-semibold text-slate-900">{selectedPatient.phone}</span>
                </div>
                <div>
                  <span className="text-slate-400 uppercase font-mono tracking-wider block mb-1">Email</span>
                  <span className="font-semibold text-slate-900 text-ellipsis overflow-hidden block">{selectedPatient.email}</span>
                </div>
                <div>
                  <span className="text-slate-400 uppercase font-mono tracking-wider block mb-1">Adresse Habituelle</span>
                  <span className="font-semibold text-slate-900">{selectedPatient.address}</span>
                </div>
              </div>

              {/* Antecedents and History */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-5 border border-slate-100 rounded-2xl">
                  <h4 className="font-bold text-slate-950 text-sm mb-3 flex items-center gap-2">
                    <FileText className="w-4 h-4 text-emerald-500" /> Antécédents Médicaux / Chirurgicaux
                  </h4>
                  <p className="text-slate-600 text-sm leading-relaxed bg-slate-50 p-3.5 rounded-xl border border-slate-100">
                    {selectedPatient.antecedents}
                  </p>
                </div>

                <div className="p-5 border border-slate-100 rounded-2xl">
                  <h4 className="font-bold text-slate-950 text-sm mb-3 flex items-center gap-2">
                    <ShieldAlert className="w-4 h-4 text-rose-500" /> Allergies Signalées
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedPatient.allergies.map((allergy, i) => (
                      <span key={i} className="px-3 py-1.5 bg-rose-50 text-rose-800 border border-rose-100 text-xs font-semibold rounded-lg">
                        {allergy}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Dossier Evolutif System Tracking */}
              <div>
                <h4 className="font-bold text-slate-950 text-sm mb-4 flex items-center gap-2">
                  <ClipboardList className="w-4 h-4 text-emerald-500" /> Parcours Médical & Évolution Clinique
                </h4>
                <div className="space-y-4">
                  {patientAppointments.length > 0 ? (
                    patientAppointments.map((appt) => (
                      <div key={appt.id} className="p-4 bg-slate-50 border border-slate-200/60 rounded-xl flex flex-col md:flex-row justify-between gap-4">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-sm text-slate-900">{appt.reason}</span>
                            <span className="text-xs text-slate-500 font-mono">— le {appt.date} à {appt.time}</span>
                          </div>
                          <p className="text-xs text-slate-500">Praticien responsable : <span className="text-slate-700 font-medium">{appt.doctorName}</span></p>
                        </div>
                        
                        <div className="flex items-center gap-2">
                          <span className="text-xs text-slate-400 font-medium">Statut de présence:</span>
                          <select
                            value={appt.status}
                            onChange={(e) => onUpdateAppointmentStatus(appt.id, e.target.value as any)}
                            className={`text-xs px-2.5 py-1.5 rounded-lg font-bold border transition focus:outline-none ${appt.status === 'Present' ? 'bg-emerald-50 border-emerald-200 text-emerald-800' : appt.status === 'Absent' ? 'bg-rose-50 border-rose-200 text-rose-800' : 'bg-blue-50 border-blue-200 text-blue-800'}`}
                          >
                            <option value="Scheduled">Prévu (En attente)</option>
                            <option value="Present">Présent (Consulté)</option>
                            <option value="Absent">Absent (Alerte No-Show)</option>
                          </select>
                        </div>
                      </div>
                    ))
                  ) : (
                    <p className="text-xs text-slate-400 bg-slate-50 p-4 rounded-xl text-center">Aucun événement de rendez-vous programmé pour ce dossier.</p>
                  )}
                </div>
              </div>

              {/* Historical Prescriptions from Doctors */}
              <div>
                <h4 className="font-bold text-slate-950 text-sm mb-4 flex items-center gap-2">
                  <FileCheck2 className="w-4 h-4 text-emerald-500" /> Historique des Ordonnances Médicales
                </h4>
                <div className="space-y-4">
                  {patientPrescriptions.length > 0 ? (
                    patientPrescriptions.map((presc) => (
                      <div key={presc.id} className="p-5 border border-slate-200 rounded-2xl bg-slate-50/50">
                        <div className="flex justify-between items-start mb-3">
                          <div>
                            <span className="text-xs text-slate-400 block font-mono">ORDONNANCE REF: {presc.id}</span>
                            <span className="text-sm font-bold text-slate-800">Éditée le {presc.date}</span>
                          </div>
                          <div className="flex gap-2">
                            <span className={`px-2 py-0.5 rounded text-xs font-semibold ${presc.isPaid ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}`}>
                              {presc.isPaid ? 'Payé' : 'En attente Caisse'}
                            </span>
                            <span className={`px-2 py-0.5 rounded text-xs font-semibold ${presc.isDispensed ? 'bg-teal-100 text-teal-800' : 'bg-slate-200 text-slate-700'}`}>
                              {presc.isDispensed ? 'Médicaments Délivrés' : 'Non Délivrés'}
                            </span>
                          </div>
                        </div>

                        {/* List meds */}
                        <div className="space-y-1 mb-3">
                          {presc.medications.map((med, i) => (
                            <div key={i} className="text-xs flex justify-between p-1 bg-white rounded border border-slate-100">
                              <span><strong>{med.name}</strong> — {med.dosage} ({med.frequency} pendant {med.duration})</span>
                              <span className="font-mono text-slate-600">Qté: {med.quantity} • {(med.unitPrice * med.quantity).toLocaleString('fr-FR')} FCFA</span>
                            </div>
                          ))}
                        </div>

                        <p className="text-xs text-slate-500 italic bg-white p-2.5 rounded border border-slate-100">
                          <strong>Indications cliniques: </strong>{presc.instructions}
                        </p>
                      </div>
                    ))
                  ) : (
                    <p className="text-xs text-slate-400 bg-slate-50 p-4 rounded-xl text-center">Aucune ordonnance émise pour le moment.</p>
                  )}
                </div>
              </div>

            </div>
          </div>
        ) : (
          <div className="bg-white/95 border border-slate-200 shadow-xl rounded-3xl p-8 text-center text-slate-700 backdrop-blur-md">
            <div className="max-w-md mx-auto">
              <img 
                src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=800" 
                alt="Équipe médicale de la clinique" 
                referrerPolicy="no-referrer"
                className="w-full h-48 object-cover rounded-2xl mb-6 shadow-md border border-slate-100"
              />
              <div className="p-2 bg-emerald-50 text-emerald-700 rounded-xl inline-flex items-center gap-2 mb-4 font-mono text-[10px] uppercase tracking-wider font-bold">
                🩺 Module de Diagnostic Clinique
              </div>
              <h3 className="font-extrabold text-xl text-slate-900 mb-2">Bienvenue sur votre Espace de Soins</h3>
              <p className="text-sm text-slate-600 leading-relaxed max-w-sm mx-auto mb-6">
                Sélectionnez la fiche d'un patient existant dans la liste de gauche pour consulter son historique médical, prescrire de nouvelles ordonnances et planifier ses futurs rendez-vous.
              </p>
              
              <div className="grid grid-cols-2 gap-4 text-left border-t border-slate-100 pt-6">
                <div className="p-3 bg-slate-50/50 rounded-xl border border-slate-150">
                  <p className="font-bold text-slate-900 text-xs">Suivi en direct</p>
                  <p className="text-[10px] text-slate-500 mt-0.5">Taux de consultation de la journée mis à jour en temps réel.</p>
                </div>
                <div className="p-3 bg-slate-50/50 rounded-xl border border-slate-150">
                  <p className="font-bold text-slate-900 text-xs">Sécurité BDD</p>
                  <p className="text-[10px] text-slate-500 mt-0.5">Données protégées par cryptage clinique standard standard.</p>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>

      {/* MODAL 1: ADD PATIENT DOSSIER */}
      {showAddPatient && (
        <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl w-full max-w-2xl overflow-hidden shadow-2xl border border-slate-100">
            <div className="bg-slate-950 p-6 text-white flex justify-between items-center">
              <h3 className="font-bold text-lg flex items-center gap-2"><UserPlus className="w-5 h-5 text-emerald-400" /> Créer un Nouveau Dossier Patient</h3>
              <button onClick={() => setShowAddPatient(false)} className="text-slate-400 hover:text-white transition font-bold text-xl">×</button>
            </div>
            
            <form onSubmit={handleCreatePatient} className="p-6 md:p-8 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-slate-500 font-mono block mb-1.5 uppercase">Prénom *</label>
                  <input
                    type="text"
                    required
                    value={newPatient.firstName}
                    onChange={(e) => setNewPatient({ ...newPatient, firstName: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 text-sm focus:outline-none focus:border-emerald-500"
                    placeholder="ex. Jean"
                  />
                </div>
                <div>
                  <label className="text-xs text-slate-500 font-mono block mb-1.5 uppercase">Nom de Famille *</label>
                  <input
                    type="text"
                    required
                    value={newPatient.lastName}
                    onChange={(e) => setNewPatient({ ...newPatient, lastName: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 text-sm focus:outline-none focus:border-emerald-500"
                    placeholder="ex. Dupont"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="text-xs text-slate-500 font-mono block mb-1.5 uppercase">Date de Naissance</label>
                  <input
                    type="date"
                    value={newPatient.birthDate}
                    onChange={(e) => setNewPatient({ ...newPatient, birthDate: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 text-sm focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs text-slate-500 font-mono block mb-1.5 uppercase">Genre</label>
                  <select
                    value={newPatient.gender}
                    onChange={(e) => setNewPatient({ ...newPatient, gender: e.target.value as any })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 text-sm focus:outline-none"
                  >
                    <option value="M">Masculin</option>
                    <option value="F">Féminin</option>
                    <option value="Autre">Autre</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs text-slate-500 font-mono block mb-1.5 uppercase">Groupe Sanguin</label>
                  <select
                    value={newPatient.bloodType}
                    onChange={(e) => setNewPatient({ ...newPatient, bloodType: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 text-sm focus:outline-none"
                  >
                    <option value="A+">A+</option>
                    <option value="A-">A-</option>
                    <option value="B+">B+</option>
                    <option value="B-">B-</option>
                    <option value="AB+">AB+</option>
                    <option value="AB-">AB-</option>
                    <option value="O+">O+</option>
                    <option value="O-">O-</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-slate-500 font-mono block mb-1.5 uppercase">Téléphone</label>
                  <input
                    type="text"
                    value={newPatient.phone}
                    onChange={(e) => setNewPatient({ ...newPatient, phone: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 text-sm focus:outline-none"
                    placeholder="+33 6...."
                  />
                </div>
                <div>
                  <label className="text-xs text-slate-500 font-mono block mb-1.5 uppercase">Email Correspondant</label>
                  <input
                    type="email"
                    value={newPatient.email}
                    onChange={(e) => setNewPatient({ ...newPatient, email: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 text-sm focus:outline-none"
                    placeholder="adresse@mail.com"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs text-slate-500 font-mono block mb-1.5 uppercase">Adresse Postale</label>
                <input
                  type="text"
                  value={newPatient.address}
                  onChange={(e) => setNewPatient({ ...newPatient, address: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 text-sm focus:outline-none"
                  placeholder="123 Rue de la Clinique, Paris"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-slate-500 font-mono block mb-1.5 uppercase">Allergies connues (Séparées par virgules)</label>
                  <input
                    type="text"
                    value={newPatient.allergies}
                    onChange={(e) => setNewPatient({ ...newPatient, allergies: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 text-sm focus:outline-none"
                    placeholder="Pénicilline, Arachides..."
                  />
                </div>
                <div>
                  <label className="text-xs text-slate-500 font-mono block mb-1.5 uppercase">Historique Médical / Diagnostic habituel</label>
                  <input
                    type="text"
                    value={newPatient.medicalHistory}
                    onChange={(e) => setNewPatient({ ...newPatient, medicalHistory: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 text-sm focus:outline-none"
                    placeholder="Diabète type 2, Asthme..."
                  />
                </div>
              </div>

              <div>
                <label className="text-xs text-slate-500 font-mono block mb-1.5 uppercase">Antécédents Globaux (Chirurgies, Mode de Vie, Famille)</label>
                <textarea
                  value={newPatient.antecedents}
                  onChange={(e) => setNewPatient({ ...newPatient, antecedents: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 text-sm h-20 focus:outline-none resize-none"
                  placeholder="Fractures antérieures, interventions cliniques..."
                ></textarea>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowAddPatient(false)}
                  className="px-6 py-2.5 border border-slate-200 text-slate-600 rounded-xl text-sm font-semibold hover:bg-slate-50"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold rounded-xl text-sm"
                >
                  Valider l'Inscription
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 2: MEDICAL PRESCRIPTION GENERATOR */}
      {showAddPrescription && selectedPatient && (
        <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl w-full max-w-3xl overflow-hidden shadow-2xl border border-slate-100">
            <div className="bg-slate-950 p-6 text-white flex justify-between items-center">
              <div>
                <h3 className="font-bold text-lg flex items-center gap-2"><Plus className="w-5 h-5 text-emerald-400" /> Émettre Ordonnance d'Hôpital</h3>
                <p className="text-xs text-slate-400">Pour : {selectedPatient.firstName} {selectedPatient.lastName}</p>
              </div>
              <button onClick={() => setShowAddPrescription(false)} className="text-slate-400 hover:text-white transition font-bold text-xl">×</button>
            </div>
            
            <div className="p-6 md:p-8 space-y-6 max-h-[500px] overflow-y-auto">
              
              {/* Form to add single medication item */}
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/60 space-y-4">
                <h4 className="text-xs font-bold font-mono text-slate-500 uppercase">Ajouter un Médicament au Panier</h4>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <div className="md:col-span-2">
                    <label className="text-[10px] uppercase font-mono text-slate-400 block mb-1">Nom du Médicament</label>
                    <input
                      type="text"
                      value={newMed.name}
                      onChange={(e) => setNewMed({ ...newMed, name: e.target.value })}
                      className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-emerald-500"
                      placeholder="ex. Doliprane 1000mg, Amoxicilline..."
                    />
                  </div>
                  <div>
                    <label className="text-[10px] uppercase font-mono text-slate-400 block mb-1">Posologie</label>
                    <input
                      type="text"
                      value={newMed.dosage}
                      onChange={(e) => setNewMed({ ...newMed, dosage: e.target.value })}
                      className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs"
                      placeholder="ex. 1 comprimé"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
                  <div className="md:col-span-2">
                    <label className="text-[10px] uppercase font-mono text-slate-400 block mb-1">Fréquence de Prise</label>
                    <input
                      type="text"
                      value={newMed.frequency}
                      onChange={(e) => setNewMed({ ...newMed, frequency: e.target.value })}
                      className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs"
                      placeholder="ex. 3 fois par jour"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] uppercase font-mono text-slate-400 block mb-1">Durée</label>
                    <input
                      type="text"
                      value={newMed.duration}
                      onChange={(e) => setNewMed({ ...newMed, duration: e.target.value })}
                      className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs"
                      placeholder="ex. 5 jours"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] uppercase font-mono text-slate-400 block mb-1">Boîtes (Qté)</label>
                    <input
                      type="number"
                      min="1"
                      value={newMed.quantity}
                      onChange={(e) => setNewMed({ ...newMed, quantity: parseInt(e.target.value) || 1 })}
                      className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs font-mono"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] uppercase font-mono text-slate-400 block mb-1">Prix Unitaire (FCFA)</label>
                    <input
                      type="number"
                      step="1"
                      min="1"
                      value={newMed.unitPrice}
                      onChange={(e) => setNewMed({ ...newMed, unitPrice: parseInt(e.target.value) || 1500 })}
                      className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs font-mono"
                    />
                  </div>
                </div>

                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={handleAddMedToPrescription}
                    className="px-4 py-2 bg-emerald-50 text-emerald-800 border border-emerald-100 hover:bg-emerald-100 font-semibold text-xs rounded-xl flex items-center gap-1.5 transition"
                  >
                    <Plus className="w-3.5 h-3.5" /> Insérer Médicament
                  </button>
                </div>
              </div>

              {/* List added meds */}
              <div className="space-y-2">
                <h4 className="text-xs font-bold font-mono text-slate-500 uppercase">Médicaments Prescrits ({prescMedications.length})</h4>
                {prescMedications.length > 0 ? (
                  <div className="space-y-1.5 max-h-[150px] overflow-y-auto">
                    {prescMedications.map((item, index) => (
                      <div key={item.id} className="p-3 bg-slate-50 border border-slate-100 rounded-xl flex justify-between items-center text-xs">
                        <div>
                          <p className="font-bold text-slate-900">{item.name}</p>
                          <p className="text-slate-500 mt-0.5">{item.dosage} • {item.frequency} during {item.duration}</p>
                        </div>
                        <div className="flex items-center gap-4">
                          <span className="font-mono text-slate-600 font-semibold">{item.quantity} x {item.unitPrice.toLocaleString('fr-FR')} FCFA ({(item.quantity * item.unitPrice).toLocaleString('fr-FR')} FCFA)</span>
                          <button
                            type="button"
                            onClick={() => handleRemoveMedFromPrescription(item.id)}
                            className="text-rose-500 hover:text-rose-700 p-1"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-slate-400 bg-slate-50 p-4 rounded-xl text-center">Aucun médicament ajouté à l'ordonnance pour l'instant.</p>
                )}
              </div>

              <div>
                <label className="text-xs text-slate-500 font-mono block mb-1.5 uppercase">Instructions Cliniques Pratiques / Conseils du Docteur</label>
                <textarea
                  value={prescInstructions}
                  onChange={(e) => setPrescInstructions(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 text-sm h-16 focus:outline-none resize-none"
                  placeholder="ex. Boire beaucoup d'eau, éviter l'alcool pendant le traitement..."
                ></textarea>
              </div>

              <form onSubmit={handleCreatePrescription} className="pt-4 border-t border-slate-100 flex justify-between items-center">
                <div className="text-sm">
                  <span className="text-slate-500 font-mono">Sous-Total Pharmacie : </span>
                  <span className="font-bold text-slate-900 font-mono text-lg">
                    {prescMedications.reduce((acc, current) => acc + (current.unitPrice * current.quantity), 0).toLocaleString('fr-FR')} FCFA
                  </span>
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setShowAddPrescription(false)}
                    className="px-6 py-2 border border-slate-200 text-slate-600 rounded-xl text-sm font-semibold hover:bg-slate-50"
                  >
                    Fermer
                  </button>
                  <button
                    type="submit"
                    disabled={prescMedications.length === 0}
                    className={`px-6 py-2 font-bold rounded-xl text-sm ${prescMedications.length > 0 ? 'bg-emerald-500 hover:bg-emerald-600 text-slate-950' : 'bg-slate-200 text-slate-400 cursor-not-allowed'}`}
                  >
                    Valider l'Ordonnance
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 3: SCHEDULE APPOINTMENT */}
      {showAddAppointment && (
        <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl w-full max-w-md overflow-hidden shadow-2xl border border-slate-100">
            <div className="bg-slate-950 p-6 text-white flex justify-between items-center">
              <h3 className="font-bold text-lg flex items-center gap-2"><Calendar className="w-5 h-5 text-emerald-400" /> Planifier un Rendez-vous</h3>
              <button onClick={() => setShowAddAppointment(false)} className="text-slate-400 hover:text-white transition font-bold text-xl">×</button>
            </div>

            <form onSubmit={handleCreateAppointment} className="p-6 space-y-4">
              <div>
                <label className="text-xs text-slate-500 font-mono block mb-1.5 uppercase">Sélectionner Patient *</label>
                <select
                  required
                  value={newAppt.patientId}
                  onChange={(e) => setNewAppt({ ...newAppt, patientId: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none"
                >
                  <option value="">-- Choisir un patient --</option>
                  {patients.map(p => (
                    <option key={p.id} value={p.id}>{p.firstName} {p.lastName}</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs text-slate-500 font-mono block mb-1.5 uppercase">Date du RDV</label>
                  <input
                    type="date"
                    required
                    value={newAppt.date}
                    onChange={(e) => setNewAppt({ ...newAppt, date: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 text-sm focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs text-slate-500 font-mono block mb-1.5 uppercase">Heure</label>
                  <input
                    type="time"
                    required
                    value={newAppt.time}
                    onChange={(e) => setNewAppt({ ...newAppt, time: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 text-sm focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs text-slate-500 font-mono block mb-1.5 uppercase">Motif de Consultation / Symptômes</label>
                <input
                  type="text"
                  value={newAppt.reason}
                  onChange={(e) => setNewAppt({ ...newAppt, reason: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 text-sm focus:outline-none"
                  placeholder="ex. Suivi tensionnel, fièvre..."
                />
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowAddAppointment(false)}
                  className="px-4 py-2 border border-slate-200 text-slate-600 rounded-xl text-xs font-semibold hover:bg-slate-50"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold rounded-xl text-xs"
                >
                  Confirmer la de Programmation
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
