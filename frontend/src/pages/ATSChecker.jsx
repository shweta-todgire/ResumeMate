import { useCallback, useEffect, useRef, useState } from "react";
import {
  Upload, FileText, Shield, Type, Search, BookOpen,
  Lightbulb, AlertTriangle, CheckCircle2, ArrowUpCircle,
  ChevronRight, Target, Star, Briefcase, GraduationCap,
  Award, Check, X
} from "lucide-react";

/* ---------------------------------------------------
   API CALL
----------------------------------------------------*/
const analyzeResume = async (file, jobDescription, jobTitle) => {
  const formData = new FormData();
  formData.append("file", file);
  formData.append("job_description", jobDescription);
  formData.append("job_title", jobTitle);

  const response = await fetch("http://localhost:5000/api/analyze", {
    method: "POST",
    body: formData,
  });

  if (!response.ok) throw new Error("Failed");

  return await response.json();
};

/* ---------------------------------------------------
   ScoreCard
----------------------------------------------------*/
function ScoreCard({ label, score, size = 120, icon }) {
  const [animated, setAnimated] = useState(0);

  const getColor = (score) =>
    score >= 80 ? "#10b981" :
    score >= 60 ? "#3b82f6" :
    score >= 40 ? "#f59e0b" : "#ef4444";

  const getGrade = (score) =>
    score >= 90 ? "Excellent" :
    score >= 75 ? "Good" :
    score >= 60 ? "Fair" :
    score >= 40 ? "Needs Work" : "Poor";

  const color = getColor(score);
  const radius = (size - 12) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (animated / 100) * circumference;

  useEffect(() => {
    const t = setTimeout(() => setAnimated(score), 150);
    return () => clearTimeout(t);
  }, [score]);

  return (
    <div className="glass-card p-6 flex flex-col items-center gap-3 bg-slate-800 border border-slate-700 rounded-xl">
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="-rotate-90">
          <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="#1e293b" strokeWidth="8" />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={color}
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
          />
        </svg>

        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-3xl font-bold text-white">{animated}</span>
          <span className="text-xs text-slate-300 font-medium">/100</span>
        </div>
      </div>

      <div className="text-center">
        <p className="font-semibold text-slate-200 flex items-center gap-1.5">{icon} {label}</p>
        <p className="text-sm font-medium mt-0.5" style={{ color }}>{getGrade(score)}</p>
      </div>
    </div>
  );
}

