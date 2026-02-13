import React, { useState } from 'react';
import SplashScreen from './components/SplashScreen';
import LoginScreen from './components/LoginScreen';
import Dashboard from './components/Dashboard';
import './App.css';

function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [showLogin, setShowLogin] = useState(false);
  const [showDashboard, setShowDashboard] = useState(false);

  const handleSplashComplete = () => {
    setShowSplash(false);
    setShowLogin(true);
  };

  const handleLoginSuccess = () => {
    setShowLogin(false);
    setShowDashboard(true);
  };

  return (
    <>
      {showSplash && <SplashScreen onAnimationComplete={handleSplashComplete} />}
      {showLogin && <LoginScreen onLoginSuccess={handleLoginSuccess} />}
      {showDashboard && <Dashboard />}
    </>
  );
}

export default App;
