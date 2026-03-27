import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

export default function ResumeTemplateChooser() {
  const navigate = useNavigate();
  const { state } = useLocation(); // contains the resume data

  const templates = ["default", "minimal", "professional", "modern"];
  const [selected, setSelected] = useState("default");

  const handleSelect = () => {
    navigate("/resume-preview", {
      state: {
        ...state,
        template: selected
      }
    });
  };

  return (
    <div className="min-h-screen bg-[#020817] text-white p-10">
      <h1 className="text-3xl font-bold text-center mb-10 text-blue-300">
        Choose Your Resume Template
      </h1>

      <div className="grid md:grid-cols-4 gap-6 max-w-5xl mx-auto">
        {templates.map((t) => (
          <div
            key={t}
            className={`p-5 rounded-xl cursor-pointer border transition 
              ${
                selected === t
                  ? "border-blue-500 bg-blue-900/30"
                  : "border-gray-600 bg-gray-800"
              } hover:border-blue-400`}
            onClick={() => setSelected(t)}
          >
            <h2 className="text-xl font-semibold capitalize mb-2">{t}</h2>
            <p className="text-sm text-gray-300">
              A clean {t} style layout for your resume.
            </p>
          </div>
        ))}
      </div>

      <div className="text-center mt-10">
        <button
          onClick={handleSelect}
          className="px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-lg"
        >
          Continue to Preview
        </button>
      </div>
    </div>
  );
}