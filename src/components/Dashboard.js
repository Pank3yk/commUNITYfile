import React from 'react';
import './Dashboard.css';
import trafficAdvisory from '../assets/trafficAdvisory.jpg';

const Dashboard = () => {
  return (
    <div className="dashboard">
      <div className="dashboard-content">
        
        <div className="card greeting-card">
          <h2 className="greeting-title">Hello, User!</h2>
          <p className="greeting-subtitle">What's happening in QC today?</p>
        </div>

        {/* Eto yung need nyo lagyan nyo lang ng functionality yung sa assgined
        modules nyo, pag clinick yung module nyo dapat may mag oopen na another
        page*/}
        <div className="action-section">
          <h3 className="section-title">Select an action to take.</h3>
          <div className="card action-card">
            <div className="row g-3">
              <div className="col-6">
                <button className="btn btn-action w-100">Community Feeds</button>
              </div>
              <div className="col-6">
                <button className="btn btn-action w-100">Report Violation</button>
              </div>
              <div className="col-6">
                <button className="btn btn-action w-100">Lost & Found</button>
              </div>
              <div className="col-6">
                <button className="btn btn-action w-100">Missing pet/Adoption</button>
              </div>
              <div className="col-12">
                <button className="btn btn-action w-100">Animal Report</button>
              </div>
            </div>
          </div>
        </div>

        
        <div className="news-section">
          <h3 className="section-title">Latest news!</h3>
          <div className="card news-card">
            <div className="row g-3">
              <div className="col-4">
                <img src={trafficAdvisory} alt="Traffic Advisory" className="news-image" />
              </div>
              <div className="col-8">
                <h4 className="news-title">MAHALAGANG ABISO SA MGA MOTORISTA</h4>
                <p className="news-text">
                Magsasagawa ang Maynilad ng permanent road restoration sa kahabaan ng Payatas Road,
                 mula Rose St. hanggang Payatas Bridge. <br></br><br></br>
                  Simula: 10:00 PM, February 13, 2026 <br></br>
                  Hanggang: 5:00 AM, February 16, 2026
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      
      <nav className="bottom-nav">
        <button className="nav-icon-btn">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
            <polyline points="9 22 9 12 15 12 15 22"></polyline>
          </svg>
        </button>
        <button className="nav-icon-btn">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
            <circle cx="8.5" cy="8.5" r="1.5"></circle>
            <polyline points="21 15 16 10 5 21"></polyline>
          </svg>
        </button>
        <button className="nav-icon-btn">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
            <circle cx="12" cy="7" r="4"></circle>
          </svg>
        </button>
      </nav>
    </div>
  );
};

export default Dashboard;
