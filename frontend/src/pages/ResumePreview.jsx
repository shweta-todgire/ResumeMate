import { useLocation } from "react-router-dom";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";

// Import templates
import DefaultTemplate from "./templates/DefaultTemplate";
import MinimalTemplate from "./templates/MinimalTemplate";
import ProfessionalTemplate from "./templates/ProfessionalTemplate";
import ModernTemplate from "./templates/ModernTemplate";

export default function ResumePreview() {
  const { state } = useLocation();
  const { template, ...resumeData } = state;

  const downloadPDF = async () => {
    const element = document.getElementById("resume-content");

    const canvas = await html2canvas(element, { scale: 2 });
    const imgData = canvas.toDataURL("image/png");

    const pdf = new jsPDF("p", "mm", "a4");
    const width = pdf.internal.pageSize.getWidth();
    const height = (canvas.height * width) / canvas.width;

    pdf.addImage(imgData, "PNG", 0, 0, width, height);
    pdf.save("Resume.pdf");
  };

  const renderTemplate = () => {
    switch (template) {
      case "minimal":
        return <MinimalTemplate data={resumeData} />;
      case "professional":
        return <ProfessionalTemplate data={resumeData} />;
      case "modern":
        return <ModernTemplate data={resumeData} />;
      default:
        return <DefaultTemplate data={resumeData} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#040B1E] text-white p-10 flex flex-col items-center">
      <h1 className="text-3xl font-bold mb-6 text-blue-300">Resume Preview</h1>

      <div id="resume-content" className="bg-white text-black w-[210mm] min-h-[297mm] p-10 shadow-xl">
        {renderTemplate()}
      </div>

      <button
        onClick={downloadPDF}
        className="mt-6 px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-xl"
      >
        Download PDF
      </button>
    </div>
  );
}