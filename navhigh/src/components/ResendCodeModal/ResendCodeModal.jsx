import React, { useState } from "react";
import "./ResendCodeModal.css";

const ResendCodeModal = ({
  onClose,
  onResend,
  onChangeEmail,
}) => {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleResend = async () => {
    setLoading(true);
    setMessage("");

    try {
      await new Promise((resolve) =>
        setTimeout(resolve, 1000)
      );

      setMessage(
        "A new confirmation code has been sent."
      );

      if (onResend) {
        onResend();
      }
    } catch (error) {
      setMessage(
        "Unable to resend the code. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="resend-overlay">
      <div className="resend-card">

        <button
          type="button"
          className="resend-close"
          onClick={onClose}
        >
          ×
        </button>

        <div className="resend-icon">
          ✉
        </div>

        <h2>
          Resend Confirmation Code
        </h2>

        <p>
          Didn't receive the confirmation code?
          <br />
          Click below to receive a new code.
        </p>

        {message && (
          <div className="resend-message">
            {message}
          </div>
        )}

        <button
          type="button"
          className="resend-button"
          onClick={handleResend}
          disabled={loading}
        >
          {loading
            ? "Sending..."
            : "Resend Code"}
        </button>

        <button
          type="button"
          className="change-email-button"
          onClick={onChangeEmail}
        >
          Change Email
        </button>

        <button
          type="button"
          className="cancel-button"
          onClick={onClose}
        >
          Cancel
        </button>

      </div>
    </div>
  );
};

export default ResendCodeModal;