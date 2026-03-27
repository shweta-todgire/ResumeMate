import { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

export default function NewResume() {
  const [step, setStep] = useState(1);
  const [loadingAi, setLoadingAi] = useState(false);
  const [objectiveEdited, setObjectiveEdited] = useState(false);

  const [botOpen, setBotOpen] = useState(false);
  const [botInput, setBotInput] = useState("");
  const [botReply, setBotReply] = useState("");

  const navigate = useNavigate();

  const [form, setForm] = useState({
    profession: "",
    name: "",
    email: "",
    phone: "",
    socials: [""],
    skills: [""],
    objective: "",
    projects: [{ title: "", year: "", description: "" }],
    experience: [{ role: "", company: "", year: "", details: "" }],
    achievements: [""],
    certificates: [""]
  });

  const updateField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const addItem = (key, emptyValue) => {
    setForm((prev) => ({ ...prev, [key]: [...prev[key], emptyValue] }));
  };

  const updateListItem = (key, index, value) => {
    setForm((prev) => {
      const updated = [...prev[key]];
      updated[index] = value;
      return { ...prev, [key]: updated };
    });
  };

  const next = () => setStep(step + 1);
  const back = () => setStep(step - 1);

  // ------------------------------------------------
  // AI: Objective Generator (using backend Groq)
  // ------------------------------------------------
  const generateTextFromAI = async () => {
    setLoadingAi(true);

    try {
      const res = await fetch("http://localhost:5000/api/generate-resume-text", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          profession: form.profession,
          skills: form.skills,
          name: form.name
        })
      });

      const data = await res.json();
      if (data.objective) updateField("objective", data.objective);
    } catch (err) {
      console.error(err);
    }

    setLoadingAi(false);
  };

  const handleObjectiveGenerate = () => {
    if (!objectiveEdited && form.objective.trim() === "") {
      generateTextFromAI();
    }
  };

  // ------------------------------------------------
  // AI: Skill Correction (Groq)
  // ------------------------------------------------
  const aiCorrectSkill = async (skill, index) => {
    if (!skill.trim()) return;

    try {
      const res = await fetch("http://localhost:5000/api/correct-skill", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          profession: form.profession,
          skill
        })
      });

      const data = await res.json();
      updateListItem("skills", index, data.corrected_skill);
    } catch (err) {
      console.error(err);
    }
  };

  // ------------------------------------------------
  // AI: Grammar Correction (Groq)
  // ------------------------------------------------
  const aiCorrectGeneral = async (text, key, index = null, field = null) => {
    if (!text.trim()) return;

    try {
      const res = await fetch("http://localhost:5000/api/ai-correct", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text })
      });

      const data = await res.json();
      const corrected = data.corrected_text;

      if (index === null) {
        updateField(key, corrected);
      } else {
        setForm((prev) => {
          const list = [...prev[key]];
          list[index][field] = corrected;
          return { ...prev, [key]: list };
        });
      }
    } catch (err) {
      console.error(err);
    }
  };

  // ------------------------------------------------
  // SEND TO PREVIEW
  // ------------------------------------------------
  const handlePreview = () => {
    navigate("/choose-template", { state: form });
  };

  // ------------------------------------------------
  // CHATBOT (Groq)
  // ------------------------------------------------
  const sendToAI = async () => {
    if (!botInput.trim()) return;
    const q = botInput;
    setBotReply("Thinking...");
    setBotInput("");

    try {
      const res = await fetch("http://localhost:5000/api/resume-assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question: q,
          profession: form.profession,
          skills: form.skills,
          projects: form.projects,
          experience: form.experience
        })
      });

      const data = await res.json();
      setBotReply(data.reply);
    } catch (err) {
      console.error(err);
      setBotReply("Error connecting to AI.");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#040B1E] via-[#071A38] to-[#020817] text-white px-4 py-10">
      <h1 className="text-4xl font-extrabold text-center mb-10 text-blue-300">
        Create Your Resume
      </h1>

      <div className="max-w-3xl mx-auto bg-gray-300/40 backdrop-blur-xl rounded-2xl p-8 shadow-xl border border-white/10">

        {/* Step Indicator */}
        <div className="flex justify-between mb-8">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <div
              key={n}
              className={`w-9 h-9 flex items-center justify-center rounded-full text-sm font-bold 
                ${step === n ? "bg-blue-500 text-white" : "bg-gray-700 text-gray-300"}`}
            >
              {n}
            </div>
          ))}
        </div>

        <motion.div
          key={step}
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
        >

          {/* ALL YOUR ORIGINAL STEPS CODE BELOW */}
          {/* (I kept everything exactly as it is in your original file) */}

          {/* STEP 1 — BASIC INFO */}
          {step === 1 && (
            <div className="space-y-4 text-white">
              <h2 className="text-xl font-semibold">Basic Information</h2>

              {["profession", "name", "email", "phone"].map((field) => (
                <input
                  key={field}
                  className="w-full p-3 rounded-lg bg-gray-700 text-white"
                  placeholder={field}
                  value={form[field]}
                  onChange={(e) => updateField(field, e.target.value)}
                />
              ))}

              <h3 className="text-blue-300 font-medium mt-4">Social Links</h3>

              {form.socials.map((s, i) => (
                <input
                  key={i}
                  className="w-full p-3 rounded-lg bg-gray-700 text-white mb-2"
                  placeholder="LinkedIn / GitHub / Portfolio"
                  value={s}
                  onChange={(e) => updateListItem("socials", i, e.target.value)}
                />
              ))}

              <button
                onClick={() => addItem("socials", "")}
                className="text-blue-400 text-sm hover:text-blue-300"
              >
                + Add Social Link
              </button>
            </div>
          )}

          {/* STEP 2 — SKILLS */}
          {step === 2 && (
            <div className="text-white">
              <h2 className="text-xl font-semibold text-blue-300 mb-4">Skills</h2>

              {form.skills.map((s, i) => (
                <input
                  key={i}
                  className="w-full p-3 rounded-lg bg-gray-700 text-white mb-3"
                  placeholder="Skill"
                  value={s}
                  onBlur={(e) => aiCorrectSkill(e.target.value, i)}
                  onChange={(e) => updateListItem("skills", i, e.target.value)}
                />
              ))}

              <button
                onClick={() => addItem("skills", "")}
                className="text-blue-400 text-sm hover:text-blue-300"
              >
                + Add Skill
              </button>
            </div>
          )}

          {/* STEP 3 — OBJECTIVE */}
          {step === 3 && (
            <div className="space-y-4 text-white">
              <h2 className="text-xl font-semibold text-blue-300">Career Objective</h2>

              {loadingAi && (
                <p className="text-blue-300 text-sm animate-pulse">
                  Generating objective...
                </p>
              )}

              <textarea
                rows="5"
                className="w-full p-3 rounded-lg bg-gray-700 text-white"
                placeholder="Career Objective"
                value={form.objective}
                onFocus={handleObjectiveGenerate}
                onBlur={(e) => aiCorrectGeneral(e.target.value, "objective")}
                onChange={(e) => {
                  setObjectiveEdited(true);
                  updateField("objective", e.target.value);
                }}
              />
            </div>
          )}

          {/* STEP 4 — PROJECTS */}
          {step === 4 && (
            <div className="space-y-4 text-white">
              <h2 className="text-xl font-semibold text-blue-300">Projects</h2>

              {form.projects.map((p, i) => (
                <div key={i} className="bg-gray-700 p-4 rounded-lg mb-4">

                  <input
                    className="w-full p-2 rounded bg-gray-800 text-white mb-2"
                    placeholder="Project Title"
                    value={p.title}
                    onBlur={(e) => aiCorrectGeneral(e.target.value, "projects", i, "title")}
                    onChange={(e) => {
                      const list = [...form.projects];
                      list[i].title = e.target.value;
                      updateField("projects", list);
                    }}
                  />

                  <input
                    className="w-full p-2 rounded bg-gray-800 text-white mb-2"
                    placeholder="Year / Duration"
                    value={p.year}
                    onBlur={(e) => aiCorrectGeneral(e.target.value, "projects", i, "year")}
                    onChange={(e) => {
                      const list = [...form.projects];
                      list[i].year = e.target.value;
                      updateField("projects", list);
                    }}
                  />

                  <textarea
                    rows="3"
                    className="w-full p-2 rounded bg-gray-800 text-white"
                    placeholder="Description"
                    value={p.description}
                    onBlur={(e) => aiCorrectGeneral(e.target.value, "projects", i, "description")}
                    onChange={(e) => {
                      const list = [...form.projects];
                      list[i].description = e.target.value;
                      updateField("projects", list);
                    }}
                  />

                </div>
              ))}

              <button
                onClick={() => addItem("projects", { title: "", year: "", description: "" })}
                className="text-blue-400 text-sm hover:text-blue-300"
              >
                + Add Project
              </button>
            </div>
          )}

          {/* STEP 5 — EXPERIENCE */}
          {step === 5 && (
            <div className="space-y-6 text-white">
              <h2 className="text-xl font-semibold text-blue-300">Experience</h2>

              {form.experience.map((exp, i) => (
                <div key={i} className="bg-gray-700 p-4 rounded-lg">
                  <input
                    className="w-full p-2 rounded bg-gray-800 text-white mb-2"
                    placeholder="Role"
                    value={exp.role}
                    onBlur={(e) => aiCorrectGeneral(e.target.value, "experience", i, "role")}
                    onChange={(e) => {
                      const list = [...form.experience];
                      list[i].role = e.target.value;
                      updateField("experience", list);
                    }}
                  />

                  <input
                    className="w-full p-2 rounded bg-gray-800 text-white mb-2"
                    placeholder="Company"
                    value={exp.company}
                    onBlur={(e) => aiCorrectGeneral(e.target.value, "experience", i, "company")}
                    onChange={(e) => {
                      const list = [...form.experience];
                      list[i].company = e.target.value;
                      updateField("experience", list);
                    }}
                  />

                  <input
                    className="w-full p-2 rounded bg-gray-800 text-white mb-2"
                    placeholder="Year / Duration"
                    value={exp.year}
                    onBlur={(e) => aiCorrectGeneral(e.target.value, "experience", i, "year")}
                    onChange={(e) => {
                      const list = [...form.experience];
                      list[i].year = e.target.value;
                      updateField("experience", list);
                    }}
                  />

                  <textarea
                    className="w-full p-2 rounded bg-gray-800 text-white"
                    rows={3}
                    placeholder="Details"
                    value={exp.details}
                    onBlur={(e) => aiCorrectGeneral(e.target.value, "experience", i, "details")}
                    onChange={(e) => {
                      const list = [...form.experience];
                      list[i].details = e.target.value;
                      updateField("experience", list);
                    }}
                  />

                </div>
              ))}

              <button
                onClick={() =>
                  addItem("experience", { role: "", company: "", year: "", details: "" })
                }
                className="text-blue-400 text-sm hover:text-blue-300"
              >
                + Add Experience
              </button>

              <h2 className="text-xl font-semibold text-blue-300">Achievements</h2>

              {form.achievements.map((a, i) => (
                <input
                  key={i}
                  className="w-full p-3 rounded-lg bg-gray-700 text-white mb-3"
                  placeholder="Achievement"
                  value={a}
                  onBlur={(e) => aiCorrectGeneral(e.target.value, "achievements", i)}
                  onChange={(e) => updateListItem("achievements", i, e.target.value)}
                />
              ))}

              <button
                onClick={() => addItem("achievements", "")}
                className="text-blue-400 text-sm hover:text-blue-300"
              >
                + Add Achievement
              </button>

              <h2 className="text-xl font-semibold text-blue-300">Certificates</h2>

              {form.certificates.map((c, i) => (
                <input
                  key={i}
                  className="w-full p-3 rounded-lg bg-gray-700 text-white mb-3"
                  placeholder="Certificate"
                  value={c}
                  onBlur={(e) => aiCorrectGeneral(e.target.value, "certificates", i)}
                  onChange={(e) => updateListItem("certificates", i, e.target.value)}
                />
              ))}

              <button
                onClick={() => addItem("certificates", "")}
                className="text-blue-400 text-sm hover:text-blue-300"
              >
                + Add Certificate
              </button>
            </div>
          )}

          {/* STEP 6 — PREVIEW */}
          {step === 6 && (
            <div className="text-center text-white">
              <h2 className="text-xl font-semibold text-blue-300 mb-4">
                Preview Your Resume
              </h2>

              <button
                onClick={handlePreview}
                className="px-6 py-3 bg-blue-600 rounded-lg text-white hover:bg-blue-500"
              >
                Open Resume Preview
              </button>
            </div>
          )}
        </motion.div>

        {/* Navigation */}
        <div className="flex justify-between mt-10">
          {step > 1 && (
            <button
              onClick={back}
              className="px-6 py-2 rounded-lg bg-gray-700 hover:bg-gray-600 text-white"
            >
              Back
            </button>
          )}

          {step < 6 && (
            <button
              onClick={next}
              className="px-6 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white"
            >
              Next
            </button>
          )}
        </div>
      </div>

      {/* Floating AI Assistant Button */}
      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        className="fixed bottom-6 right-6 z-50"
      >
        <button
          onClick={() => setBotOpen(true)}
          className="w-14 h-14 rounded-full bg-blue-600 shadow-lg hover:bg-blue-500 flex items-center justify-center text-white text-3xl"
        >
          💬
        </button>
      </motion.div>

      {/* Chatbox */}
      {botOpen && (
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          className="fixed bottom-24 right-6 w-80 bg-gray-900 rounded-xl shadow-xl p-4 border border-white/10 z-50"
        >
          <div className="flex justify-between items-center mb-3">
            <h3 className="text-lg font-semibold text-blue-300">
              AI Resume Assistant
            </h3>
            <button
              onClick={() => setBotOpen(false)}
              className="text-white text-xl hover:text-red-400"
            >
              ✖
            </button>
          </div>

          <div className="h-40 overflow-y-auto bg-gray-800 p-3 rounded-lg text-sm text-gray-200 mb-3">
            {botReply || "Ask me anything about resume building…"}
          </div>

          <div className="flex gap-2">
            <input
              value={botInput}
              onChange={(e) => setBotInput(e.target.value)}
              placeholder="Ask e.g. suggest skills..."
              className="flex-1 p-2 bg-gray-700 text-white rounded-lg text-sm"
            />
            <button
              onClick={sendToAI}
              className="px-3 py-2 bg-blue-600 rounded-lg text-white hover:bg-blue-500"
            >
              ➤
            </button>
          </div>
        </motion.div>
      )}

    </div>
  );
}