import React, { useState } from 'react';
import { Prescription, MedicationItem } from '../types';
import { Pill, Search, ClipboardCheck, Clock, Check, AlertCircle, ShoppingBag } from 'lucide-react';

interface PharmacistDashboardProps {
  prescriptions: Prescription[];
  onDispensePrescription: (id: string) => void;
}

export default function PharmacistDashboard({
  prescriptions,
  onDispensePrescription
}: PharmacistDashboardProps) {

  const [searchTerm, setSearchTerm] = useState('');

  // Filter queue
  const pharmacistQueue = prescriptions.filter(p => 
    p.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.id.includes(searchTerm)
  );

  const pendingCount = prescriptions.filter(p => !p.isDispensed).length;
  const fulfilledCount = prescriptions.filter(p => p.isDispensed).length;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 text-slate-800">
      
      {/* PHARMACY QUEUE */}
      <div className="lg:col-span-8 bg-white border border-slate-200 shadow-sm rounded-3xl p-6 md:p-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div>
            <h3 className="font-bold text-lg text-slate-900 flex items-center gap-2">
              <Pill className="w-5 h-5 text-emerald-500 animate-spin" /> File d'Attente de la Pharmacie
            </h3>
            <p className="text-slate-500 text-xs mt-1">Gérez la délivrance des ordonnances envoyées par les médecins.</p>
          </div>

          <div className="relative w-full md:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            <input
              type="text"
              placeholder="Rechercher patient..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-4 py-2 text-xs focus:outline-none focus:border-emerald-500 transition"
            />
          </div>
        </div>

        {/* Prescription Cards queue */}
        <div className="space-y-4">
          {pharmacistQueue.map((presc) => (
            <div 
              key={presc.id} 
              className={`p-6 border rounded-2xl transition duration-200 ${presc.isDispensed ? 'border-slate-100 bg-slate-50/50' : 'border-emerald-100 bg-emerald-50/10'}`}
            >
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 mb-4 pb-3 border-b border-dashed border-slate-200">
                <div>
                  <span className="text-[10px] uppercase font-mono text-slate-400 block">ORDONNANCE ID: {presc.id}</span>
                  <span className="font-bold text-slate-900">{presc.patientName}</span>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className={`text-[10.5px] px-2.5 py-1 rounded bg-slate-100 font-mono text-slate-600`}>
                    Médecin: {presc.doctorName}
                  </span>
                  
                  {presc.isPaid ? (
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200">
                      Paiement Encaissé
                    </span>
                  ) : (
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-rose-100 text-rose-800 border border-rose-200">
                      Non Payée (Caisse)
                    </span>
                  )}
                  
                  {presc.isDispensed ? (
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-teal-100 text-teal-800 border border-teal-200 flex items-center gap-1">
                      <Check className="w-3 h-3" /> Délivré
                    </span>
                  ) : (
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 border border-amber-200 flex items-center gap-1 animate-pulse">
                      <Clock className="w-3 h-3" /> À Préparer
                    </span>
                  )}
                </div>
              </div>

              {/* Medicine rows list */}
              <div className="space-y-2 mb-4">
                <p className="text-xs font-mono text-slate-400 block mb-1">Détails des Dosages Prescrits :</p>
                {presc.medications.map((med, index) => (
                  <div key={index} className="flex justify-between items-center bg-white p-2.5 border border-slate-100 rounded-xl text-xs">
                    <div>
                      <span className="font-bold text-slate-800">{med.name}</span>
                      <p className="text-slate-500 text-[10.5px] mt-0.5">Posologie : {med.dosage} ({med.frequency} pendant {med.duration})</p>
                    </div>
                    <span className="bg-slate-100 font-bold px-2 py-1 rounded font-mono text-slate-700 text-xs">
                      Qté: {med.quantity} boîte{med.quantity > 1 ? 's' : ''}
                    </span>
                  </div>
                ))}
              </div>

              {/* Doctors Specific Instructions */}
              <div className="bg-white p-3 rounded-xl border border-slate-100 mb-4 text-xs text-slate-500">
                <strong className="text-slate-700 font-semibold">Conseils d'administration : </strong>
                {presc.instructions}
              </div>

              {/* Dispensation trigger button */}
              {!presc.isDispensed && (
                <div className="flex justify-end gap-2">
                  {!presc.isPaid && (
                    <div className="text-xs text-amber-700 bg-amber-50 rounded-lg p-2 flex items-center gap-1 mr-auto border border-amber-100">
                      <AlertCircle className="w-4 h-4" /> Patient doit d'abord régler à la caisse
                    </div>
                  )}
                  <button
                    onClick={() => onDispensePrescription(presc.id)}
                    className="px-5 py-2.5 bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold text-xs rounded-xl transition flex items-center gap-1.5 shadow-md shadow-emerald-500/10"
                  >
                    <ClipboardCheck className="w-4 h-4" /> Valider la Préparation & Remettre
                  </button>
                </div>
              )}
            </div>
          ))}
          {pharmacistQueue.length === 0 && (
            <p className="text-center text-slate-400 py-12 text-sm">Aucun colis d'ordonnance en cours.</p>
          )}
        </div>
      </div>

      {/* DETAILED MEDICATION REGISTER CATALOG */}
      <div className="lg:col-span-4 space-y-6">
        
        {/* Statistics Widgets */}
        <div className="bg-white border border-emerald-100 rounded-3xl p-6 shadow-sm">
          <h4 className="font-bold text-slate-900 text-base mb-4 flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-emerald-600 animate-bounce" /> Flux Pharmaceutique
          </h4>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-205">
              <span className="text-slate-500 text-[10px] uppercase font-mono block">En instance</span>
              <span className="text-2xl font-black text-rose-600 block mt-1 font-mono">{pendingCount}</span>
            </div>
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-205">
              <span className="text-emerald-850 text-[10px] uppercase font-mono block font-bold">Remis ce jour</span>
              <span className="text-2xl font-black text-emerald-600 block mt-1 font-mono">{fulfilledCount}</span>
            </div>
          </div>
        </div>

        {/* Quick Stock and Pricing Index */}
        <div className="bg-white border border-slate-200 shadow-sm rounded-3xl p-6 overflow-hidden">
          <img 
            src="https://images.unsplash.com/photo-1587854692152-cbe660db0969?auto=format&fit=crop&q=80&w=600" 
            alt="Étagère à médicaments de la pharmacie" 
            referrerPolicy="no-referrer"
            className="w-full h-32 object-cover rounded-2xl mb-4 shadow-sm border border-slate-100"
          />
          <h4 className="font-bold text-slate-900 text-sm mb-4">Tarification & Stock de Référence</h4>
          
          <div className="space-y-3.5 text-xs">
            <div className="p-3 bg-slate-50 border border-slate-100 rounded-xl flex justify-between items-center">
              <div>
                <p className="font-semibold">Coversyl 5mg (Hypertension)</p>
                <p className="text-[10px] text-slate-500 mt-0.5">Boîte de 30 comprimés</p>
              </div>
              <span className="font-bold text-slate-900 font-mono">4 500 FCFA</span>
            </div>

            <div className="p-3 bg-slate-50 border border-slate-100 rounded-xl flex justify-between items-center">
              <div>
                <p className="font-semibold">Lasilix 40mg (Diurétique)</p>
                <p className="text-[10px] text-slate-500 mt-0.5">Boîte de 30 comprimés</p>
              </div>
              <span className="font-bold text-slate-900 font-mono">1 500 FCFA</span>
            </div>

            <div className="p-3 bg-slate-50 border border-slate-100 rounded-xl flex justify-between items-center">
              <div>
                <p className="font-semibold">Dafalgan Codeiné 500mg</p>
                <p className="text-[10px] text-slate-500 mt-0.5">Boîte de 16 comprimés</p>
              </div>
              <span className="font-bold text-slate-900 font-mono">1 200 FCFA</span>
            </div>

            <div className="p-3 bg-slate-50 border border-slate-100 rounded-xl flex justify-between items-center">
              <div>
                <p className="font-semibold">Voltarène Emulgel 1%</p>
                <p className="text-[10px] text-slate-500 mt-0.5">Tube de 100g (Anti-inflam)</p>
              </div>
              <span className="font-bold text-slate-900 font-mono">2 600 FCFA</span>
            </div>

            <div className="p-3 bg-slate-50 border border-slate-100 rounded-xl flex justify-between items-center">
              <div>
                <p className="font-semibold">Amoxicilline 1g (Antibiotique)</p>
                <p className="text-[10px] text-slate-500 mt-0.5">Boîte de 14 comprimés</p>
              </div>
              <span className="font-bold text-slate-900 font-mono">3 500 FCFA</span>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