/* ---------------------------------------------------
   SkillsChart
----------------------------------------------------*/
function SkillsChart({ skills }) {
  const technical = skills.filter((s) => s.category === "technical");
  const soft = skills.filter((s) => s.category === "soft");
  const other = skills.filter((s) => !["technical", "soft"].includes(s.category));

  const foundCount = skills.filter((s) => s.found).length;
  const matchPercent = skills.length ? Math.round((foundCount / skills.length) * 100) : 0;

  const renderGroup = (title, items) =>
    items.length ? (
      <div>
        <h4 className="text-sm font-semibold text-slate-300 uppercase tracking-wider mb-3">{title}</h4>
        <div className="flex flex-wrap gap-2">
          {items.map((s) => (
            <span
              key={s.skill}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium border ${
                s.found
                  ? "bg-emerald-900/40 text-emerald-300 border-emerald-800"
                  : "bg-red-900/40 text-red-300 border-red-800"
              }`}
            >
              {s.found ? <Check className="w-3.5 h-3.5" /> : <X className="w-3.5 h-3.5" />}
              {s.skill}
            </span>
          ))}
        </div>
      </div>
    ) : null;

  return (
    <div className="glass-card p-6 space-y-5 bg-slate-800 border border-slate-700 rounded-xl">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-bold text-slate-100">Skills Analysis</h3>

        <div className="flex items-center gap-2">
          <div className="h-2 w-24 bg-slate-700 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-blue-500 to-emerald-500 rounded-full"
              style={{ width: `${matchPercent}%` }}
            />
          </div>

          <span className="text-sm font-semibold text-slate-300">{foundCount}/{skills.length} matched</span>
        </div>
      </div>

      <div className="space-y-4">
        {renderGroup("Technical Skills", technical)}
        {renderGroup("Soft Skills", soft)}
        {renderGroup("Other", other)}
      </div>
    </div>
  );
}

/* ---------------------------------------------------
   Analysis Results
----------------------------------------------------*/
function AnalysisResults({ result, onReset }) {
  const { parsed, ats_score, skill_matches, suggestions, strengths, job_match_score } = result;

  const priorityColor = {
    high: "text-red-300 bg-red-900/40 border-red-800",
    medium: "text-amber-300 bg-amber-900/40 border-amber-800",
    low: "text-blue-300 bg-blue-900/40 border-blue-800",
  };

  const priorityIcon = {
    high: <AlertTriangle className="w-4 h-4" />,
    medium: <ArrowUpCircle className="w-4 h-4" />,
    low: <Lightbulb className="w-4 h-4" />,
  };

  return (
    <div className="w-full max-w-5xl mx-auto space-y-8">
      {/* HEADER */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white">
            {parsed.contact.name || "Resume"} Analysis
          </h2>
          {parsed.contact.email && (
            <p className="text-sm text-slate-400 mt-1">{parsed.contact.email}</p>
          )}
        </div>

        <button
          onClick={onReset}
          className="px-4 py-2 rounded-xl border border-slate-700 text-sm text-slate-300 hover:bg-slate-700"
        >
          Analyze Another
        </button>
      </div>

      {/* ScoreCards */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        <ScoreCard label="ATS Score" score={ats_score.overall} icon={<Shield className="w-4 h-4" />} />
        <ScoreCard label="Formatting" score={ats_score.formatting} icon={<Type className="w-4 h-4" />} />
        <ScoreCard label="Keywords" score={ats_score.keywords} icon={<Search className="w-4 h-4" />} />
        <ScoreCard label="Sections" score={ats_score.sections} icon={<BookOpen className="w-4 h-4" />} />
        <ScoreCard label="Readability" score={ats_score.readability} icon={<Star className="w-4 h-4" />} />
      </div>

      {/* Job match */}
      {job_match_score !== null && (
        <div className="glass-card p-6 bg-slate-800 border border-slate-700 rounded-xl">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-blue-900 flex items-center justify-center">
              <Target className="w-6 h-6 text-blue-300" />
            </div>

            <div className="flex-1">
              <h3 className="font-bold text-slate-100">Job Match Score</h3>
              <p className="text-sm text-slate-400">{result.job_title_match}</p>
            </div>

            <div className="text-right">
              <p className="text-3xl font-bold text-blue-400">{job_match_score}%</p>
              <p className="text-xs text-slate-500">match</p>
            </div>
          </div>

          <div className="mt-4 h-3 bg-slate-700 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-blue-500 to-blue-400 rounded-full"
              style={{ width: `${job_match_score}%` }}
            />
          </div>
        </div>
      )}

      {/* Skills */}
      {skill_matches.length > 0 && <SkillsChart skills={skill_matches} />}

      {/* Strengths & Suggestions */}
      <div className="grid md:grid-cols-2 gap-6">
        {strengths.length > 0 && (
          <div className="glass-card p-6 bg-slate-800 border border-slate-700 rounded-xl">
            <h3 className="text-lg font-bold flex items-center gap-2 text-emerald-300">
              <CheckCircle2 className="w-5 h-5" /> Strengths
            </h3>
            <ul className="space-y-3 mt-4">
              {strengths.map((s, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-slate-300">
                  <ChevronRight className="w-4 h-4 text-emerald-400" /> {s}
                </li>
              ))}
            </ul>
          </div>
        )}

        {suggestions.length > 0 && (
          <div className="glass-card p-6 bg-slate-800 border border-slate-700 rounded-xl">
            <h3 className="text-lg font-bold flex items-center gap-2 text-amber-300">
              <Lightbulb className="w-5 h-5" /> Suggestions
            </h3>
            <ul className="space-y-3 mt-4">
              {suggestions.map((s, i) => (
                <li key={i} className="flex items-start gap-3 text-sm">
                  <span
                    className={`inline-flex items-center gap-1 px-2 py-0.5 text-xs font-medium rounded-md border ${priorityColor[s.priority]}`}
                  >
                    {priorityIcon[s.priority]} {s.priority}
                  </span>
                  <span className="text-slate-300">{s.text}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* ATS Details */}
      {ats_score.details.length > 0 && (
        <div className="glass-card p-6 bg-slate-800 border border-slate-700 rounded-xl">
          <h3 className="text-lg font-bold text-slate-100 mb-4">ATS Breakdown</h3>
          <div className="grid md:grid-cols-2 gap-2">
            {ats_score.details.map((d, i) => (
              <p key={i} className="text-sm text-slate-400 py-1">{d}</p>
            ))}
          </div>
        </div>
      )}

      {/* Parsed sections */}
      <div className="glass-card p-6 space-y-6 bg-slate-800 border border-slate-700 rounded-xl">
        <h3 className="text-lg font-bold text-slate-100">Parsed Resume</h3>

        {/* EXPERIENCE */}
        {parsed.experience.length > 0 && (
          <div>
            <h4 className="font-semibold flex items-center gap-2 text-slate-200 mb-3">
              <Briefcase className="w-4 h-4 text-blue-300" /> Experience
            </h4>

            <div className="space-y-4">
              {parsed.experience.map((exp, i) => (
                <div key={i} className="pl-4 border-l-2 border-blue-800">
                  <p className="font-semibold text-slate-100">{exp.title}</p>
                  <p className="text-sm text-slate-400">
                    {exp.company} {exp.dates && `· ${exp.dates}`}
                  </p>

                  {exp.highlights.length > 0 && (
                    <ul className="mt-2 space-y-1">
                      {exp.highlights.slice(0, 3).map((h, idx) => (
                        <li key={idx} className="text-sm text-slate-300 flex items-start gap-1.5">
                          <span className="text-blue-400 mt-1">•</span> {h}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* EDUCATION */}
        {parsed.education.length > 0 && (
          <div>
            <h4 className="font-semibold flex items-center gap-2 text-slate-200 mb-3">
              <GraduationCap className="w-4 h-4 text-blue-300" /> Education
            </h4>

            {parsed.education.map((edu, i) => (
              <div key={i} className="pl-4 border-l-2 border-blue-800 mb-2">
                <p className="font-semibold text-slate-100">{edu.institution}</p>
                <p className="text-sm text-slate-400">{edu.degree} {edu.dates && `· ${edu.dates}`}</p>
              </div>
            ))}
          </div>
        )}

        {/* CERTIFICATIONS */}
        {parsed.certifications.length > 0 && (
          <div>
            <h4 className="font-semibold flex items-center gap-2 text-slate-200 mb-3">
              <Award className="w-4 h-4 text-blue-300" /> Certifications
            </h4>

            <div className="flex flex-wrap gap-2">
              {parsed.certifications.map((c, i) => (
                <span
                  key={i}
                  className="px-3 py-1 bg-blue-900/40 text-blue-200 rounded-lg text-sm font-medium"
                >
                  {c}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* ---------------------------------------------------
   Upload Zone (FIXED VERSION)
----------------------------------------------------*/
function UploadZone({ onAnalyze, loading }) {
  const [file, setFile] = useState(null);
  const [jobDesc, setJobDesc] = useState("");
  const [jobTitle, setJobTitle] = useState("");
  const [showJob, setShowJob] = useState(false);

  const fileRef = useRef(null);

  const triggerUpload = () => fileRef.current.click();

  return (
    <div className="w-full max-w-2xl mx-auto space-y-6 text-white">
      <h1 className="text-4xl font-extrabold text-center mb-10 text-blue-300">
        Analyse Your Resume
      </h1>

      <div
        className="relative group cursor-pointer rounded-2xl border-2 border-dashed border-slate-600 p-12 bg-slate-800"
        onClick={triggerUpload}
      >
        <input
          ref={fileRef}
          type="file"
          accept="application/pdf"
          onChange={(e) => setFile(e.target.files[0])}
          className="hidden"
        />

        <div className="flex flex-col items-center gap-4 text-center">
          {file ? (
            <>
              <div className="w-16 h-16 bg-emerald-900 rounded-2xl flex items-center justify-center">
                <FileText className="w-8 h-8 text-emerald-400" />
              </div>
              <p className="font-semibold">{file.name}</p>
              <p className="text-sm text-slate-400">{(file.size / 1024).toFixed(0)} KB</p>
            </>
          ) : (
            <>
              <div className="w-16 h-16 bg-blue-900 rounded-2xl flex items-center justify-center">
                <Upload className="w-8 h-8 text-blue-300" />
              </div>
              <p className="font-semibold text-white">Upload your resume</p>
              <p className="text-sm text-slate-400">Drag & drop a PDF or click to browse</p>
            </>
          )}
        </div>
      </div>

      {file && (
        <div className="space-y-4">
          <button
            onClick={() => setShowJob(!showJob)}
            className="text-sm text-blue-300 flex items-center gap-1.5"
          >
            <Lightbulb className="w-4 h-4" />
            {showJob ? "Hide" : "Add"} job description
          </button>

          {showJob && (
            <>
              <input
                type="text"
                placeholder="Job title"
                value={jobTitle}
                onChange={(e) => setJobTitle(e.target.value)}
                className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-xl text-white"
              />

              <textarea
                placeholder="Paste the job description here..."
                value={jobDesc}
                onChange={(e) => setJobDesc(e.target.value)}
                className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-xl text-white"
                rows={4}
              />
            </>
          )}

          <button
            disabled={loading}
            onClick={() => onAnalyze(file, jobDesc, jobTitle)}
            className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-center"
          >
            {loading ? "Analyzing..." : "Analyze Resume"}
          </button>
        </div>
      )}
    </div>
  );
}

/* ---------------------------------------------------
   MAIN APP
----------------------------------------------------*/
export default function ATSChecker() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const analyze = async (file, jd, jt) => {
    setLoading(true);
    setError("");

    try {
      const res = await analyzeResume(file, jd, jt);
      setResult(res);
    } catch (err) {
      setError("Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setResult(null);
    setError("");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#040B1E] via-[#071A38] to-[#020817] text-white px-4 py-10">
      <main className="max-w-6xl mx-auto px-6 py-12">
        {!result ? (
          <>
            <UploadZone onAnalyze={analyze} loading={loading} />

            {error && (
              <div className="p-4 bg-red-900 text-red-300 border border-red-800 rounded-xl mt-4">
                {error}
              </div>
            )}
          </>
        ) : (
          <AnalysisResults result={result} onReset={reset} />
        )}
      </main>
    </div>
  );
}
