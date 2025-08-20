import React, { useState, useContext } from 'react';
import { AppContext } from '../contexts/AppContext';
import { Condition, Language } from '../types';
import { STRINGS } from '../constants';

const SetupScreen: React.FC = () => {
  const { setUser } = useContext(AppContext);
  const [name, setName] = useState('');
  const [condition, setCondition] = useState<Condition | ''>('');
  const strings = STRINGS.English; // Default to English for setup

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name && condition) {
      setUser({
        name,
        condition,
        language: Language.EN, // Default language
      });
    }
  };

  return (
    <div className="p-6 h-full flex flex-col justify-center bg-gray-50">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900">{strings.appName}</h1>
        <p className="text-gray-600 mt-2">{strings.setupTitle}</p>
      </div>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-gray-800">{strings.yourName}</label>
          <input
            type="text"
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="mt-1 block w-full px-3 py-2 bg-white border border-gray-400 rounded-md shadow-sm placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            placeholder="e.g. John Doe"
            required
          />
        </div>
        <div>
          <span className="block text-sm font-medium text-gray-800">{strings.yourCondition}</span>
          <div className="mt-2 space-y-2">
            <button
              type="button"
              onClick={() => setCondition(Condition.HTN)}
              className={`w-full text-left p-3 border rounded-md transition-colors font-medium ${condition === Condition.HTN ? 'bg-indigo-100 border-indigo-500 text-indigo-900 ring-2 ring-indigo-500' : 'bg-white border-gray-400 text-gray-800'}`}
            >
              {strings.hypertension}
            </button>
            <button
              type="button"
              onClick={() => setCondition(Condition.HIV)}
              className={`w-full text-left p-3 border rounded-md transition-colors font-medium ${condition === Condition.HIV ? 'bg-indigo-100 border-indigo-500 text-indigo-900 ring-2 ring-indigo-500' : 'bg-white border-gray-400 text-gray-800'}`}
            >
              {strings.hiv}
            </button>
          </div>
        </div>
        <button
          type="submit"
          disabled={!name || !condition}
          className="w-full bg-indigo-600 text-white py-3 px-4 rounded-md font-semibold hover:bg-indigo-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
        >
          {strings.getStarted}
        </button>
      </form>
    </div>
  );
};

export default SetupScreen;