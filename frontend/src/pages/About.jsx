import React from "react";
import { Link } from "react-router-dom";

const About = () => {
  return (
    <div className="min-h-screen bg-[#0A1A2F] text-white">

      {/* HERO */}
      <section className="bg-gradient-to-r from-[#0A1A2F] to-[#102b46] py-20 px-6 shadow-lg">
        <div className="max-w-5xl mx-auto text-center">

          <h1 className="text-3xl md:text-4xl font-extrabold mb-2 text-blue-400 drop-shadow-lg">
            About ResumeMate
          </h1>

          <p className="text-sm text-blue-200 tracking-wide mb-6">
            Smart. Fast. Professional.
          </p>

          <p className="text-lg md:text-xl text-gray-300 leading-relaxed max-w-3xl mx-auto">
            ResumeMate empowers job seekers with AI-generated resumes, ATS scoring,
            sleek templates, and a seamless editing experience — helping you stand out.
          </p>
        </div>
      </section>

      {/* MISSION */}
      <section className="py-16 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-blue-300 mb-4">Our Mission</h2>

          <p className="text-gray-300 text-lg leading-relaxed mb-6">
            Our mission is to revolutionize the way people create resumes. 
            We believe that crafting a professional resume should be simple, fast, and accessible —
            not a time-consuming challenge filled with formatting problems and outdated templates.
            <br /><br />
            ResumeMate was created to empower job seekers with modern tools that help them stand out.
            Whether you're a student writing your first resume, a seasoned professional,
            or someone exploring new industries, we help transform your experience into a strong story.
          </p>

          <p className="text-gray-300 text-lg leading-relaxed mb-6">
            By combining AI-driven insights, clean design principles, and real-time editing features,
            ResumeMate ensures your resume isn’t just a document — it’s a competitive advantage.
            Our goal is to give every individual the confidence and clarity to present their best selves.
          </p>

          <p className="text-gray-400 text-md italic">
            “Your resume is your first impression — we make it unforgettable.”
          </p>
        </div>
      </section>

      {/* CORE VALUES */}
      <section className="py-12 px-6 bg-[#0F2238] shadow-inner">
        <h2 className="text-3xl font-bold text-center text-blue-300 mb-12">
          Our Core Values
        </h2>

        {/* Horizontal Scroll Row */}
        <div className="max-w-6xl mx-auto flex gap-6 overflow-x-auto pb-4
                        scrollbar-thin scrollbar-thumb-blue-700 scrollbar-track-[#0A1A2F]">

          <div className="bg-[#102b46] border border-blue-700 p-6 rounded-xl shadow-lg min-w-[16rem] w-64 hover:scale-105 transition">
            <h3 className="text-xl font-bold text-blue-300 mb-2">Simplicity</h3>
            <p className="text-gray-300">
              We design every feature to be intuitive and user-friendly, ensuring effortless resume creation.
            </p>
          </div>

          <div className="bg-[#102b46] border border-blue-700 p-6 rounded-xl shadow-lg min-w-[16rem] w-64 hover:scale-105 transition">
            <h3 className="text-xl font-bold text-blue-300 mb-2">Innovation</h3>
            <p className="text-gray-300">
              Using AI and modern UI/UX, we continuously improve ResumeMate to stay ahead of hiring trends.
            </p>
          </div>

          <div className="bg-[#102b46] border border-blue-700 p-6 rounded-xl shadow-lg min-w-[16rem] w-64 hover:scale-105 transition">
            <h3 className="text-xl font-bold text-blue-300 mb-2">Security</h3>
            <p className="text-gray-300">
              Your data stays encrypted, private, and protected at every step — your privacy matters.
            </p>
          </div>

          <div className="bg-[#102b46] border border-blue-700 p-6 rounded-xl shadow-lg min-w-[16rem] w-64 hover:scale-105 transition">
            <h3 className="text-xl font-bold text-blue-300 mb-2">Reliability</h3>
            <p className="text-gray-300">
              ResumeMate is built to be fast, responsive, and available whenever you need it.
            </p>
          </div>

          <div className="bg-[#102b46] border border-blue-700 p-6 rounded-xl shadow-lg min-w-[16rem] w-64 hover:scale-105 transition">
            <h3 className="text-xl font-bold text-blue-300 mb-2">Empowerment</h3>
            <p className="text-gray-300">
              We aim to give people confidence by helping them present their skills professionally.
            </p>
          </div>

        </div>
      </section>

      {/* WHAT WE OFFER */}
      <section className="py-16 px-6">
        <h2 className="text-3xl font-bold text-center text-blue-300 mb-12">
          What We Offer
        </h2>

        <div className="max-w-6xl mx-auto flex gap-6 overflow-x-auto pb-4
                        scrollbar-thin scrollbar-thumb-blue-700 scrollbar-track-[#0A1A2F]">

          <div className="p-6 bg-[#102b46] rounded-xl shadow-lg border border-blue-700 min-w-[16rem] w-64 hover:scale-105 transition">
            <h3 className="text-xl font-semibold text-blue-300 mb-2">AI Resume Builder</h3>
            <p className="text-gray-300">Generate polished, tailored content instantly.</p>
          </div>

          <div className="p-6 bg-[#102b46] rounded-xl shadow-lg border border-blue-700 min-w-[16rem] w-64 hover:scale-105 transition">
            <h3 className="text-xl font-semibold text-blue-300 mb-2">ATS Score Analyzer</h3>
            <p className="text-gray-300">Optimize your resume to pass ATS filters.</p>
          </div>

          <div className="p-6 bg-[#102b46] rounded-xl shadow-lg border border-blue-700 min-w-[16rem] w-64 hover:scale-105 transition">
            <h3 className="text-xl font-semibold text-blue-300 mb-2">Templates Library</h3>
            <p className="text-gray-300">Choose from modern and professional designs.</p>
          </div>

          <div className="p-6 bg-[#102b46] rounded-xl shadow-lg border border-blue-700 min-w-[16rem] w-64 hover:scale-105 transition">
            <h3 className="text-xl font-semibold text-blue-300 mb-2">Live Editing</h3>
            <p className="text-gray-300">Edit with real-time instant preview.</p>
          </div>

          <div className="p-6 bg-[#102b46] rounded-xl shadow-lg border border-blue-700 min-w-[16rem] w-64 hover:scale-105 transition">
            <h3 className="text-xl font-semibold text-blue-300 mb-2">PDF Export</h3>
            <p className="text-gray-300">Download crisp, ATS-friendly resume PDFs.</p>
          </div>

          <div className="p-6 bg-[#102b46] rounded-xl shadow-lg border border-blue-700 min-w-[16rem] w-64 hover:scale-105 transition">
            <h3 className="text-xl font-semibold text-blue-300 mb-2">24/7 Support</h3>
            <p className="text-gray-300">We're here anytime you need help.</p>
          </div>

        </div>
      </section>

      {/* JOURNEY */}
      <section className="py-16 px-6 bg-[#0F2238]">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-blue-300 mb-4">Our Journey</h2>

          <p className="text-gray-300 text-lg leading-relaxed">
            ResumeMate started as a small tool designed to help friends and students struggling
            with resume formatting and ATS compatibility. As more people benefited from it,
            it evolved into a fully-fledged AI-powered resume building platform.
            <br /><br />
            Today, ResumeMate is trusted across industries, used by job seekers from over
            20+ fields, and continues to grow with new templates, AI features, and smarter
            optimization tools — built with one goal: helping you land the job you deserve.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-[#102b46] to-[#0A1A2F] text-center">
        <h2 className="text-3xl font-bold text-blue-300 mb-4">
          Build Your Resume Today
        </h2>

        <p className="text-lg text-gray-300 mb-8">
          Take the next step toward your dream career with a professional resume.
        </p>

        <Link
          to="/build-resume"
          className="px-8 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-semibold shadow-lg transition"
        >
          Create My Resume
        </Link>
      </section>

    </div>
  );
};

export default About;
