import "./EmailModal.css";
import { FaArrowLeft, FaTimes, FaEnvelope } from "react-icons/fa";
import { useState } from "react";

function EmailModal({ onBack, onClose, onCancel, onAdd }) {
  const [userEmail, setUserEmail] = useState("");

  const handleAdd = () => {
    if (email.trim() === "") {
      alert("Please enter a new email.");
      return;
    }

    onAdd(email);
  };

  return (
    <div className="add-email-overlay">
      <div className="add-email-card">

        <button className="icon-btn left-icon" onClick={onBack}>
          <FaArrowLeft />
        </button>

        <button className="icon-btn right-icon" onClick={onClose}>
          <FaTimes />
        </button>

        <h1>Add new email</h1>

        <div className="email-input-box">
          <FaEnvelope className="mail-icon" />

          <input
            type="email"
            placeholder="Enter New Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="button-group">

          <button
            className="cancel-btn"
            onClick={onCancel}
          >
            Cancel
          </button>

          <button
            className="add-btn"
            onClick={handleAdd}
          >
            Add
          </button>

        </div>

      </div>
    </div>
  );
}

export default EmailModal;