import React, { useState } from "react";
import { FiArrowLeft } from "react-icons/fi";
import { X, User } from "lucide-react";
import "./FindAccountModal.css";

function FindAccountModal({
  isOpen,
  onClose,
  onBack,
  onSubmit,
}) {
  const [identifier, setIdentifier] = useState("");

  if (!isOpen) return null;

  const handleContinue = (e) => {
    e?.preventDefault();
    if (!identifier.trim()) {
      alert("Please enter your username or email.");
      return;
    }

    if (onSubmit) {
      onSubmit(identifier);
    }

    setIdentifier("");
  };

  const handleClose = () => {
    setIdentifier("");
    if (onClose) onClose();
  };

  const handleBack = () => {
    setIdentifier("");
    if (onBack) {
      onBack();
    } else if (onClose) {
      onClose();
    }
  };

  return (
    <div className="find-overlay" onClick={handleClose}>
      <div className="find-modal" onClick={(e) => e.stopPropagation()}>
        
        {/* Top Header Navigation */}
        <div className="find-modal-header">
          <button
            type="button"
            className="find-icon"
            onClick={handleBack}
            aria-label="Go back"
          >
            <FiArrowLeft size={22} />
          </button>

          <button
            type="button"
            className="find-icon"
            onClick={handleClose}
            aria-label="Close"
          >
            <X size={22} />
          </button>
        </div>

        {/* Content */}
        <h2>Find your account</h2>
        <p>Enter your username or email</p>

        {/* Input & Action */}
        <form onSubmit={handleContinue}>
          <div className="find-input">
            <User size={18} className="user-icon" />
            <input
              type="text"
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              placeholder="Enter Username or email"
              autoFocus
            />
          </div>

          <button type="submit" className="find-btn">
            Continue
          </button>
        </form>

      </div>
    </div>
  );
}

export default FindAccountModal;