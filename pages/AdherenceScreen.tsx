
import React, { useState, useContext } from 'react';
import { AppContext } from '../contexts/AppContext';
import { AdherenceStatus } from '../types';

const AdherenceScreen: React.FC = () => {
  const { adherenceLog, medications, strings } = useContext(AppContext);
  const [date, setDate] = useState(new Date());

  const startOfMonth = new Date(date.getFullYear(), date.getMonth(), 1);
  const endOfMonth = new Date(date.getFullYear(), date.getMonth() + 1, 0);
  const startDay = startOfMonth.getDay();

  const daysInMonth = [];
  for (let i = 1; i <= endOfMonth.getDate(); i++) {
    daysInMonth.push(new Date(date.getFullYear(), date.getMonth(), i));
  }

  const getAdherenceForDay = (day: Date) => {
    const dateString = day.toISOString().split('T')[0];
    const dayToCompare = new Date(day);
    dayToCompare.setHours(0, 0, 0, 0);

    const activeMedsForDay = medications.filter(med => {
      if (!med.startDate || !med.durationDays) return true; // Ongoing medication
      const start = new Date(med.startDate);
      start.setHours(0, 0, 0, 0);
      const end = new Date(start);
      end.setDate(start.getDate() + med.durationDays);
      return dayToCompare >= start && dayToCompare < end;
    });

    const totalDoses = activeMedsForDay.reduce((acc, med) => acc + med.reminderTimes.length, 0);

    if (totalDoses === 0) return 'none';

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (dayToCompare.getTime() > today.getTime()) return 'none'; // Future date

    const logForDay = adherenceLog[dateString];
    const takenDoses = logForDay
      ? Object.values(logForDay)
          .flatMap(medLog => Object.values(medLog))
          .filter(status => status === AdherenceStatus.Taken)
          .length
      : 0;

    if (dayToCompare.getTime() < today.getTime()) { // Past date
      if (takenDoses === 0) return 'bad';
      if (takenDoses < totalDoses) return 'partial';
      return 'good';
    } else { // Today
      if (takenDoses === 0) return 'none';
      if (takenDoses < totalDoses) return 'partial';
      return 'good';
    }
  };


  const changeMonth = (offset: number) => {
    setDate(prev => new Date(prev.getFullYear(), prev.getMonth() + offset, 1));
  };
  
  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold text-gray-900 mb-4">{strings.adherenceHistory}</h1>

      <div className="bg-white p-4 rounded-lg shadow-sm">
        <div className="flex justify-between items-center mb-4">
          <button onClick={() => changeMonth(-1)} className="p-2 rounded-full hover:bg-gray-100">&lt;</button>
          <h2 className="text-lg font-semibold text-gray-800">
            {date.toLocaleString(undefined, { month: 'long', year: 'numeric' })}
          </h2>
          <button onClick={() => changeMonth(1)} className="p-2 rounded-full hover:bg-gray-100">&gt;</button>
        </div>

        <div className="grid grid-cols-7 gap-1 text-center text-sm text-gray-600 mb-2">
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => <div key={day}>{day}</div>)}
        </div>

        <div className="grid grid-cols-7 gap-1">
          {Array.from({ length: startDay }).map((_, i) => <div key={`empty-${i}`} />)}
          {daysInMonth.map(day => {
            const adherence = getAdherenceForDay(day);
            const isToday = day.toDateString() === new Date().toDateString();
            
            let bgClass = 'bg-gray-100';
            if (adherence === 'good') bgClass = 'bg-emerald-400';
            if (adherence === 'partial') bgClass = 'bg-yellow-400';
            if (adherence === 'bad') bgClass = 'bg-red-400';

            let textClass = adherence !== 'none' ? 'text-white' : 'text-gray-800';
            if(isToday && adherence === 'none') textClass = 'text-indigo-600';
            
            return (
              <div key={day.toISOString()} className={`h-10 w-10 flex items-center justify-center rounded-full ${bgClass} ${isToday ? 'ring-2 ring-indigo-500' : ''}`}>
                <span className={`font-semibold ${textClass}`}>{day.getDate()}</span>
              </div>
            );
          })}
        </div>

        <div className="mt-4 flex justify-center space-x-4 text-xs text-gray-600">
            <div className="flex items-center"><span className="w-3 h-3 rounded-full bg-emerald-400 mr-2"></span>Fully Adherent</div>
            <div className="flex items-center"><span className="w-3 h-3 rounded-full bg-yellow-400 mr-2"></span>Partially</div>
            <div className="flex items-center"><span className="w-3 h-3 rounded-full bg-red-400 mr-2"></span>Missed</div>
        </div>
      </div>
    </div>
  );
};

export default AdherenceScreen;