import React, { useState } from 'react';
import config from '../constants.js';

const LandingPage = ({ onLogin }) => {
  const [email, setEmail] = useState('user@manifest.build');
  const [password, setPassword] = useState('password');

  const handleDemoLogin = (e) => {
    e.preventDefault();
    onLogin(email, password);
  }

  return (
    <div className="relative min-h-screen bg-white flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gray-100 opacity-50"></div>
      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center z-10">
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-gray-900 tracking-tight mb-4">
          Welcome to <span className="text-indigo-600">DonkeyHub</span>
        </h1>
        <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto mb-8">
          Your central place to manage, track, and admire your beloved donkeys. Built with the power and simplicity of Manifest.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button 
            onClick={handleDemoLogin}
            className="w-full sm:w-auto bg-indigo-600 text-white px-8 py-3 rounded-lg font-semibold text-lg hover:bg-indigo-700 transition duration-300 transform hover:scale-105 shadow-lg"
          >
            Log In as Demo User
          </button>
          <a 
            href={`${config.BACKEND_URL}/admin`} 
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto bg-gray-700 text-white px-8 py-3 rounded-lg font-semibold text-lg hover:bg-gray-800 transition duration-300 transform hover:scale-105 shadow-lg"
          >
            Admin Panel
          </a>
        </div>
        <p className="text-sm text-gray-500 mt-4">Default credentials: user@manifest.build / password</p>
      </div>
    </div>
  );
};

export default LandingPage;
