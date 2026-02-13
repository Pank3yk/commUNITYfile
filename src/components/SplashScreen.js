import React from 'react';
import HandshakeIcon from './HandshakeIcon';

import './SplashScreen.css';

const SplashScreen = ({ onAnimationComplete }) => {
  React.useEffect(() => {
    
    const timer = setTimeout(() => {
      if (onAnimationComplete) {
        onAnimationComplete();
      }
    }, 3000);

    return () => clearTimeout(timer);
  }, [onAnimationComplete]);

  return (
    <div className="splash-screen">
      <div className="splash-border-top"></div>
      <div className="splash-border-left"></div>
      
      <div className="splash-content">
        <div className="splash-icon-container">
          <HandshakeIcon className="splash-icon" size={100} />
        </div>
        
        <h1 className="splash-title">
          <span className="splash-title-comm">Comm</span>
          <span className="splash-title-unity">UNITY</span>
        </h1>
        
        <p className="splash-tagline">One app. One Community</p>
      </div>
    </div>
  );
};

export default SplashScreen;

