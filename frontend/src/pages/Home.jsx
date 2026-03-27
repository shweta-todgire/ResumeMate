import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import logo from "../assets/logo.png";
import { FaBars, FaFileAlt, FaTools, FaRobot, FaStar, FaShieldAlt } from "react-icons/fa";
import { motion } from "framer-motion";

export default function Home() {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [user, setUser] = useState({ username: "User" });

  const [feedbackText, setFeedbackText] = useState("");
  const [rating, setRating] = useState(0);
  const [allFeedbacks, setAllFeedbacks] = useState([]);
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    if (!storedUser) navigate("/login");
    else setUser(storedUser);

    fetch("http://localhost:5000/api/feedback")
      .then((res) => res.json())
      .then((data) => setAllFeedbacks(data));
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  const submitFeedback = async () => {
    if (!feedbackText.trim() || rating === 0) return;

    const res = await fetch("http://localhost:5000/api/feedback", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        username: user.username,
        feedback: feedbackText,
        rating,
      }),
    });

    const data = await res.json();
    setFeedbackText("");
    setRating(0);
    setAllFeedbacks([data.data, ...allFeedbacks]);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) =>
        allFeedbacks.length > 0 ? (prev + 1) % allFeedbacks.length : 0
      );
    }, 4000);

    return () => clearInterval(interval);
  }, [allFeedbacks]);

  return (
    <div className="min-h-screen bg-[#050B1E] text-white">

      {/* ========================== HEADER ========================== */}
      <header className="flex justify-between items-center px-8 py-4 bg-[#0B1635] shadow-lg">
        <img src={logo} alt="ResumeMate" className="h-10" />

        <div className="flex items-center gap-4 relative">
          <button
            onClick={() => navigate("/build-resume")}
            className="px-4 py-2 text-sm rounded-lg bg-blue-600 hover:bg-blue-700 transition shadow"
          >
            + New Resume
          </button>

          <button
            onClick={() => navigate("/ats-checker")}
            className="px-4 py-2 text-sm rounded-lg bg-indigo-600 hover:bg-indigo-700 transition shadow"
          >
            ATS Checker
          </button>

          <button onClick={() => setMenuOpen(!menuOpen)}>
            <FaBars size={22} />
          </button>

          {menuOpen && (
            <div className="absolute right-0 top-12 w-48 bg-[#0F1F4A] border border-blue-900 rounded-lg shadow-xl z-50">
              <button
                onClick={() => navigate("/privacy-security")}
                className="w-full text-left px-4 py-2 hover:bg-blue-900/40"
              >
                Privacy & Security
              </button>

              <button
                onClick={() => navigate("/about")}
                className="w-full text-left px-4 py-2 hover:bg-blue-900/40"
              >
                About
              </button>

              <button
                onClick={handleLogout}
                className="w-full text-left px-4 py-2 text-red-400 hover:bg-red-600/20"
              >
                Logout
              </button>
            </div>
          )}
        </div>
      </header>

      {/* ========================== HERO ========================== */}
      <div className="px-8 mt-10 text-center">
        <h1 className="text-4xl font-bold">Welcome, {user.username} 👋</h1>
        <p className="text-blue-300/70 mt-2 text-lg">
          Build ATS-Ready Resumes with AI Precision
        </p>
      </div>

      {/* ========================== FEATURE CARDS ========================== */}
      <section className="px-8 mt-16 flex justify-center">
        <div className="flex gap-4 max-w-5xl">

          {/* CARD 1 */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-[#0A1A3A] p-5 w-64 rounded-xl shadow-lg border border-blue-900 text-center"
          >
            <FaFileAlt size={35} className="text-blue-400 mx-auto mb-3" />
            <h3 className="text-lg font-semibold mb-1">Smart Resume Builder</h3>
            <p className="text-gray-300 text-sm">
              Create polished resumes instantly using AI-powered templates.
            </p>
          </motion.div>

          {/* CARD 2 */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-[#0A1A3A] p-5 w-64 rounded-xl shadow-lg border border-blue-900 text-center"
          >
            <FaTools size={35} className="text-blue-400 mx-auto mb-3" />
            <h3 className="text-lg font-semibold mb-1">ATS Optimization</h3>
            <p className="text-gray-300 text-sm">
              Scan your resume for ATS score and improve it instantly.
            </p>
          </motion.div>

          {/* CARD 3 */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-[#0A1A3A] p-5 w-64 rounded-xl shadow-lg border border-blue-900 text-center"
          >
            <FaRobot size={35} className="text-blue-400 mx-auto mb-3" />
            <h3 className="text-lg font-semibold mb-1">AI Enhancements</h3>
            <p className="text-gray-300 text-sm">
              Rewrite and improve your resume using AI suggestions.
            </p>
          </motion.div>

        </div>
      </section>

      {/* ========================== FEEDBACK FORM ========================== */}
      <section className="px-8 mt-20">
        <h2 className="text-2xl font-bold text-blue-300 mb-6 text-center">
          Give Feedback
        </h2>

        <div className="max-w-xl mx-auto bg-[#0B1E4A] p-5 rounded-xl shadow-lg mb-10 border border-blue-900">

          <h3 className="text-lg text-blue-200 mb-2 text-center">
            Rate & Review
          </h3>

          {/* STARS */}
          <div className="flex justify-center mb-3">
            {[1, 2, 3, 4, 5].map((star) => (
              <span
                key={star}
                onClick={() => setRating(star)}
                className={`text-3xl cursor-pointer transition ${
                  rating >= star ? "text-yellow-400" : "text-gray-500"
                }`}
              >
                ★
              </span>
            ))}
          </div>

          <textarea
            value={feedbackText}
            onChange={(e) => setFeedbackText(e.target.value)}
            className="w-full bg-[#081333] p-3 rounded-lg outline-none text-white"
            rows="2"
            placeholder="Write your feedback..."
          ></textarea>

          <button
            onClick={submitFeedback}
            className="mt-3 px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg w-full"
          >
            Submit
          </button>
        </div>

        {/* FEEDBACK SLIDESHOW */}
        <h3 className="text-xl font-bold text-blue-300 mb-4 text-center">
          What Others Say
        </h3>

        <div className="max-w-sm mx-auto overflow-hidden relative">
          {allFeedbacks.length > 0 && (
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0, x: 80 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -80 }}
              transition={{ duration: 0.5 }}
              className="bg-white text-black p-6 rounded-xl shadow-lg w-full text-center"
            >
              {/* Rating Stars */}
              <div className="mb-3">
                {[1, 2, 3, 4, 5].map((star) => (
                  <span
                    key={star}
                    className={`text-2xl ${
                      star <= allFeedbacks[currentSlide]?.rating
                        ? "text-yellow-500"
                        : "text-gray-400"
                    }`}
                  >
                    ★
                  </span>
                ))}
              </div>

              <p className="italic text-gray-900 text-lg">
                “{allFeedbacks[currentSlide]?.feedback}”
              </p>

              <p className="mt-3 text-gray-700 font-semibold">
                — {allFeedbacks[currentSlide]?.username}
              </p>
            </motion.div>
          )}

          {/* Slide Dots */}
          <div className="flex justify-center mt-4 gap-2">
            {allFeedbacks.map((_, i) => (
              <div
                key={i}
                onClick={() => setCurrentSlide(i)}
                className={`h-2 w-2 rounded-full cursor-pointer transition ${
                  i === currentSlide ? "bg-white" : "bg-gray-500"
                }`}
              ></div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================== PROFESSIONAL FOOTER ========================== */}
      <footer className="mt-20 py-12 bg-[#0B1635] text-blue-200">

        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 px-8">

          {/* Column 1 */}
          <div>
            <img src={logo} className="h-10" alt="logo" />
            <p className="mt-3 text-sm">
              ResumeMate helps you build modern, ATS-ready resumes powered by AI.
            </p>
          </div>

          {/* Column 2 */}
          <div>
            <h4 className="font-semibold mb-3 text-white">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li className="hover:text-white cursor-pointer" onClick={() => navigate("/build-resume")}>Build Resume</li>
              <li className="hover:text-white cursor-pointer" onClick={() => navigate("/ats-checker")}>ATS Checker</li>
              <li className="hover:text-white cursor-pointer" onClick={() => navigate("/privacy-security")}>Privacy & Security</li>
              <li className="hover:text-white cursor-pointer" onClick={() => navigate("/about")}>About</li>
            </ul>
          </div>

          {/* Column 3 */}
          <div>
            <h4 className="font-semibold mb-3 text-white">Security</h4>
            <p className="text-sm flex items-center gap-2">
              <FaShieldAlt /> Your data is encrypted and never shared.
            </p>
          </div>
        </div>

        <p className="text-center text-sm mt-10">
          © {new Date().getFullYear()} ResumeMate. Built with ❤️ to help careers grow.
        </p>
      </footer>
    </div>
  );
}