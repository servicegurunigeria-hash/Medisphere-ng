
import React, { createContext, useState, useEffect } from 'react';
import useLocalStorage from '../hooks/useLocalStorage';
import type { User, Medication, AdherenceLog, HealthReading, Language } from '../types';
import { AdherenceStatus } from '../types';
import { STRINGS } from '../constants';

interface AppContextType {
  isInitialized: boolean;
  user: User | null;
  medications: Medication[];
  adherenceLog: AdherenceLog;
  healthReadings: HealthReading[];
  setUser: (user: User | null) => void;
  addMedication: (med: Omit<Medication, 'id'>) => void;
  updateMedication: (med: Medication) => void;
  deleteMedication: (id: string) => void;
  logAdherence: (date: string, medId: string, time: string, status: AdherenceStatus) => void;
  addHealthReading: (reading: Omit<HealthReading, 'date'>) => void;
  strings: any;
  setLanguage: (lang: Language) => void;
}

export const AppContext = createContext<AppContextType>({} as AppContextType);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useLocalStorage<User | null>('user', null);
  const [medications, setMedications] = useLocalStorage<Medication[]>('medications', []);
  const [adherenceLog, setAdherenceLog] = useLocalStorage<AdherenceLog>('adherenceLog', {});
  const [healthReadings, setHealthReadings] = useLocalStorage<HealthReading[]>('healthReadings', []);
  const [isInitialized, setIsInitialized] = useState(false);
  const [strings, setStrings] = useState(STRINGS[user?.language || 'English']);

  useEffect(() => {
    setIsInitialized(true);
  }, []);

  useEffect(() => {
    if (user) {
      setStrings(STRINGS[user.language]);
    } else {
      setStrings(STRINGS['English']);
    }
  }, [user]);
  
  const setLanguage = (lang: Language) => {
    if (user) {
      setUser({ ...user, language: lang });
    }
  };

  const addMedication = (med: Omit<Medication, 'id'>) => {
    const newMed = { ...med, id: new Date().toISOString() };
    setMedications([...medications, newMed]);
  };

  const updateMedication = (updatedMed: Medication) => {
    setMedications(medications.map(med => med.id === updatedMed.id ? updatedMed : med));
  };
  
  const deleteMedication = (id: string) => {
    setMedications(medications.filter(med => med.id !== id));
  };

  const logAdherence = (date: string, medId: string, time: string, status: AdherenceStatus) => {
    const newLog = JSON.parse(JSON.stringify(adherenceLog)); // Deep copy
    if (!newLog[date]) {
      newLog[date] = {};
    }
    if (!newLog[date][medId]) {
      newLog[date][medId] = {};
    }
    newLog[date][medId][time] = status;
    setAdherenceLog(newLog);
  };

  const addHealthReading = (reading: Omit<HealthReading, 'date'>) => {
    const newReading = { ...reading, date: new Date().toISOString() };
    setHealthReadings([...healthReadings, newReading].sort((a,b) => new Date(b.date).getTime() - new Date(a.date).getTime()));
  };

  return (
    <AppContext.Provider
      value={{
        isInitialized,
        user,
        setUser,
        medications,
        addMedication,
        updateMedication,
        deleteMedication,
        adherenceLog,
        logAdherence,
        healthReadings,
        addHealthReading,
        strings,
        setLanguage,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};