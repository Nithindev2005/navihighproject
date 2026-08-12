import React from "react";
import { FiX } from "react-icons/fi";
import "./EmailSentModal.css";

const EmailSentModal = ({
  isOpen = true,
  onClose,
  onOk,
  email = "poorna6620006@gmail.com",
}) => {
  if (!isOpen) return null;

  return (
    <div className="email-sent-overlay" onClick={onClose}>
      <div
        className="email-sent-card"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Right Close Button */}
        <button
          className="email-sent-close-btn"
          onClick={onClose}
          aria-label="Close modal"
        >
          <FiX />
        </button>

        {/* Header Title */}
        <h2 className="email-sent-title">Email sent</h2>

        {/* Message Content */}
        <p className="email-sent-description">
          We sent an email to <span className="email-highlight">{email}</span> with
          a link to get back into your account.
        </p>

        {/* OK Action Button */}
        <button className="email-sent-ok-btn" onClick={onOk || onClose}>
          OK
        </button>
      </div>
    </div>
  );
};

export default EmailSentModal;
