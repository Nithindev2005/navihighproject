import React, { useState } from "react";
import {
  FiMail,
  FiLock,
  FiEye,
  FiUser,
  FiHelpCircle,
} from "react-icons/fi";
import "./SignUp.css";

const SignUp = ({
  onBack,
  onNavigateToLogin,
  onSubmitSuccess,
}) => {
  const [showPassword, setShowPassword] = useState(false);

  // Form states
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [username, setUsername] = useState("");

  // Birthday states
  const [birthMonth, setBirthMonth] = useState("");
  const [birthDay, setBirthDay] = useState("");
  const [birthYear, setBirthYear] = useState("");

  // ==========================================
  // FORM SUBMIT
  // ==========================================

  const handleFormSubmit = (e) => {
    e.preventDefault();

    // THIS IS WHERE onSubmitSuccess GOES
    if (onSubmitSuccess) {
      onSubmitSuccess({
        email,
        password,
        fullName,
        username,
        birthMonth,
        birthDay,
        birthYear,
      });
    }
  };

  // ==========================================
  // MONTHS
  // ==========================================

  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  // ==========================================
  // DAYS
  // ==========================================

  const days = Array.from(
    { length: 31 },
    (_, i) => i + 1
  );

  // ==========================================
  // YEARS
  // ==========================================

  const currentYear = new Date().getFullYear();

  const years = Array.from(
    { length: currentYear - 1920 + 1 },
    (_, i) => currentYear - i
  );

  // ==========================================
  // JSX
  // ==========================================

  return (
    <div className="signup-page">

      {/* Logo */}
      <div className="logo-container">
        <div className="logo-placeholder">
          <span className="logo-m">M</span>
          <span className="logo-arrow">↗</span>
        </div>

        <h1 className="brand-name">
          Nav<span>High</span>
        </h1>
      </div>

      {/* Heading */}
      <h2 className="signup-heading">
        Get started on <span>NavHigh</span>
      </h2>

      <p className="signup-subheading">
        Sign up to share your voice and reach new heights.
      </p>

      {/* Form */}
      <form
        className="signup-form"
        onSubmit={handleFormSubmit}
      >

        {/* Email */}
        <div className="input-group">
          <FiMail className="input-icon" />

          <input
            type="email"
            placeholder="Mobile number or email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        {/* Password */}
        <div className="input-group">
          <FiLock className="input-icon" />

          <input
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button
            type="button"
            className="toggle-password"
            onClick={() =>
              setShowPassword(!showPassword)
            }
            aria-label={
              showPassword
                ? "Hide password"
                : "Show password"
            }
          >
            <FiEye />
          </button>
        </div>

        {/* Birthday */}
        <div className="birthday-section">

          <label className="birthday-label">
            Birthday

            <FiHelpCircle
              className="help-icon"
              size={14}
            />
          </label>

          <div className="birthday-dropdowns">

            {/* Month */}
            <select
              value={birthMonth}
              onChange={(e) =>
                setBirthMonth(e.target.value)
              }
              required
            >
              <option value="" disabled>
                Month
              </option>

              {months.map((month, index) => (
                <option
                  key={month}
                  value={index + 1}
                >
                  {month}
                </option>
              ))}
            </select>

            {/* Day */}
            <select
              value={birthDay}
              onChange={(e) =>
                setBirthDay(e.target.value)
              }
              required
            >
              <option value="" disabled>
                Day
              </option>

              {days.map((day) => (
                <option
                  key={day}
                  value={day}
                >
                  {day}
                </option>
              ))}
            </select>

            {/* Year */}
            <select
              value={birthYear}
              onChange={(e) =>
                setBirthYear(e.target.value)
              }
              required
            >
              <option value="" disabled>
                Year
              </option>

              {years.map((year) => (
                <option
                  key={year}
                  value={year}
                >
                  {year}
                </option>
              ))}
            </select>

          </div>
        </div>

        {/* Full Name */}
        <div className="input-group">
          <FiUser className="input-icon" />

          <input
            type="text"
            placeholder="Full name"
            value={fullName}
            onChange={(e) =>
              setFullName(e.target.value)
            }
            required
          />
        </div>

        {/* Username */}
        <div className="input-group">
          <FiUser className="input-icon" />

          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) =>
              setUsername(e.target.value)
            }
            required
          />
        </div>

        {/* Legal Text */}
        <div className="legal-text">

          <p>
            People who use our service may have
            uploaded your contact information to
            NavHigh.{" "}
            <a href="#learn">
              Learn more
            </a>
            .
          </p>

          <p>
            By tapping Submit, you agree to create
            an account and to NavHigh's{" "}
            <a href="#terms">
              Terms
            </a>
            ,{" "}
            <a href="#privacy">
              Privacy Policy
            </a>{" "}
            and{" "}
            <a href="#cookies">
              Cookies Policy
            </a>
            .
          </p>

        </div>

        {/* Submit */}
        <button
          type="submit"
          className="submit-btn"
        >
          Submit
        </button>

        {/* Login */}
        <button
          type="button"
          className="login-redirect-btn"
          onClick={onNavigateToLogin}
        >
          I already have an account
        </button>

      </form>
    </div>
  );
};

export default SignUp;