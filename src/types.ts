/**
 * Types and Interfaces for CliniquePlus Application
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Patient {
  id: string;
  firstName: string;
  lastName: string;
  birthDate: string;
  gender: 'M' | 'F' | 'Autre';
  phone: string;
  email: string;
  address: string;
  bloodType: string;
  allergies: string[];
  medicalHistory: string[];
  antecedents: string;
  createdAt: string;
}

export interface Appointment {
  id: string;
  patientId: string;
  patientName: string;
  doctorName: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:MM
  status: 'Scheduled' | 'Present' | 'Absent';
  reason: string;
}

export interface Prescription {
  id: string;
  appointmentId?: string;
  patientId: string;
  patientName: string;
  doctorName: string;
  date: string;
  medications: MedicationItem[];
  instructions: string;
  totalPrice: number;
  isPaid: boolean;
  isDispensed: boolean;
}

export interface MedicationItem {
  id: string;
  name: string;
  dosage: string;
  frequency: string;
  duration: string;
  quantity: number;
  unitPrice: number;
}

export interface Invoice {
  id: string;
  prescriptionId: string;
  patientId: string;
  patientName: string;
  items: InvoiceItem[];
  subtotal: number;
  vat: number;
  total: number;
  paymentMethod: 'Cash' | 'Card' | 'Insurance';
  status: 'Pending' | 'Paid';
  date: string;
}

export interface InvoiceItem {
  description: string;
  quantity: number;
  unitPrice: number;
  total: number;
}

export interface ClinicStats {
  totalPatients: number;
  totalAppointments: number;
  missedAppointments: number;
  totalRevenue: number;
}

export interface User {
  id: string;
  firstName: string;
  lastName: string;
  role: 'doctor' | 'pharmacist' | 'cashier' | 'admin';
  username: string;
  password?: string;
  phone?: string;
}

export interface ConnectionLog {
  id: string;
  userId: string;
  userFullName: string;
  role: 'doctor' | 'pharmacist' | 'cashier' | 'admin';
  loginTime: string; // HH:MM:SS or full format
  logoutTime: string | null; // Null if active, or string of logout time
  date: string; // YYYY-MM-DD
}

