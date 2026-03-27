import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Landing from "./pages/Landing";
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import Home from "./pages/Home";
import ResetPassword from "./pages/ResetPassword";
import NewResume from "./pages/NewResume";
import ATSChecker from "./pages/ATSChecker";

// NEW PAGE YOU WILL CREATE
import ResumeTemplateChooser from "./pages/ResumeTemplateChooser";

// YOUR EXISTING PAGE
import ResumePreview from "./pages/ResumePreview";

import PrivacySecurity from "./pages/PrivacySecurity";
import About from "./pages/About";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Public Routes */}
        <Route path="/" element={<Landing />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/reset-password/:token" element={<ResetPassword />} />

        {/* Resume Builder */}
        <Route path="/home" element={<Home />} />
        <Route path="/build-resume" element={<NewResume />} />
        <Route path="/ats-checker" element={<ATSChecker />} />

        {/* Choose Template Page */}
        <Route path="/choose-template" element={<ResumeTemplateChooser />} />

        {/* Your existing resume preview page */}
        <Route path="/resume-preview" element={<ResumePreview />} />

        {/* Privacy & Security */}
        <Route path="/privacy-security" element={<PrivacySecurity />} />

        {/* About */}
        <Route path="/about" element={<About />} />

        {/* Redirect unknown */}
        <Route path="*" element={<Navigate to="/" replace />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;