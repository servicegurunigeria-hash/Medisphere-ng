
import React, { useState, useContext, useEffect } from 'react';
import { AppContext } from '../contexts/AppContext';
import type { Medication } from '../types';
import { Language } from '../types';

type Frequency = 'daily' | 'twice-daily' | 'thrice-daily' | 'four-times-daily';

const SettingsScreen: React.FC = () => {
  const { user, medications, addMedication, deleteMedication, strings, setLanguage } = useContext(AppContext);
  const [showMedForm, setShowMedForm] = useState(false);
  
  // Form state
  const [medName, setMedName] = useState('');
  const [dosage, setDosage] = useState('');
  const [frequency, setFrequency] = useState<Frequency>('daily');
  const [startDate, setStartDate] = useState(new Date().toISOString().split('T')[0]);
  const [durationDays, setDurationDays] = useState('');
  const [reminderTimes, setReminderTimes] = useState(['08:00']);
  
  const resetForm = () => {
    setMedName('');
    setDosage('');
    setFrequency('daily');
    setStartDate(new Date().toISOString().split('T')[0]);
    setDurationDays('');
    setReminderTimes(['08:00']);
    setShowMedForm(false);
  };

  useEffect(() => {
    let numTimes = 1;
    if (frequency === 'twice-daily') numTimes = 2;
    if (frequency === 'thrice-daily') numTimes = 3;
    if (frequency === 'four-times-daily') numTimes = 4;
    
    const defaultTimes = ['08:00', '14:00', '20:00', '22:00'];
    
    setReminderTimes(currentTimes => {
        const newTimes = [...currentTimes];
        newTimes.length = numTimes;
        for (let i = 0; i < numTimes; i++) {
            if (!newTimes[i]) {
                newTimes[i] = defaultTimes[i] || '12:00';
            }
        }
        return newTimes;
    });
  }, [frequency]);


  const handleTimeChange = (index: number, value: string) => {
    const newTimes = [...reminderTimes];
    newTimes[index] = value;
    setReminderTimes(newTimes);
  };

  const handleAddMed = (e: React.FormEvent) => {
    e.preventDefault();
    const newMed: Omit<Medication, 'id'> = { 
        name: medName, 
        dosage, 
        frequency, 
        reminderTimes,
    };
    if (durationDays) {
        newMed.startDate = startDate;
        newMed.durationDays = parseInt(durationDays, 10);
    }
    addMedication(newMed);
    resetForm();
  };

  const timeLabels = [strings.firstTime, strings.secondTime, strings.thirdTime, strings.fourthTime];

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">{strings.settings}</h1>
      
      <div className="space-y-6">
        {/* Language */}
        <div className="bg-white p-4 rounded-lg shadow-sm">
          <h2 className="font-semibold text-gray-800 mb-2">{strings.language}</h2>
          <select 
            value={user?.language} 
            onChange={(e) => setLanguage(e.target.value as Language)}
            className="w-full p-2 border border-gray-400 rounded-md focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500"
          >
            <option value={Language.EN}>English</option>
            <option value={Language.SW}>Swahili</option>
          </select>
        </div>

        {/* Medications */}
        <div className="bg-white p-4 rounded-lg shadow-sm">
          <h2 className="font-semibold text-gray-800 mb-2">{strings.medications}</h2>
          <div className="space-y-2 mb-4">
            {medications.map(med => (
              <div key={med.id} className="flex justify-between items-center p-2 bg-gray-50 rounded-md">
                <div>
                  <p className="font-medium text-gray-800">{med.name}</p>
                  <p className="text-sm text-gray-500">{med.dosage} - {med.reminderTimes.join(', ')}</p>
                </div>
                <button onClick={() => deleteMedication(med.id)} className="text-red-500 hover:text-red-700">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                </button>
              </div>
            ))}
          </div>
          <button onClick={() => setShowMedForm(!showMedForm)} className="w-full text-indigo-600 font-bold py-2 rounded-md hover:bg-indigo-50">
            {showMedForm ? strings.cancel : `+ ${strings.addMedication}`}
          </button>

          {showMedForm && (
            <form onSubmit={handleAddMed} className="mt-4 space-y-3 border-t pt-4">
              <div>
                <label className="text-sm font-medium text-gray-700">{strings.medName}</label>
                <input value={medName} onChange={e => setMedName(e.target.value)} className="w-full p-2 border border-gray-400 rounded-md mt-1 focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500" required/>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700">{strings.dosage}</label>
                <input value={dosage} onChange={e => setDosage(e.target.value)} className="w-full p-2 border border-gray-400 rounded-md mt-1 focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500" required/>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700">{strings.frequency}</label>
                <select value={frequency} onChange={e => setFrequency(e.target.value as any)} className="w-full p-2 border border-gray-400 rounded-md mt-1 focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500">
                  <option value="daily">{strings.daily}</option>
                  <option value="twice-daily">{strings.twiceDaily}</option>
                  <option value="thrice-daily">{strings.thriceDaily}</option>
                  <option value="four-times-daily">{strings.fourTimesDaily}</option>
                </select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                 <div>
                    <label className="text-sm font-medium text-gray-700">{strings.startDate}</label>
                    <input type="date" value={startDate} onChange={e => setStartDate(e.target.value)} className="w-full p-2 border border-gray-400 rounded-md mt-1 focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500" />
                  </div>
                 <div>
                    <label className="text-sm font-medium text-gray-700">{strings.durationInDays}</label>
                    <input type="number" placeholder="Optional" value={durationDays} onChange={e => setDurationDays(e.target.value)} className="w-full p-2 border border-gray-400 rounded-md mt-1 focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500" />
                  </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {reminderTimes.map((time, index) => (
                   <div key={index}>
                    <label className="text-sm font-medium text-gray-700">{frequency === 'daily' ? strings.reminderTime : timeLabels[index]}</label>
                    <input type="time" value={time} onChange={e => handleTimeChange(index, e.target.value)} className="w-full p-2 border border-gray-400 rounded-md mt-1 focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500" />
                  </div>
                ))}
              </div>
              <button type="submit" className="w-full bg-emerald-600 text-white py-2 rounded-md font-semibold hover:bg-emerald-700">{strings.save}</button>
            </form>
          )}
        </div>

        {/* Privacy Policy */}
        <div className="bg-white p-4 rounded-lg shadow-sm">
          <h2 className="font-semibold text-gray-800 mb-2">{strings.privacyPolicy}</h2>
          <p className="text-sm text-gray-700">{strings.privacyContent}</p>
        </div>
      </div>
    </div>
  );
};

export default SettingsScreen;