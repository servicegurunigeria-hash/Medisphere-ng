
export enum Condition {
  HTN = 'Hypertension',
  HIV = 'HIV',
}

export enum Language {
  EN = 'English',
  SW = 'Swahili',
}

export interface User {
  name: string;
  condition: Condition;
  language: Language;
}

export interface Medication {
  id: string;
  name: string;
  dosage: string;
  frequency: 'daily' | 'twice-daily' | 'thrice-daily' | 'four-times-daily';
  reminderTimes: string[]; // "HH:mm" format
  startDate?: string; // YYYY-MM-DD
  durationDays?: number;
}

export enum AdherenceStatus {
  Taken = 'taken',
  Missed = 'missed',
}

export interface AdherenceLog {
  [date: string]: { // YYYY-MM-DD
    [medicationId: string]: {
      [time: string]: AdherenceStatus; // "HH:mm": AdherenceStatus
    };
  };
}

export interface HealthReading {
  date: string; // ISO string
  systolic: number;
  diastolic: number;
  notes?: string;
}