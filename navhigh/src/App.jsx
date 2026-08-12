import { useState } from "react";
import SplashScreen from "./pages/SplashScreen/SplashScreen";
import Home from "./pages/Home/Home";
import Login from "./pages/Login/Login";
import SignUp from "./pages/SignUp/SignUp";
import Otpverification from "./pages/Otpverification/Otpverification";
import ResendCodeModal from "./components/ResendCodeModal/ResendCodeModal";
import EmailModal from "./components/EmailModal/EmailModal";
import FindAccountModal from "./components/FindAccountModal/FindAccountModal";
import CaptchaModal from "./components/CaptchaModal/CaptchaModal";
import EmailSentModal from "./components/EmailSentModal/EmailSentModal";
import FollowSuggestionsPage from "./components/FollowSuggestions/FollowSuggestions";

function App() {
  // Splash Screen
  const [showSplash, setShowSplash] = useState(true);

  // Navigation: "login" | "signup" | "otp" | "resend-code" | "email-modal" | "follow-suggestions" | "home"
  const [currentView, setCurrentView] = useState("login");

  // User Email
  const [userEmail, setUserEmail] = useState("poorna6620006@gmail.com");

  // Overlay Modals
  const [isFindAccountOpen, setIsFindAccountOpen] = useState(false);
  const [isCaptchaOpen, setIsCaptchaOpen] = useState(false);
  const [isEmailSentOpen, setIsEmailSentOpen] = useState(false);

  // ===========================
  // Handlers
  // ===========================

  const handleResendCode = () => {
    alert("A new OTP has been sent.");
    setCurrentView("otp");
  };

  const handleChangeEmail = () => {
    setCurrentView("email-modal");
  };

  const handleEmailSubmit = (newEmail) => {
    setUserEmail(newEmail);
    setCurrentView("signup");
  };

  const handleFindAccountSubmit = (identifier) => {
    setUserEmail(identifier);
    setIsFindAccountOpen(false);
    setIsEmailSentOpen(true);
  };

  const handleEmailSentOk = () => {
    setIsEmailSentOpen(false);
    setCurrentView("otp");
  };

  const handleCaptchaSuccess = () => {
    setIsCaptchaOpen(false);
    // Navigate to Follow Suggestions after CAPTCHA verification
    setCurrentView("follow-suggestions");
  };

  const handleFollowComplete = () => {
    // Navigate to Home after following accounts
    setCurrentView("home");
  };

  // ===========================
  // Splash Screen
  // ===========================

  if (showSplash) {
    return (
      <SplashScreen
        onFinish={() => {
          setShowSplash(false);
        }}
      />
    );
  }

  // ===========================
  // Main Application
  // ===========================

  return (
    <div
      className="app-container"
      style={{
        position: "relative",
        minHeight: "100vh",
        background: "#030611",
      }}
    >
      {/* Login */}
      {currentView === "login" && (
        <Login
          onLoginSuccess={() => setCurrentView("home")}
          onNavigateToSignUp={() => setCurrentView("signup")}
          onForgotPassword={() => setIsFindAccountOpen(true)}
        />
      )}

      {/* Sign Up */}
      {currentView === "signup" && (
        <SignUp
          onBack={() => setCurrentView("login")}
          onNavigateToLogin={() => setCurrentView("login")}
          onSubmitSuccess={(formData) => {
            setUserEmail(formData.email);
            setCurrentView("otp");
          }}
        />
      )}

      {/* OTP */}
      {currentView === "otp" && (
        <Otpverification
          email={userEmail}
          onBack={() => setCurrentView("signup")}
          onContinue={() => setIsCaptchaOpen(true)}
          onLogin={() => setCurrentView("login")}
          onResend={() => setCurrentView("resend-code")}
        />
      )}

      {/* Resend Code */}
      {currentView === "resend-code" && (
        <ResendCodeModal
          onClose={() => setCurrentView("otp")}
          onResend={handleResendCode}
          onChangeEmail={handleChangeEmail}
        />
      )}

      {/* Email Modal */}
      {currentView === "email-modal" && (
        <EmailModal
          onBack={() => setCurrentView("resend-code")}
          onClose={() => setCurrentView("otp")}
          onCancel={() => setCurrentView("resend-code")}
          onAdd={handleEmailSubmit}
        />
      )}

      {/* Follow Suggestions Page */}
      {currentView === "follow-suggestions" && (
        <FollowSuggestionsPage onComplete={handleFollowComplete} />
      )}

      {/* Home */}
      {currentView === "home" && (
        <Home onLogout={() => setCurrentView("login")} />
      )}

      {/* Find Account Modal */}
      <FindAccountModal
        isOpen={isFindAccountOpen}
        onClose={() => setIsFindAccountOpen(false)}
        onBack={() => setIsFindAccountOpen(false)}
        onSubmit={handleFindAccountSubmit}
      />

      {/* Email Sent Modal */}
      <EmailSentModal
        isOpen={isEmailSentOpen}
        email={userEmail}
        onClose={() => setIsEmailSentOpen(false)}
        onOk={handleEmailSentOk}
      />

      {/* Captcha Modal */}
      <CaptchaModal
        isOpen={isCaptchaOpen}
        onClose={() => setIsCaptchaOpen(false)}
        onNext={handleCaptchaSuccess}
      />
    </div>
  );
}

export default App;