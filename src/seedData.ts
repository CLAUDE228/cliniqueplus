import { Patient, Appointment, Prescription } from './types';

export const INITIAL_PATIENTS: Patient[] = [
  {
    id: "pat-001",
    firstName: "Jean",
    lastName: "Dupont",
    birthDate: "1985-05-12",
    gender: "M",
    phone: "+33 6 12 34 56 78",
    email: "jean.dupont@gmail.com",
    address: "12 Rue de la Paix, 75002 Paris",
    bloodType: "A+",
    allergies: ["Pénicilline", "Arachide"],
    medicalHistory: ["Hypertension (depuis 2020)", "Asthme léger"],
    antecedents: "Chirurgie de l'appendicite en 1999. Antécédents familiaux de maladies cardiovasculaires.",
    createdAt: "2026-01-10T10:00:00Z"
  },
  {
    id: "pat-002",
    firstName: "Marie",
    lastName: "Martin",
    birthDate: "1992-09-24",
    gender: "F",
    phone: "+33 7 98 76 54 32",
    email: "marie.martin@yahoo.fr",
    address: "45 Avenue de la République, 69002 Lyon",
    bloodType: "O-",
    allergies: ["Aucune"],
    medicalHistory: ["Diabète de type 2 sous contrôle"],
    antecedents: "Fracture du poignet gauche en 2018.",
    createdAt: "2026-02-14T08:30:00Z"
  },
  {
    id: "pat-003",
    firstName: "Amadou",
    lastName: "Diallo",
    birthDate: "1978-11-03",
    gender: "M",
    phone: "+33 6 45 67 89 01",
    email: "amadou.diallo@domain.com",
    address: "8 Place de l'Europe, 31000 Toulouse",
    bloodType: "B+",
    allergies: ["Pollen", "Aspirine"],
    medicalHistory: ["Hypercholestérolémie"],
    antecedents: "Pas d'antécédents chirurgicaux notables.",
    createdAt: "2026-03-20T11:45:00Z"
  },
  {
    id: "pat-004",
    firstName: "Sophie",
    lastName: "Lefèvre",
    birthDate: "2001-02-18",
    gender: "F",
    phone: "+33 6 89 23 45 61",
    email: "sophie.lefevre@outlook.fr",
    address: "73 Boulevard Saint-Michel, 75005 Paris",
    bloodType: "AB+",
    allergies: ["Lactose"],
    medicalHistory: ["Rhinopharyngites fréquentes"],
    antecedents: "Suivi orthodontique terminé.",
    createdAt: "2026-04-05T14:20:00Z"
  }
];

export const INITIAL_APPOINTMENTS: Appointment[] = [
  {
    id: "app-1",
    patientId: "pat-001",
    patientName: "Jean Dupont",
    doctorName: "Dr. Françoise Bernard",
    date: "2026-06-18",
    time: "09:00",
    status: "Present",
    reason: "Suivi trimestriel de l'hypertension artérielle"
  },
  {
    id: "app-2",
    patientId: "pat-002",
    patientName: "Marie Martin",
    doctorName: "Dr. Françoise Bernard",
    date: "2026-06-18",
    time: "10:30",
    status: "Absent", // This triggered the alert because it's in the past relative to the current time 10:30 on the current day!
    reason: "Consultation de contrôle du diabète de type 2"
  },
  {
    id: "app-3",
    patientId: "pat-003",
    patientName: "Amadou Diallo",
    doctorName: Dr_Arnaud_Dubois(),
    date: "2026-06-18",
    time: "14:00",
    status: "Scheduled",
    reason: "Évaluation de douleurs lombaires aiguës"
  },
  {
    id: "app-4",
    patientId: "pat-004",
    patientName: "Sophie Lefèvre",
    doctorName: Dr_Arnaud_Dubois(),
    date: "2026-06-17",
    time: "16:00",
    status: "Absent", // Missed appointment from yesterday, triggers no-show alert
    reason: "Certificat médical d'aptitude sportive"
  }
];

function Dr_Arnaud_Dubois() {
  return "Dr. Arnaud Dubois";
}

