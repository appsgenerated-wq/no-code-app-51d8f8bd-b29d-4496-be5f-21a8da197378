import React, { useState, useEffect } from 'react';
import Manifest from '@mnfst/sdk';
import LandingPage from './screens/LandingPage';
import DashboardPage from './screens/DashboardPage';
import { testBackendConnection } from './services/apiService.js';
import config from './constants.js';
import './index.css';

function App() {
  const [user, setUser] = useState(null);
  const [donkeys, setDonkeys] = useState([]);
  const [currentScreen, setCurrentScreen] = useState('landing');
  const [isLoading, setIsLoading] = useState(true);
  const [backendConnected, setBackendConnected] = useState(false);
  const manifest = new Manifest({ baseURL: config.BACKEND_URL, appId: config.APP_ID });

  useEffect(() => {
    const initializeApp = async () => {
      console.log('🚀 [APP] Initializing application...');
      const connectionResult = await testBackendConnection();
      setBackendConnected(connectionResult.success);

      if (connectionResult.success) {
        console.log('✅ [APP] Backend connection successful.');
        try {
          const currentUser = await manifest.from('User').me();
          setUser(currentUser);
          setCurrentScreen('dashboard');
          console.log('👤 [APP] User is logged in:', currentUser.email);
        } catch (error) {
          setUser(null);
          setCurrentScreen('landing');
          console.log('👤 [APP] No active user session.');
        }
      } else {
        console.error('❌ [APP] Backend connection failed:', connectionResult.error);
      }
      setIsLoading(false);
    };

    initializeApp();
  }, []);

  const handleLogin = async (email, password) => {
    try {
      await manifest.login(email, password);
      const loggedInUser = await manifest.from('User').me();
      setUser(loggedInUser);
      setCurrentScreen('dashboard');
    } catch (error) {
      console.error('Login failed:', error);
      alert('Login failed. Please check your credentials.');
    }
  };

  const handleLogout = async () => {
    await manifest.logout();
    setUser(null);
    setDonkeys([]);
    setCurrentScreen('landing');
  };

  const loadDonkeys = async () => {
    try {
      const response = await manifest.from('Donkey').find({ 
        include: ['owner'],
        sort: { createdAt: 'desc' }
      });
      setDonkeys(response.data);
    } catch (error) {
      console.error('Failed to load donkeys:', error);
    }
  };

  const createDonkey = async (donkeyData) => {
    try {
      const newDonkey = await manifest.from('Donkey').create(donkeyData);
      setDonkeys([newDonkey, ...donkeys]);
    } catch (error) {
      console.error('Failed to create donkey:', error);
    }
  };

  const updateDonkey = async (donkeyId, updatedData) => {
    try {
      const updatedItem = await manifest.from('Donkey').update(donkeyId, updatedData);
      setDonkeys(donkeys.map(d => d.id === donkeyId ? updatedItem : d));
    } catch (error) {
      console.error('Failed to update donkey:', error);
    }
  };

  const deleteDonkey = async (donkeyId) => {
    try {
      await manifest.from('Donkey').delete(donkeyId);
      setDonkeys(donkeys.filter(d => d.id !== donkeyId));
    } catch (error) {
      console.error('Failed to delete donkey:', error);
    }
  };

  if (isLoading) {
    return <div className="min-h-screen flex items-center justify-center bg-gray-100">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <div className="fixed top-4 right-4 z-50 flex items-center space-x-2">
        <div className={`w-3 h-3 rounded-full ${backendConnected ? 'bg-green-500' : 'bg-red-500'}`}></div>
        <span className="text-xs text-gray-600">{backendConnected ? 'Backend Connected' : 'Backend Disconnected'}</span>
      </div>
      
      {currentScreen === 'landing' ? (
        <LandingPage onLogin={handleLogin} />
      ) : (
        <DashboardPage 
          user={user} 
          donkeys={donkeys} 
          onLogout={handleLogout} 
          onLoadDonkeys={loadDonkeys}
          onCreateDonkey={createDonkey}
          onUpdateDonkey={updateDonkey}
          onDeleteDonkey={deleteDonkey}
        />
      )}
    </div>
  );
}

export default App;
