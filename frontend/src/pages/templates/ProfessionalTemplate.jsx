import { Mail, Phone, Globe } from "lucide-react";

export default function ProfessionalTemplate({ data }) {
  const Section = ({ title, children }) => {
    if (!children) return null;
    return (
      <section className="mb-4">
        <h2 className="text-xl font-semibold text-blue-900">{title}</h2>
        <div className="mt-1">{children}</div>
      </section>
    );
  };

  const hasSkills = data.skills?.some(s => s.trim() !== "");
  const hasSocials = data.socials?.some(s => s.trim() !== "");
  const hasProjects = data.projects?.some(
    p => p.title || p.year || p.description
  );
  const hasExperience = data.experience?.some(
    e => e.role || e.company || e.year || e.details
  );
  const hasAchievements = data.achievements?.some(a => a.trim() !== "");
  const hasCertificates = data.certificates?.some(c => c.trim() !== "");

  return (
    <div className="space-y-6 font-[Times_New_Roman]">

      {/* ================= HEADER ================= */}
      <header className="border-b pb-3 leading-tight">
        <div className="flex justify-between items-center">
          <h1 className="text-3xl font-bold">{data.name}</h1>

          {data.profession && (
            <p className="text-lg text-gray-700 font-semibold">
              {data.profession}
            </p>
          )}
        </div>

        {/* Email + Phone */}
        <div className="text-sm flex gap-5 mt-1 items-center">
          {data.email && (
            <span className="flex items-center gap-1">
              <Mail size={14} /> {data.email}
            </span>
          )}

          {data.phone && (
            <span className="flex items-center gap-1">
              <Phone size={14} /> {data.phone}
            </span>
          )}
        </div>

        {/* Social Links */}
        {hasSocials && (
          <div className="text-sm flex gap-4 mt-1 flex-wrap items-center">
            {data.socials.map(
              (s, i) =>
                s.trim() !== "" && (
                  <span key={i} className="flex items-center gap-1">
                    <Globe size={14} /> {s}
                  </span>
                )
            )}
          </div>
        )}
      </header>

      {/* ================= SECTIONS ================= */}

      {/* Summary */}
      <Section title="Professional Summary">
        {data.objective?.trim() && <p>{data.objective}</p>}
      </Section>

      {/* Skills */}
      <Section title="Core Skills">
        {hasSkills && (
          <ul className="grid grid-cols-2 list-disc ml-6">
            {data.skills
              .filter(s => s.trim() !== "")
              .map((s, i) => <li key={i}>{s}</li>)}
          </ul>
        )}
      </Section>

      {/* Projects */}
      <Section title="Projects">
        {hasProjects && (
          <div className="space-y-2">
            {data.projects.map((p, i) =>
              (p.title || p.year || p.description) && (
                <div key={i}>
                  <h3 className="font-bold">
                    {p.title} {p.year && `— ${p.year}`}
                  </h3>
                  {p.description && <p className="text-sm">{p.description}</p>}
                </div>
              )
            )}
          </div>
        )}
      </Section>

      {/* Experience */}
      <Section title="Experience">
        {hasExperience && (
          <div className="space-y-3">
            {data.experience.map((e, i) =>
              (e.role || e.company || e.year || e.details) && (
                <div key={i}>
                  <h3 className="font-bold">
                    {e.role} {e.company && `— ${e.company}`}
                  </h3>
                  {e.year && (
                    <p className="text-sm text-gray-600">{e.year}</p>
                  )}
                  {e.details && <p className="text-sm">{e.details}</p>}
                </div>
              )
            )}
          </div>
        )}
      </Section>

      {/* Achievements */}
      <Section title="Achievements">
        {hasAchievements && (
          <ul className="list-disc ml-6">
            {data.achievements
              .filter(a => a.trim() !== "")
              .map((a, i) => <li key={i}>{a}</li>)}
          </ul>
        )}
      </Section>

      {/* Certificates */}
      <Section title="Certificates">
        {hasCertificates && (
          <ul className="list-disc ml-6">
            {data.certificates
              .filter(c => c.trim() !== "")
              .map((c, i) => <li key={i}>{c}</li>)}
          </ul>
        )}
      </Section>
    </div>
  );
}