
import React, { useContext } from 'react';
import { AppContext } from '../contexts/AppContext';
import { AdherenceStatus } from '../types';
import { NavLink } from 'react-router-dom';

const HomeScreen: React.FC = () => {
  const { user, medications, adherenceLog, logAdherence, strings } = useContext(AppContext);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const todayDateString = today.toISOString().split('T')[0];

  const activeMedications = medications.filter(med => {
    if (!med.startDate || !med.durationDays) return true; // Ongoing medication
    const start = new Date(med.startDate);
    start.setHours(0, 0, 0, 0);
    const end = new Date(start);
    end.setDate(start.getDate() + med.durationDays);
    return today >= start && today < end;
  });

  const getDaysLeft = (med: (typeof medications)[0]) => {
    if (!med.startDate || !med.durationDays) return null;
    const start = new Date(med.startDate);
    start.setHours(0, 0, 0, 0);
    const end = new Date(start);
    end.setDate(start.getDate() + med.durationDays);
    const diffTime = end.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  return (
    <div className="p-4">
      <header className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">{strings.welcome}, {user?.name}!</h1>
        <p className="text-gray-600">Here's your plan for today.</p>
      </header>
      
      <section>
        <h2 className="text-xl font-semibold text-gray-800 mb-4">{strings.todaysMeds}</h2>
        {activeMedications.length === 0 ? (
          <div className="text-center py-10 px-4 bg-gray-100 rounded-lg">
            <p className="text-gray-700">{strings.noMedsToday}</p>
            {medications.length === 0 && (
                 <NavLink to="/settings" className="mt-2 inline-block text-indigo-600 font-semibold hover:underline">
                    {strings.addFirstMed}
                </NavLink>
            )}
          </div>
        ) : (
          <div className="space-y-3">
            {activeMedications.map(med => {
              const todaysLogForMed = adherenceLog[todayDateString]?.[med.id] || {};
              const upcomingDoseTime = med.reminderTimes
                .slice()
                .sort((a, b) => a.localeCompare(b))
                .find(time => !todaysLogForMed[time]);
              
              const allTaken = !upcomingDoseTime;
              const daysLeft = getDaysLeft(med);

              return (
                <div key={med.id} className={`p-4 rounded-lg shadow-sm flex items-center justify-between transition-colors ${allTaken ? 'bg-emerald-50 border-emerald-300' : 'bg-white border border-gray-200'}`}>
                  <div>
                    <p className="font-bold text-gray-800">{med.name}</p>
                    <p className="text-sm text-gray-500">{med.dosage}
                        {daysLeft !== null && <span className="ml-2 font-medium text-gray-600">({daysLeft} {strings.daysLeft})</span>}
                    </p>
                    {allTaken ? (
                       <p className="text-sm font-semibold text-emerald-600 mt-1">{strings.allDosesTaken}</p>
                    ) : (
                      <p className="text-sm text-gray-500 mt-1">{strings.nextDose} at <span className="font-semibold text-gray-700">{upcomingDoseTime}</span></p>
                    )}
                  </div>
                  {allTaken ? (
                     <div className="flex items-center space-x-2 text-emerald-600">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                        <span className="font-semibold text-sm">{strings.taken}</span>
                    </div>
                  ) : (
                    <button 
                      onClick={() => logAdherence(todayDateString, med.id, upcomingDoseTime!, AdherenceStatus.Taken)}
                      className="bg-indigo-600 text-white text-sm font-semibold px-4 py-2 rounded-md hover:bg-indigo-700 transition-colors"
                    >
                      {strings.markAsTaken}
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
};

export default HomeScreen;