import React, { useState } from 'react';
import './LoginScreen.css';
import logoCommUNITY from '../assets/logoCommUNITY.png';
import phFlag from '../assets/ph-flag.png';
import modalSorry from '../assets/modal-sorry.png';

const LoginScreen = ({ onLoginSuccess }) => {
  // States
  const [phoneNumber, setPhoneNumber] = useState("");
  const [showPhoneModal, setShowPhoneModal] = useState(false);
  const [showQCModal, setShowQCModal] = useState(false);
  const [showOTPModal, setShowOTPModal] = useState(false);
  const [otp, setOtp] = useState(["", "", "", ""]);
  const [errorMessage, setErrorMessage] = useState("");

  // mga hardcoded data kasi wala pa database
  const allowedNumbers = ["9641579371", "9559535840", "9204467206"];
  const correctOTP = "0512";

  //modal for closing and opening purposes
  const openPhoneModal = () => setShowPhoneModal(true);
  const closePhoneModal = () => setShowPhoneModal(false);

  const openQCModal = () => setShowQCModal(true);
  const closeQCModal = () => setShowQCModal(false);

  const closeOTPModal = () => setShowOTPModal(false);

  //naghahandle ng log in, hardcoded since no dbase pa
  const handlePhoneContinue = () => {
    if (!allowedNumbers.includes(phoneNumber)) {
      setErrorMessage("Phone number not recognized.");
      return;
    }
    setErrorMessage("");
    setShowPhoneModal(false);
    setOtp(["", "", "", ""]);
    setShowOTPModal(true);
  };


  const handleOTPChange = (value, index) => {
    if (!/^\d?$/.test(value)) return;
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

   
    if (value && index < 3) {
      document.getElementById(`otp-${index + 1}`).focus();
    }
  };

  // OTP verification
  const handleVerifyOTP = () => {
    const enteredOTP = otp.join("");
    if (enteredOTP === correctOTP) {
      setShowOTPModal(false);
      setPhoneNumber("");
      setOtp(["", "", "", ""]);
      if (onLoginSuccess) {
        onLoginSuccess();
      }
    } else {
      alert("Incorrect PIN.");
    }
  };

  return (
    <div className={`login-screen ${(showPhoneModal || showQCModal || showOTPModal) ? 'blurred' : ''}`}>

      
      <div className="login-border-top"></div>
      <div className="login-border-left"></div>

      
      <div className="login-container">

        
        <div className="login-branding">
          <div className="login-icon-container">
            <img src={logoCommUNITY} alt="CommUNITY logo" className="login-icon" />
          </div>
          <h1 className="login-title">
            <span className="login-title-comm">Comm</span>
            <span className="login-title-unity">UNITY</span>
          </h1>
          <p className="login-tagline">One app. One Community</p>
        </div>

       
        <div className="login-actions">
          <button className="btn btn-dark login-button" onClick={openPhoneModal} type="button">
            Log in with Phone Number
          </button>
          <button className="btn btn-outline-dark login-button" onClick={openQCModal} type="button">
            Log in with QC ID
          </button>
        </div>

      </div>

      
      {showPhoneModal && (
        <div className="custom-modal-overlay">
          <div className="custom-modal">
            <h5 className="modal-title text-center">Log in with Phone</h5>

            <div className="phone-input-group">
              <div className="country-code">
                <img src={phFlag} alt="PH Flag" className="flag-icon" />
                +63
              </div>
              <input
                type="tel"
                className="phone-input"
                placeholder="9123456789"
                maxLength="10"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, ""))}
              />
            </div>

            {errorMessage && <p className="text-danger mt-2 small">{errorMessage}</p>}

            <div className="modal-actions">
              <button className="btn btn-dark" onClick={closePhoneModal}>Cancel</button>
              <button className="btn btn-light" onClick={handlePhoneContinue}>Continue</button>
            </div>
          </div>
        </div>
      )}

      
      {showOTPModal && (
        <div className="custom-modal-overlay">
          <div className="custom-modal text-center">
            <h5 className="modal-title">Verification</h5>
            <p className="dev-message">A PIN was sent to +63{phoneNumber}</p>

            <div className="otp-container">
              {otp.map((digit, index) => (
                <input
                  key={index}
                  id={`otp-${index}`}
                  type="text"
                  maxLength="1"
                  className="otp-input"
                  value={digit}
                  onChange={(e) => handleOTPChange(e.target.value, index)}
                />
              ))}
            </div>

            <button className="btn btn-light mt-3 w-100" onClick={handleVerifyOTP}>Verify</button>

            <p className="resend-text mt-3">
              Didn’t receive the code? <span className="resend-link">Resend</span>
            </p>
          </div>
        </div>
      )}

      {/* under developlment pa since hindi ko alam kung ano content ng qc id if may number ba or wala or qr code nalang */}
      {showQCModal && (
        <div className="custom-modal-overlay">
          <div
            className="custom-modal qc-modal-bg"
            style={{ backgroundImage: `url(${modalSorry})` }}
          >
            <div className="qc-overlay-content">
              <h5 className="modal-title">QC ID Login</h5>
              <p className="dev-message">
                This feature is currently under development.
                <br />
                We’re working hard to bring it to you soon.
              </p>
              <button className="btn btn-light mt-3" onClick={closeQCModal}>Okay</button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default LoginScreen;
