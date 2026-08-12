import React, { useState } from "react";
import { FiArrowLeft, FiLock } from "react-icons/fi";
import "./Otpverification.css";

const Otpverification = ({
  email = "poorna6620006@gmail.com",
  onBack,
  onContinue,
  onResend,
  onLogin,
}) => {
  const [confirmationCode, setConfirmationCode] =
    useState("");

  const handleChange = (e) => {
    const value = e.target.value;

    if (/^\d*$/.test(value) && value.length <= 6) {
      setConfirmationCode(value);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (confirmationCode.length !== 6) {
      alert(
        "Please enter the 6-digit confirmation code."
      );
      return;
    }

    if (onContinue) {
      onContinue(confirmationCode);
    }
  };

  return (
    <div className="otp-page">

      {/* Back */}
      <button
        type="button"
        className="top-back-btn"
        onClick={onBack}
        aria-label="Go back"
      >
        <FiArrowLeft />
      </button>

      {/* Content */}
      <div className="otp-content-area">

        <h1>
          Enter the confirmation code
        </h1>

        <p className="sub-header">
          To confirm your account, enter the
          6-digit code we sent to{" "}
          <span className="email-link">
            {email}
          </span>
          .
        </p>

        <form onSubmit={handleSubmit}>

          <div className="single-input-container">

            <FiLock className="input-icon" />

            <input
              type="text"
              value={confirmationCode}
              onChange={handleChange}
              placeholder="Confirmation code"
              inputMode="numeric"
              maxLength={6}
              autoComplete="one-time-code"
              required
            />

          </div>

          <button
            type="submit"
            className="main-continue-btn"
          >
            Continue
          </button>

        </form>

        <div className="bottom-actions">

          <button
            type="button"
            className="wide-outline-btn"
            onClick={onResend}
          >
            I didn't get the code
          </button>

          <button
            type="button"
            className="simple-link-btn"
            onClick={onLogin}
          >
            I already have an account
          </button>

        </div>

      </div>

    </div>
  );
};

export default Otpverification;