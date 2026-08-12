import React, { useState } from 'react';
import "./CaptchaModal.css";

const CaptchaModal = ({ isOpen, onClose, onNext }) => {
  const [isChecked, setIsChecked] = useState(false);

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-container" onClick={(e) => e.stopPropagation()}>
        {/* Close Button */}
        <button className="close-btn" onClick={onClose} aria-label="Close modal">
          &#x2715;
        </button>

        {/* Modal Header */}
        <h2 className="modal-title">Help us confirm it's you</h2>
        <p className="modal-subtitle">
          For your security, complete the confirmation step below in order to continue.
        </p>

        {/* Captcha Box */}
        <div className="captcha-box">
          <label className="checkbox-container">
            <input
              type="checkbox"
              checked={isChecked}
              onChange={(e) => setIsChecked(e.target.checked)}
            />
            <span className="captcha-text">I'm not a robot</span>
          </label>
          <div className="recaptcha-logo">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 4V1L8 5l4 4V6c3.31 0 6 2.69 6 6 0 1.01-.25 1.97-.7 2.8l1.46 1.46C19.54 15.03 20 13.57 20 12c0-4.42-3.58-8-8-8zm0 14c-3.31 0-6-2.69-6-6 0-1.01.25-1.97.7-2.8L5.24 7.74C4.46 8.97 4 10.43 4 12c0 4.42 3.58 8 8 8v3l4-4-4-4v3z" fill="#0066ff"/>
            </svg>
            <span className="recaptcha-text">reCAPTCHA</span>
          </div>
        </div>

        {/* Disclaimer Text */}
        <div className="info-text">
          <p>
            This helps us to combat harmful conduct, detect and prevent spam and maintain the integrity of our Products.
          </p>
          <p>
            We've used Google's reCAPTCHA Enterprise product to provide this security check. Your use of reCAPTCHA Enterprise is subject to Google's{' '}
            <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Privacy Policy</a> and{' '}
            <a href="https://policies.google.com/terms" target="_blank" rel="noopener noreferrer">Terms of Use</a>.
          </p>
          <p>
            reCAPTCHA Enterprise collects hardware and software information, such as device and application data, and sends it to Google to provide, maintain, and improve reCAPTCHA Enterprise and for general security purposes. This information is not used by Google for personalized advertising.
          </p>
        </div>

        {/* Action Button */}
        <button 
          className="next-btn" 
          onClick={onNext}
          disabled={!isChecked}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default CaptchaModal;