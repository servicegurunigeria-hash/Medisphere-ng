import React, { useContext } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider, AppContext } from './contexts/AppContext';

import HomeScreen from './pages/HomeScreen';
import AdherenceScreen from './pages/AdherenceScreen';
import TrackingScreen from './pages/TrackingScreen';
import EducationScreen from './pages/EducationScreen';
import SettingsScreen from './pages/SettingsScreen';
import SetupScreen from './pages/SetupScreen';

import BottomNav from './components/BottomNav';

const App: React.FC = () => {
  return (
    <AppProvider>
      <Main />
    </AppProvider>
  );
};

const Main: React.FC = () => {
  const { user, isInitialized } = useContext(AppContext);

  if (!isInitialized) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-100">
        <div className="text-xl font-semibold text-gray-700">Loading...</div>
      </div>
    );
  }

  return (
    <HashRouter>
      <div className="h-screen w-screen flex flex-col font-sans max-w-md mx-auto bg-white shadow-lg">
        <main className="flex-1 overflow-y-auto pb-20">
          <Routes>
            {!user ? (
              <>
                <Route path="/setup" element={<SetupScreen />} />
                <Route path="*" element={<Navigate to="/setup" />} />
              </>
            ) : (
              <>
                <Route path="/" element={<HomeScreen />} />
                <Route path="/adherence" element={<AdherenceScreen />} />
                <Route path="/tracking" element={<TrackingScreen />} />
                <Route path="/education" element={<EducationScreen />} />
                <Route path="/settings" element={<SettingsScreen />} />
                <Route path="*" element={<Navigate to="/" />} />
              </>
            )}
          </Routes>
        </main>
        {user && <BottomNav />}
      </div>
    </HashRouter>
  );
};

export default App;