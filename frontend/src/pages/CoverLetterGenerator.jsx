import { useState } from "react";
import { PDFDownloadLink } from "@react-pdf/renderer";
import CoverLetterPDF from "./CoverLetterPDF";

export default function CoverLetterGenerator() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    linkedin: "",
    date: new Date().toLocaleDateString(),
    manager: "",
    company: "",
    jobTitle: "",
    skills: "",
    signature: null,
    logo: null
  });
  const [aiContent, setAiContent] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (files) setForm({ ...form, [name]: files[0] });
    else setForm({ ...form, [name]: value });
  };

  const generateLetter = async () => {
    setLoading(true);
    try {
      const res = await fetch("http://localhost:5000/api/coverletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });
      const data = await res.json();
      setAiContent(data.coverLetter);
    } catch (err) {
      console.error(err);
      alert("Failed to generate cover letter");
    }
    setLoading(false);
  };

  return (
    <div className="max-w-4xl mx-auto p-8 space-y-6">
      <h1 className="text-3xl font-bold text-center text-blue-600">Cover Letter Generator</h1>

      {/* Form */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <input name="name" value={form.name} onChange={handleChange} placeholder="Your Name" className="p-2 border rounded" />
        <input name="phone" value={form.phone} onChange={handleChange} placeholder="Phone" className="p-2 border rounded" />
        <input name="email" value={form.email} onChange={handleChange} placeholder="Email" className="p-2 border rounded" />
        <input name="linkedin" value={form.linkedin} onChange={handleChange} placeholder="LinkedIn URL" className="p-2 border rounded" />
        <input name="company" value={form.company} onChange={handleChange} placeholder="Company Name" className="p-2 border rounded" />
        <input name="manager" value={form.manager} onChange={handleChange} placeholder="Hiring Manager" className="p-2 border rounded" />
        <input name="jobTitle" value={form.jobTitle} onChange={handleChange} placeholder="Job Title" className="p-2 border rounded" />
        <input name="skills" value={form.skills} onChange={handleChange} placeholder="Skills (comma separated)" className="p-2 border rounded" />
        <input type="file" name="logo" onChange={handleChange} className="p-2 border rounded" />
        <input type="file" name="signature" onChange={handleChange} className="p-2 border rounded" />
      </div>

      <button onClick={generateLetter} className="bg-blue-600 text-white px-4 py-2 rounded shadow hover:bg-blue-700">
        {loading ? "Generating..." : "Generate Cover Letter"}
      </button>

      {/* Preview & Download */}
      {aiContent && (
        <div className="mt-6 p-4 border rounded bg-gray-50 text-gray-900">
          <pre className="whitespace-pre-wrap">{aiContent}</pre>
          <PDFDownloadLink
            document={<CoverLetterPDF form={form} content={aiContent} />}
            fileName="cover_letter.pdf"
            className="mt-3 inline-block bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
          >
            Download PDF
          </PDFDownloadLink>
        </div>
      )}
    </div>
  );
}