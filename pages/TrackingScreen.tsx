import React, { useState, useContext } from 'react';
import { AppContext } from '../contexts/AppContext';
import type { Condition } from '../types';
import { Condition as ConditionEnum } from '../types';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

const TrackingScreen: React.FC = () => {
  const { user, healthReadings, addHealthReading, strings } = useContext(AppContext);
  const [showForm, setShowForm] = useState(false);
  const [systolic, setSystolic] = useState('');
  const [diastolic, setDiastolic] = useState('');
  const [notes, setNotes] = useState('');
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (systolic && diastolic) {
      addHealthReading({
        systolic: parseInt(systolic),
        diastolic: parseInt(diastolic),
        notes,
      });
      setSystolic('');
      setDiastolic('');
      setNotes('');
      setShowForm(false);
    }
  };

  const chartData = [...healthReadings].reverse().map(r => ({
    ...r,
    name: new Date(r.date).toLocaleDateString(),
  }));

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold text-gray-900 mb-4">{strings.bpReadings}</h1>
      
      {user?.condition === ConditionEnum.HTN && (
        <>
        <button onClick={() => setShowForm(!showForm)} className="w-full bg-indigo-600 text-white py-2 px-4 rounded-md font-semibold hover:bg-indigo-700 mb-4">
          {showForm ? strings.cancel : strings.addReading}
        </button>

        {showForm && (
          <form onSubmit={handleSubmit} className="bg-white p-4 rounded-lg shadow-sm mb-6 space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="systolic" className="block text-sm font-medium text-gray-800">{strings.systolic}</label>
                <input type="number" id="systolic" value={systolic} onChange={e => setSystolic(e.target.value)} className="mt-1 w-full p-2 border border-gray-400 rounded-md focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500" required />
              </div>
              <div>
                <label htmlFor="diastolic" className="block text-sm font-medium text-gray-800">{strings.diastolic}</label>
                <input type="number" id="diastolic" value={diastolic} onChange={e => setDiastolic(e.target.value)} className="mt-1 w-full p-2 border border-gray-400 rounded-md focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500" required />
              </div>
            </div>
            <div>
              <label htmlFor="notes" className="block text-sm font-medium text-gray-800">{strings.notesOptional}</label>
              <textarea id="notes" value={notes} onChange={e => setNotes(e.target.value)} className="mt-1 w-full p-2 border border-gray-400 rounded-md focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500" rows={2}></textarea>
            </div>
            <button type="submit" className="w-full bg-emerald-600 text-white py-2 px-4 rounded-md font-semibold hover:bg-emerald-700">{strings.save}</button>
          </form>
        )}
        
        {healthReadings.length > 0 ? (
          <div className="bg-white p-2 rounded-lg shadow-sm h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" fontSize={12} />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="systolic" stroke="#ef4444" strokeWidth={2} />
                <Line type="monotone" dataKey="diastolic" stroke="#3b82f6" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        ) : (
          <p className="text-center text-gray-600 py-8">{strings.noReadings}</p>
        )}
        
        <div className="mt-6">
            {healthReadings.map(r => (
                <div key={r.date} className="bg-white p-3 rounded-md shadow-sm mb-2 border-l-4 border-indigo-500">
                    <div className="flex justify-between items-center">
                        <p className="font-semibold text-gray-800">{r.systolic} / {r.diastolic} <span className="text-xs text-gray-500">mmHg</span></p>
                        <p className="text-sm text-gray-500">{new Date(r.date).toLocaleString()}</p>
                    </div>
                    {r.notes && <p className="text-sm text-gray-700 mt-1 italic">"{r.notes}"</p>}
                </div>
            ))}
        </div>
        </>
      )}

      {user?.condition !== ConditionEnum.HTN && (
        <div className="text-center py-10 px-4 bg-gray-100 rounded-lg">
            <p className="text-gray-700">Manual tracking for {user?.condition} is coming soon.</p>
        </div>
      )}
    </div>
  );
};

export default TrackingScreen;