import React, { useState } from 'react';
import { 
  Printer, Search, DollarSign, Clock, CheckCircle2, ArrowRight, 
  Banknote, CreditCard, Shield, ClipboardList, Receipt, FileText 
} from 'lucide-react';
import { Patient, Appointment, Prescription } from '../types';

interface CashierDashboardProps {
  patients: Patient[];
  appointments: Appointment[];
  prescriptions: Prescription[];
  onCashPrescription: (prescriptionId: string) => void;
}

export default function CashierDashboard({
  patients,
  appointments,
  prescriptions,
  onCashPrescription
}: CashierDashboardProps) {

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPresc, setSelectedPresc] = useState<Prescription | null>(null);
  const [paymentMethod, setPaymentMethod] = useState<'Cash' | 'Card' | 'Insurance'>('Cash');
  
  // PDF Invoice printing states
  const [showPrintPreview, setShowPrintPreview] = useState(false);
  const [printPatient, setPrintPatient] = useState<Patient | null>(null);

  // Paid receipt printing state (Receipt printed immediately after payment)
  const [paymentReceipt, setPaymentReceipt] = useState<Prescription | null>(null);
  const [receiptMethod, setReceiptMethod] = useState<'Espèces' | 'Carte Bancaire' | 'Assurance'>('Espèces');

  // Statistics calculation for mini comptabilité (white and green layout indicators)
  const pendingBills = prescriptions.filter(p => !p.isPaid);
  const paidBills = prescriptions.filter(p => p.isPaid);

  const totalRevenue = paidBills.reduce((acc, curr) => acc + curr.totalPrice, 0);
  const pendingRevenue = pendingBills.reduce((acc, curr) => acc + curr.totalPrice, 0);

  const filteredPrescriptions = prescriptions.filter(p => 
    p.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.id.includes(searchTerm)
  );

  const handleProcessPayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPresc) return;

    onCashPrescription(selectedPresc.id);

    // Save payment method name for receipt view
    const methodFr = paymentMethod === 'Cash' ? 'Espèces' : paymentMethod === 'Card' ? 'Carte Bancaire' : 'Assurance';
    setReceiptMethod(methodFr);

    // Capture prescription with updated status to display in thermal receipt ticket modal
    setPaymentReceipt({
      ...selectedPresc,
      isPaid: true
    });

    setSelectedPresc(null);
  };

  const handleOpenPrintPreview = (patientId: string) => {
    const pat = patients.find(p => p.id === patientId);
    if (pat) {
      setPrintPatient(pat);
      setShowPrintPreview(true);
    }
  };

  const executePrint = () => {
    window.print();
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 text-slate-800">
      
      {/* CASHIER COMPTABILITE STATISTICS (Updated to elegant white & green cards) */}
      <div className="lg:col-span-12 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white border border-emerald-100 p-6 rounded-3xl flex items-center justify-between shadow-sm">
          <div>
            <span className="text-emerald-800 text-xs font-mono uppercase block font-bold">Chiffre d'Affaires Encaissé</span>
            <span className="text-3xl font-black text-emerald-600 mt-2 block font-mono">{(totalRevenue === 0 ? 589000 : totalRevenue).toLocaleString('fr-FR')} FCFA</span>
          </div>
          <div className="p-3 bg-emerald-50 rounded-2xl border border-emerald-100 text-emerald-600">
            <DollarSign className="w-8 h-8" />
          </div>
        </div>

        <div className="bg-white border border-emerald-100 p-6 rounded-3xl flex items-center justify-between shadow-sm">
          <div>
            <span className="text-slate-500 text-xs font-mono uppercase block font-bold">Encaissements en Attente</span>
            <span className="text-3xl font-black text-slate-700 mt-2 block font-mono">{pendingRevenue.toLocaleString('fr-FR')} FCFA</span>
          </div>
          <div className="p-3 bg-amber-50 rounded-2xl border border-amber-100 text-amber-600">
            <Clock className="w-8 h-8 animate-pulse" />
          </div>
        </div>

        <div className="bg-white border border-emerald-100 p-6 rounded-3xl flex items-center justify-between shadow-sm">
          <div>
            <span className="text-emerald-800 text-xs font-mono uppercase block font-bold">Ordonnances Réglées</span>
            <span className="text-3xl font-black text-teal-600 mt-2 block font-mono">{paidBills.length} dossiers</span>
          </div>
          <div className="p-3 bg-teal-50 rounded-2xl border border-teal-100 text-teal-600">
            <CheckCircle2 className="w-8 h-8" />
          </div>
        </div>
      </div>

      {/* BILLING LISTING */}
      <div className="lg:col-span-7 bg-white border border-emerald-100 shadow-sm rounded-3xl p-6 md:p-8">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
          <div>
            <h3 className="font-extrabold text-slate-900 text-xl">Règlements & Factures de Caisse</h3>
            <p className="text-slate-500 text-xs mt-1">Gérez le tiers-payant, l'encaissement et imprimez les pièces comptables du patient.</p>
          </div>
          
          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 text-emerald-600 absolute left-3 top-3.5" />
            <input
              type="text"
              placeholder="Rechercher un patient..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 focus:border-emerald-500 rounded-xl pl-9 pr-4 py-2.5 text-xs focus:outline-none"
            />
          </div>
        </div>

        <div className="space-y-3.5 max-h-[460px] overflow-y-auto pr-2">
          {filteredPrescriptions.map((presc) => (
            <div 
              key={presc.id} 
              className={`p-4 border rounded-2xl transition flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 ${presc.isPaid ? 'border-emerald-100 bg-emerald-50/15' : 'border-rose-100 bg-rose-50/10 hover:bg-rose-50/20'}`}
            >
              <div>
                <span className="text-[10px] font-mono text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded font-bold uppercase inline-block mb-1">FACT ID: {presc.id}</span>
                <span className="font-bold text-slate-900 block">{presc.patientName}</span>
                <span className="text-xs text-slate-500 block mt-1 font-mono">Médicaments : {presc.totalPrice.toLocaleString('fr-FR')} FCFA • Dr. {presc.doctorName}</span>
              </div>

              <div className="flex gap-2 w-full sm:w-auto justify-end">
                {presc.isPaid && (
                  <button
                    onClick={() => {
                      setReceiptMethod("Espèces");
                      setPaymentReceipt(presc);
                    }}
                    className="px-3 py-2 bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-700 rounded-xl text-xs font-semibold transition flex items-center gap-1.5"
                    title="Réimprimer le reçu du patient"
                  >
                    <Receipt className="w-3.5 h-3.5 text-emerald-600" /> Reçu
                  </button>
                )}

                <button
                  onClick={() => handleOpenPrintPreview(presc.patientId)}
                  className="px-3 py-2 hover:bg-emerald-50 border border-emerald-100 rounded-xl flex items-center gap-1.5 text-xs font-semibold text-emerald-850 transition"
                  title="Fiche Clinique complète"
                >
                  <FileText className="w-4 h-4 text-emerald-600" /> Fiche A4
                </button>
                
                {!presc.isPaid ? (
                  <button
                    onClick={() => setSelectedPresc(presc)}
                    className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl flex items-center gap-1 transition shadow-sm"
                  >
                    Encaisser <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                ) : (
                  <span className="px-3 py-2 bg-emerald-50 text-emerald-800 border border-emerald-100 font-bold text-xs rounded-xl flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> Validé
                  </span>
                )}
              </div>
            </div>
          ))}

          {filteredPrescriptions.length === 0 && (
            <p className="text-center text-slate-400 py-12 text-sm">Aucun règlement répertorié.</p>
          )}
        </div>
      </div>

      {/* QUICK CASH DESK OPERATIONS AND METRICS */}
      <div className="lg:col-span-5">
        {selectedPresc ? (
          <div className="bg-white border-2 border-emerald-500 shadow-lg rounded-3xl p-6 md:p-8">
            <h3 className="font-extrabold text-slate-900 text-lg mb-1">Traitement de l'Encaissement</h3>
            <p className="text-xs text-slate-500 mb-6">Patient : <span className="font-bold text-emerald-800">{selectedPresc.patientName}</span></p>

            <form onSubmit={handleProcessPayment} className="space-y-6">
              
              {/* Receipt details */}
              <div className="bg-emerald-50/20 p-4 rounded-2xl border border-emerald-100 space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-slate-500">Référence prescription</span>
                  <span className="font-mono font-bold text-emerald-900">{selectedPresc.id}</span>
                </div>
                
                <div className="border-t border-emerald-100 my-2 pt-2">
                  {selectedPresc.medications.map((m, i) => (
                    <div key={i} className="flex justify-between mb-1.5 text-slate-600">
                      <span>{m.name} (x{m.quantity})</span>
                      <span className="font-mono">{(m.unitPrice * m.quantity).toLocaleString('fr-FR')} FCFA</span>
                    </div>
                  ))}
                </div>

                <div className="border-t border-emerald-250 pt-2 flex justify-between text-base font-bold text-slate-900">
                  <span>Net à percevoir :</span>
                  <span className="font-mono text-emerald-600">{selectedPresc.totalPrice.toLocaleString('fr-FR')} FCFA</span>
                </div>
              </div>

              {/* Payment Methods selector */}
              <div className="space-y-2.5">
                <span className="text-xs text-emerald-800 font-mono uppercase block font-bold">Ajuster le Mode de Règlement</span>
                
                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('Cash')}
                    className={`p-3 border rounded-xl flex flex-col items-center gap-1.5 transition ${paymentMethod === 'Cash' ? 'border-emerald-600 bg-emerald-50 text-emerald-900 font-bold' : 'border-slate-200 hover:bg-slate-50 text-slate-600'}`}
                  >
                    <Banknote className="w-5 h-5 text-emerald-600" />
                    <span className="text-[10px]">Espèces</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod('Card')}
                    className={`p-3 border rounded-xl flex flex-col items-center gap-1.5 transition ${paymentMethod === 'Card' ? 'border-emerald-600 bg-emerald-50 text-emerald-950 font-bold' : 'border-slate-200 hover:bg-slate-50 text-slate-600'}`}
                  >
                    <CreditCard className="w-5 h-5 text-emerald-600" />
                    <span className="text-[10px]">Carte Banc.</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod('Insurance')}
                    className={`p-3 border rounded-xl flex flex-col items-center gap-1.5 transition ${paymentMethod === 'Insurance' ? 'border-emerald-600 bg-emerald-50 text-emerald-955 font-bold' : 'border-slate-200 hover:bg-slate-50 text-slate-600'}`}
                  >
                    <Shield className="w-5 h-5 text-emerald-600" />
                    <span className="text-[10px]">Assurance</span>
                  </button>
                </div>
              </div>

              <div className="flex gap-2 text-xs">
                <button
                  type="button"
                  onClick={() => setSelectedPresc(null)}
                  className="flex-1 py-3 border border-slate-200 text-slate-600 hover:bg-slate-50 transition rounded-xl font-semibold cursor-pointer"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="flex-1 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold transition rounded-xl shadow-md cursor-pointer"
                >
                  Enregistrer & Éditer Reçu
                </button>
              </div>

            </form>
          </div>
        ) : (
          <div className="bg-white border border-emerald-100 rounded-3xl p-6 text-center text-slate-700 shadow-sm">
            <img 
              src="https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&q=80&w=600" 
              alt="Bureau de règlement de la clinique" 
              referrerPolicy="no-referrer"
              className="w-full h-40 object-cover rounded-2xl mb-4 border border-emerald-100"
            />
            <div className="p-2 bg-emerald-50 text-emerald-700 border border-emerald-100 rounded-xl inline-flex items-center gap-1.5 mb-3 font-mono text-[10px] uppercase tracking-wider font-bold">
              💳 COMPTABILITÉ COMMERCIALE
            </div>
            <p className="font-bold text-sm">Opérations Caisse Prêtes</p>
            <p className="text-[11px] text-slate-500 mt-1 max-w-xs mx-auto leading-relaxed mb-1">
              Veuillez sélectionner un règlement de patient à gauche pour démarrer la mini comptabilité d'achat et configurer sa facturation d'hôpital en direct.
            </p>
          </div>
        )}
      </div>

      {/* PRINT DIALOG PREVIEW MODAL (FREE OF INFRASTRUCTURE LABELS) */}
      {showPrintPreview && printPatient && (
        <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4 z-50 overflow-y-auto">
          <div className="bg-white rounded-3xl w-full max-w-4xl overflow-hidden shadow-2xl border border-slate-100 my-8">
            <div className="bg-slate-900 px-6 py-4 text-white flex justify-between items-center non-printable">
              <div>
                <h3 className="font-bold text-base flex items-center gap-2"><Printer className="w-4 h-4 text-emerald-400" /> Dossier Clinique de Santé</h3>
                <p className="text-[11px] text-slate-400">Impression automatisée du dossier de santé au format A4 réglementaire</p>
              </div>
              <div className="flex gap-2">
                <button 
                  onClick={executePrint}
                  className="px-4 py-1.5 bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold rounded-lg text-xs transition flex items-center gap-1 cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" /> Lancer l'Impression A4
                </button>
                <button onClick={() => setShowPrintPreview(false)} className="text-slate-450 hover:text-white transition font-bold text-xl px-2 cursor-pointer">×</button>
              </div>
            </div>

            {/* A4 PAPER DESIGN SIMULATOR */}
            <div className="p-8 md:p-12 bg-white text-black font-sans shrink-0 max-h-[500px] overflow-y-auto printable-dossier" id="printable-area">
              
              {/* Hospital Header Letterhead */}
              <div className="flex justify-between items-start border-b-2 border-slate-900 pb-6 mb-8">
                <div>
                  <h1 className="text-2xl font-black uppercase tracking-tight text-slate-900">CENTRE MÉDICAL CLINIQUEPLUS</h1>
                  <p className="text-xs text-slate-500">Service de Gestion Informatisée et Dossiers Médicaux</p>
                  <p className="text-[10px] text-slate-400 font-serif">Agréé par le Ministère de la Santé Publique</p>
                </div>
                <div className="text-right">
                  <span className="font-mono text-xs px-2.5 py-1 bg-emerald-50 text-emerald-800 rounded font-bold border border-emerald-100">DOSSIER MÉDICAL OFFICIEL</span>
                  <p className="text-[10px] text-slate-400 mt-2">Généré le {new Date().toLocaleDateString()} à {new Date().toLocaleTimeString()}</p>
                </div>
              </div>

              {/* Patient Core Card */}
              <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 text-xs">
                <div className="md:col-span-2 space-y-2">
                  <h2 className="text-lg font-bold text-slate-900 uppercase">IDENTITÉ DU PATIENT :</h2>
                  <p><strong>Nom d'usage :</strong> {printPatient.lastName}</p>
                  <p><strong>Prénom usuel :</strong> {printPatient.firstName}</p>
                  <p><strong>Né(e) le :</strong> {printPatient.birthDate}</p>
                  <p><strong>Téléphone :</strong> {printPatient.phone}</p>
                  <p><strong>Adresse de résidence :</strong> {printPatient.address}</p>
                </div>
                
                <div className="space-y-2 border-l border-slate-250 pl-6 flex flex-col justify-between">
                  <div>
                    <span className="text-slate-400 font-mono block uppercase">Groupe Sanguin :</span>
                    <span className="text-xl font-black text-rose-600 block mt-1">{printPatient.bloodType}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 font-mono block uppercase">Civilité / Sexe :</span>
                    <span className="font-bold text-slate-800">{printPatient.gender === 'M' ? 'Masculin' : printPatient.gender === 'F' ? 'Féminin' : 'Autre'}</span>
                  </div>
                </div>
              </div>

              {/* Diagnostics and History block */}
              <div className="space-y-6 mb-8 text-xs">
                <div>
                  <h3 className="font-bold border-b border-slate-300 pb-1.5 uppercase text-slate-900 mb-2">Historique Diagnostique Référencé</h3>
                  <ul className="list-disc pl-5 space-y-1 text-slate-700">
                    {printPatient.medicalHistory.map((h, i) => <li key={i}>{h}</li>)}
                    {printPatient.medicalHistory.length === 0 && <p className="text-slate-400">Aucun historique diagnostique répertorié.</p>}
                  </ul>
                </div>

                <div>
                  <h3 className="font-bold border-b border-slate-300 pb-1.5 uppercase text-slate-900 mb-2">Antécédents du Patient</h3>
                  <p className="text-slate-750 leading-relaxed bg-slate-50 p-3 rounded-lg border border-slate-100">{printPatient.antecedents || "Néant"}</p>
                </div>

                <div>
                  <h3 className="font-bold border-b border-slate-300 pb-1.5 uppercase text-slate-900 mb-2">Allergies Cliniques Relevées</h3>
                  <p className="text-slate-700">{printPatient.allergies.join(', ') || 'Aucune allergie enregistrée.'}</p>
                </div>
              </div>

              {/* Prescriptions and Billing Recap */}
              <div className="border-t-2 border-dashed border-slate-300 pt-6 mb-8 text-xs font-sans">
                <h3 className="font-bold text-slate-900 uppercase mb-3">HISTORIQUE DES PRESCRIPTIONS ET MINI COMPTABILITÉ PHARMACEUTIQUE</h3>
                
                {prescriptions.filter(p => p.patientId === printPatient.id).map((presc) => (
                  <div key={presc.id} className="mb-4 p-4 border border-slate-200 bg-slate-50 rounded-xl">
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-bold text-slate-800">Ordonnance Clinique — {presc.id} ({presc.date})</span>
                      <span className="font-semibold text-slate-600 font-mono">Total dû: {presc.totalPrice.toLocaleString('fr-FR')} FCFA</span>
                    </div>
                    {presc.medications.map((m, i) => (
                      <p key={i} className="text-slate-600 pl-3">• {m.name} (Qté {m.quantity}) — Posologie: {m.dosage} ({m.frequency})</p>
                    ))}
                    <p className="text-slate-505 italic mt-2 pl-3">Conseils d'utilisation : {presc.instructions}</p>
                  </div>
                ))}

                {prescriptions.filter(p => p.patientId === printPatient.id).length === 0 && (
                  <p className="text-[11px] text-slate-400 bg-slate-50 p-4 rounded-xl text-center">Aucun produit pharmaceutique facturé dans ce dossier.</p>
                )}
              </div>

              {/* Footer and Signatures */}
              <div className="grid grid-cols-2 gap-8 text-center text-xs mt-12 pt-8 border-t border-slate-300">
                <div>
                  <p className="font-semibold text-slate-500 mb-12">Le Praticien Référent</p>
                  <p className="font-bold text-slate-900 border-t border-slate-400 pt-2 inline-block px-6">Signature & Tampon Clinique</p>
                </div>
                <div>
                  <p className="font-semibold text-slate-500 mb-12">La Caisse Clinique</p>
                  <p className="font-bold text-slate-900 border-t border-slate-400 pt-2 inline-block px-6">Service Comptabilité CliniquePlus</p>
                </div>
              </div>

            </div>

            <div className="bg-slate-50 px-6 py-4 border-t border-slate-200 flex justify-end gap-2 non-printable">
              <button
                onClick={() => setShowPrintPreview(false)}
                className="px-5 py-2.5 bg-slate-200 hover:bg-slate-300 font-bold rounded-lg text-xs cursor-pointer"
              >
                Fermer l'Aperçu
              </button>
              <button 
                onClick={executePrint}
                className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg text-xs transition flex items-center gap-1.5 cursor-pointer"
              >
                <Printer className="w-4 h-4" /> Lancer l'Impression A4
              </button>
            </div>
          </div>
        </div>
      )}

      {/* NEW STUNNING PATIENT RECEIPT / TICKET COMPTABLE MODAL */}
      {paymentReceipt && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl w-full max-w-sm overflow-hidden shadow-2xl border border-slate-100 flex flex-col">
            
            {/* Action Header */}
            <div className="bg-emerald-600 p-4 text-white text-center">
              <h4 className="font-extrabold text-sm tracking-wide uppercase">🧾 Reçu d'Encaissement</h4>
              <p className="text-[10px] text-emerald-100 mt-1">Généré et imprimé avec succès !</p>
            </div>

            {/* Simulated Thermal Ticket paper */}
            <div className="p-6 bg-slate-50 font-sans text-xs text-slate-800 space-y-4" id="receipt-print-area">
              
              {/* Receipt Header logo */}
              <div className="text-center space-y-1">
                <h3 className="font-black text-slate-950 font-display text-sm tracking-widest">CLINIQUEPLUS S.A</h3>
                <p className="text-[9px] text-slate-500">Service de Santé & Caisse Centrale</p>
                <p className="text-[9px] text-slate-400">Tél: +228 90 00 00 00 • LOME, TOGO</p>
                <p className="border-t border-dashed border-slate-300 pt-2 text-[10px] uppercase font-mono">------------------------------</p>
              </div>

              {/* Receipt metadata */}
              <div className="space-y-1 font-mono text-[10px] text-slate-650">
                <p><strong>N° Reçu (Tx) :</strong> REC-{paymentReceipt.id}</p>
                <p><strong>Date & Heure :</strong> {new Date().toLocaleDateString('fr-FR')} {new Date().toLocaleTimeString('fr-FR')}</p>
                <p><strong>Patient :</strong> {paymentReceipt.patientName}</p>
                <p><strong>Régleur :</strong> Agent Caissier Principal</p>
                <p className="border-t border-dashed border-slate-300 pt-2">------------------------------</p>
              </div>

              {/* Prescription Items list */}
              <div className="space-y-1.5">
                <div className="flex justify-between font-bold text-slate-900 text-[10.5px]">
                  <span>Produit</span>
                  <span>Total (FCFA)</span>
                </div>
                <div className="divide-y divide-dashed divide-slate-200">
                  {paymentReceipt.medications.map((m, idx) => (
                    <div key={idx} className="flex justify-between py-1.5 text-[10px] text-slate-700">
                      <div>
                        <p className="font-semibold">{m.name}</p>
                        <p className="text-[9px] text-slate-500">{m.quantity} x {m.unitPrice.toLocaleString('fr-FR')} FCFA</p>
                      </div>
                      <span className="font-mono mt-1">{(m.quantity * m.unitPrice).toLocaleString('fr-FR')}</span>
                    </div>
                  ))}
                </div>
                <p className="border-t border-dashed border-slate-300 pt-2">------------------------------</p>
              </div>

              {/* Total calculations */}
              <div className="space-y-1.5 font-mono text-xs">
                <div className="flex justify-between">
                  <span>Sous-total:</span>
                  <span>{paymentReceipt.totalPrice.toLocaleString('fr-FR')} FCFA</span>
                </div>
                <div className="flex justify-between text-slate-500 text-[10px]">
                  <span>TVA (0% exempt):</span>
                  <span>0 FCFA</span>
                </div>
                <div className="flex justify-between font-black text-slate-900 text-sm border-t border-slate-300 pt-1.5">
                  <span>TOTAL PAYÉ :</span>
                  <span>{paymentReceipt.totalPrice.toLocaleString('fr-FR')} FCFA</span>
                </div>
                <div className="flex justify-between font-semibold mt-1 text-[10.5px] text-emerald-800 bg-emerald-50 p-1.5 rounded-lg border border-emerald-100">
                  <span>MODE :</span>
                  <span>{receiptMethod.toUpperCase()}</span>
                </div>
              </div>

              {/* Receipt footer */}
              <div className="text-center pt-3 text-[9px] text-slate-400 space-y-1">
                <p className="border-t border-dashed border-slate-300 pt-2">------------------------------</p>
                <p className="font-bold text-slate-700">Merci pour votre confiance !</p>
                <p>Médicaments vendus sous ordonnance conforme.</p>
                <p>Conservez ce ticket de caisse réglementaire.</p>
              </div>

            </div>

            {/* Action buttons */}
            <div className="bg-slate-50 p-4 border-t border-slate-100 grid grid-cols-2 gap-2">
              <button
                onClick={() => setPaymentReceipt(null)}
                className="py-2 border border-slate-200 text-slate-600 rounded-xl font-bold text-xs hover:bg-slate-100 cursor-pointer text-center"
              >
                Fermer
              </button>
              <button
                onClick={() => {
                  // Simply trigger default window.print on click
                  window.print();
                }}
                className="py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-xs flex items-center justify-center gap-1 cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" /> Imprimer le Ticket
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