export const INITIAL_PRESCRIPTIONS: Prescription[] = [
  {
    id: "pres-001",
    appointmentId: "app-1",
    patientId: "pat-001",
    patientName: "Jean Dupont",
    doctorName: "Dr. Françoise Bernard",
    date: "2026-06-18",
    medications: [
      {
        id: "med-1",
        name: "Coversyl 5mg (Périndopril)",
        dosage: "1 comprimé",
        frequency: "1 fois par jour (le matin)",
        duration: "3 mois",
        quantity: 3,
        unitPrice: 4500
      },
      {
        id: "med-2",
        name: "Lasilix 40mg (Furosémide)",
        dosage: "0.5 comprimé",
        frequency: "1 fois par jour",
        duration: "1 mois",
        quantity: 1,
        unitPrice: 1500
      }
    ],
    instructions: "Prendre régulièrement la tension à domicile et noter les valeurs. Boire au moins 1.5L d'eau par jour.",
    totalPrice: 15000,
    isPaid: false,
    isDispensed: false
  },
  {
    id: "pres-002",
    patientId: "pat-003",
    patientName: "Amadou Diallo",
    doctorName: "Dr. Arnaud Dubois",
    date: "2026-06-15",
    medications: [
      {
        id: "med-3",
        name: "Dafalgan Codeiné 500mg/30mg",
        dosage: "1 à 2 comprimés",
        frequency: "Toutes les 6h en cas de douleur intense (max 6/jour)",
        duration: "5 jours",
        quantity: 2,
        unitPrice: 1200
      },
      {
        id: "med-4",
        name: "Voltarène Emulgel 1%",
        dosage: "1 application en massage local",
        frequency: "3 fois par jour",
        duration: "7 jours",
        quantity: 1,
        unitPrice: 2600
      }
    ],
    instructions: "Éviter les efforts physiques intenses. Se reposer et appliquer du chaud sur le bas du dos.",
    totalPrice: 5000,
    isPaid: true,
    isDispensed: true
  },
  {
    id: "pres-003",
    patientId: "pat-002",
    patientName: "Marie Martin",
    doctorName: "Dr. Françoise Bernard",
    date: "2026-06-18",
    medications: [
      {
        id: "med-5",
        name: "Glucophage 1000mg",
        dosage: "1 comprimé",
        frequency: "2 fois par jour",
        duration: "3 mois",
        quantity: 3,
        unitPrice: 3800
      }
    ],
    instructions: "Contrôler la glycémie à jeun régulièrement.",
    totalPrice: 11400,
    isPaid: true,
    isDispensed: true
  },
  {
    id: "pres-004",
    patientId: "pat-004",
    patientName: "Sophie Lefèvre",
    doctorName: "Dr. Arnaud Dubois",
    date: "2026-06-17",
    medications: [
      {
        id: "med-6",
        name: "Clamoxyl 1g (Amoxicilline)",
        dosage: "1 gélule",
        frequency: "3 fois par jour",
        duration: "6 jours",
        quantity: 2,
        unitPrice: 2900
      }
    ],
    instructions: "Prendre pendant les repas.",
    totalPrice: 5800,
    isPaid: false,
    isDispensed: false
  },
  {
    id: "pres-005",
    patientId: "pat-001",
    patientName: "Jean Dupont",
    doctorName: "Dr. Françoise Bernard",
    date: "2026-06-16",
    medications: [
      {
        id: "med-7",
        name: "Gaviscon Suspension Buvable",
        dosage: "1 sachet",
        frequency: "3 fois par jour après les repas",
        duration: "10 jours",
        quantity: 1,
        unitPrice: 4200
      }
    ],
    instructions: "À prendre en cas de brûlures d'estomac.",
    totalPrice: 4200,
    isPaid: true,
    isDispensed: true
  },
  {
    id: "pres-006",
    patientId: "pat-003",
    patientName: "Amadou Diallo",
    doctorName: "Dr. Arnaud Dubois",
    date: "2026-06-15",
    medications: [
      {
        id: "med-8",
        name: "Paracétamol 1g",
        dosage: "1 comprimé",
        frequency: "Toutes les 8h si douleur",
        duration: "4 jours",
        quantity: 2,
        unitPrice: 1000
      }
    ],
    instructions: "Boire suffisamment d'eau liquide.",
    totalPrice: 2000,
    isPaid: true,
    isDispensed: true
  }
];

export const INITIAL_CONNECTION_LOGS = [
  {
    id: "log-1",
    userId: "u-4",
    userFullName: "Administrateur Général",
    role: "admin",
    date: "2026-06-18",
    loginTime: "08:15:22",
    logoutTime: "11:45:10"
  },
  {
    id: "log-2",
    userId: "u-1",
    userFullName: "Jean-Marc Koffi",
    role: "doctor",
    date: "2026-06-18",
    loginTime: "08:30:15",
    logoutTime: null
  },
  {
    id: "log-3",
    userId: "u-3",
    userFullName: "Afiwa Lawson",
    role: "cashier",
    date: "2026-06-18",
    loginTime: "08:45:00",
    logoutTime: null
  },
  {
    id: "log-4",
    userId: "u-4",
    userFullName: "Administrateur Général",
    role: "admin",
    date: "2026-06-17",
    loginTime: "09:00:30",
    logoutTime: "17:35:45"
  },
  {
    id: "log-5",
    userId: "u-2",
    userFullName: "Sophie Mensah",
    role: "pharmacist",
    date: "2026-06-17",
    loginTime: "08:05:12",
    logoutTime: "12:15:00"
  },
  {
    id: "log-6",
    userId: "u-1",
    userFullName: "Jean-Marc Koffi",
    role: "doctor",
    date: "2026-06-17",
    loginTime: "13:00:00",
    logoutTime: "18:10:22"
  },
  {
    id: "log-7",
    userId: "u-3",
    userFullName: "Afiwa Lawson",
    role: "cashier",
    date: "2026-06-17",
    loginTime: "08:50:45",
    logoutTime: "15:40:12"
  },
  {
    id: "log-8",
    userId: "u-2",
    userFullName: "Sophie Mensah",
    role: "pharmacist",
    date: "2026-06-16",
    loginTime: "08:10:00",
    logoutTime: "17:05:30"
  }
];

