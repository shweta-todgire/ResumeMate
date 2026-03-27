import { Link } from "react-router-dom";
import { FaFileAlt, FaChartLine, FaLightbulb } from "react-icons/fa";
import heroImage from "../assets/resume-illustration.png";
import logo from "../assets/logo.png";

export default function Landing() {
  const handleLearnMore = () => {
    const aboutSection = document.getElementById("about");
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#040B1E] via-[#071A38] to-[#020817] text-white">

      {/* ================= NAVBAR ================= */}
      <nav className="flex items-center justify-between px-10 py-5 bg-[#020817]/70 backdrop-blur-md">
        <img src={logo} alt="Logo" className="h-12 w-auto" />

        <div className="flex items-center gap-6">
          <Link to="/login" className="text-gray-300 hover:text-white">
            Login
          </Link>
          <Link
            to="/signup"
            className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg font-medium"
          >
            Sign Up
          </Link>
        </div>
      </nav>

      {/* ================= HERO ================= */}
      <section className="max-w-7xl mx-auto px-10 py-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* LEFT */}
          <div>
            <h1 className="text-4xl lg:text-5xl font-bold leading-tight">
              AI-Powered{" "}
              <span className="text-blue-400">Resume Builder</span> & <br />
              ATS Evaluation System
            </h1>

            <p className="text-gray-300 mt-6 text-lg">
              Build professional resumes, analyze ATS scores, and improve your
              chances of getting hired — powered by AI.
            </p>

            <div className="mt-8 flex gap-4">
              <Link
                to="/signup"
                className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg font-semibold"
              >
                Get Started
              </Link>

              <button
                onClick={handleLearnMore}
                className="border border-blue-400 px-6 py-3 rounded-lg hover:bg-blue-500/10"
              >
                Learn More
              </button>
            </div>
          </div>

          {/* RIGHT */}
          <div className="flex justify-center lg:justify-end">
            <img
              src={heroImage}
              alt="Resume Illustration"
              className="w-[360px] lg:w-[460px] rounded-xl shadow-[0_0_60px_rgba(59,130,246,0.45)]"
            />
          </div>
        </div>
      </section>

      {/* ================= FEATURES ================= */}
      <section className="max-w-7xl mx-auto px-10 pb-24">
        <div className="grid md:grid-cols-3 gap-10">

          <Feature
            icon={<FaFileAlt size={34} />}
            title="Build Professional Resumes"
            desc="Create ATS-friendly resumes with modern templates."
          />

          <Feature
            icon={<FaChartLine size={34} />}
            title="Get AI ATS Score"
            desc="Analyze keyword match, formatting, and structure."
          />

          <Feature
            icon={<FaLightbulb size={34} />}
            title="Optimize for Jobs"
            desc="Improve resume content based on job descriptions."
          />
        </div>
      </section>

      {/* ================= ABOUT ================= */}
      <section
        id="about"
        className="max-w-6xl mx-auto px-10 py-28 text-center"
      >
        <h2 className="text-3xl lg:text-4xl font-bold mb-8">
          About <span className="text-blue-400">ResumeMate</span>
        </h2>

        <p className="text-gray-300 text-lg leading-relaxed max-w-4xl mx-auto"> 
          ResumeMate is an AI-powered resume building and ATS evaluation platform designed to help job seekers create professional, 
          high-impact resumes that stand out in today’s competitive hiring landscape. With the widespread use of Applicant Tracking Systems (ATS),
           many resumes are rejected before reaching recruiters — ResumeMate solves this problem using intelligent analysis and automation. 
        </p> 
        <p className="text-gray-300 text-lg leading-relaxed max-w-4xl mx-auto mt-6"> 
          The platform enables users to build ATS-friendly resumes using modern templates while providing real-time feedback on structure, 
          keyword relevance, and formatting. By comparing resumes against job descriptions, ResumeMate generates an ATS compatibility score 
          and provides actionable insights to improve resume performance. 
        </p> 
        <p className="text-gray-300 text-lg leading-relaxed max-w-4xl mx-auto mt-6"> 
          ResumeMate is ideal for students, fresh graduates, and professionals who want to improve their resumes without relying on complex tools 
          or expensive services. Whether applying for a first job or advancing a career, ResumeMate ensures your resume represents you effectively. 
        </p>

        <div className="mt-14 grid md:grid-cols-3 gap-8 text-left">
          <AboutCard
            title="AI-Driven Resume Analysis"
            desc="Analyzes resumes for ATS compatibility, keyword relevance, and formatting quality."
          />
          <AboutCard
            title="ATS Score & Smart Insights"
            desc="Generates an ATS score with personalized improvement suggestions."
          />
          <AboutCard
            title="Simple & User-Friendly"
            desc="Clean and intuitive interface designed for ease of use."
          />
        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="text-center text-gray-400 py-6 text-sm bg-[#020817]/80">
        © 2026 ResumeMate · Powered by AI
      </footer>
    </div>
  );
}

/* ================= FEATURE CARD ================= */
function Feature({ icon, title, desc }) {
  return (
    <div className="
      bg-[#050F2E]/80
      rounded-2xl
      p-8
      text-center
      border border-blue-500/40
      shadow-[0_0_30px_rgba(59,130,246,0.35)]
      hover:shadow-[0_0_55px_rgba(59,130,246,0.8)]
      transition-all duration-300
    ">
      <div className="
        mx-auto mb-6
        w-16 h-16
        flex items-center justify-center
        rounded-full
        bg-blue-500/20
        border border-blue-400/60
        text-blue-400
      ">
        {icon}
      </div>

      <h3 className="text-xl font-semibold text-blue-400 mb-3">
        {title}
      </h3>

      <p className="text-gray-300 text-sm leading-relaxed">
        {desc}
      </p>
    </div>
  );
}

/* ================= ABOUT CARD ================= */
function AboutCard({ title, desc }) {
  return (
    <div className="bg-[#050F2E]/80 p-6 rounded-xl border border-blue-500/30">
      <h4 className="text-blue-400 font-semibold text-lg mb-2">
        {title}
      </h4>
      <p className="text-gray-300 text-sm">
        {desc}
      </p>
    </div>
  );
}
