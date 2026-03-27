import { Mail, Phone, Globe } from "lucide-react";

export default function MinimalTemplate({ data }) {
  const Section = ({ title, children }) => {
    if (!children) return null;

    return (
      <div className="grid grid-cols-[120px_1fr] gap-1 mb-1">
        <h2 className="text-lg font-semibold pr-1 leading-tight">{title}</h2>
        <div className="leading-tight">{children}</div>
      </div>
    );
  };

  const hasSkills = data.skills?.some(s => s.trim() !== "");
  const hasSocials = data.socials?.some(s => s.trim() !== "");
  const hasProjects = data.projects?.some(
    p => p.title.trim() || p.year.trim() || p.description.trim()
  );
  const hasExperience = data.experience?.some(
    e => e.role.trim() || e.company.trim() || e.year.trim() || e.details.trim()
  );
  const hasAchievements = data.achievements?.some(a => a.trim() !== "");
  const hasCertificates = data.certificates?.some(c => c.trim() !== "");

  return (
    <div className="font-[Times_New_Roman] tracking-wide space-y-3">

      {/* HEADER */}
      <div className="space-y-0.5 leading-tight">
        <div className="flex justify-between items-center">
          <h1 className="text-4xl font-extrabold leading-tight">{data.name}</h1>

          {data.profession && (
            <p className="text-lg text-gray-700 font-semibold leading-tight">
              {data.profession}
            </p>
          )}
        </div>

        {/* Email + Phone */}
        <p className="text-gray-800 text-[17px] flex gap-4 leading-tight items-center">
          {data.email && (
            <span className="flex items-center gap-1">
              <Mail size={15} /> {data.email}
            </span>
          )}

          {data.phone && (
            <span className="flex items-center gap-1">
              <Phone size={15} /> {data.phone}
            </span>
          )}
        </p>

        {/* Social Links */}
        {hasSocials && (
          <p className="text-gray-700 text-[16px] flex gap-3 leading-tight flex-wrap items-center">
            {data.socials
              .filter(s => s.trim() !== "")
              .map((s, i) => (
                <span key={i} className="flex items-center gap-1">
                  <Globe size={15} /> {s}
                </span>
              ))}
          </p>
        )}
      </div>

      <hr className="border-gray-400" />

      {/* SECTIONS */}
      <Section title="Objective">
        {data.objective?.trim() && <p className="leading-tight">{data.objective}</p>}
      </Section>

      <Section title="Skills">
        {hasSkills && <p className="leading-tight">{data.skills.join(" • ")}</p>}
      </Section>

      <Section title="Projects">
        {hasProjects && (
          <div className="space-y-1 leading-tight">
            {data.projects.map((p, i) =>
              (p.title || p.year || p.description) && (
                <div key={i}>
                  <strong>{p.title}</strong>
                  {p.year && ` — ${p.year}`}
                  {p.description && <p>{p.description}</p>}
                </div>
              )
            )}
          </div>
        )}
      </Section>

      <Section title="Experience">
        {hasExperience && (
          <div className="space-y-1 leading-tight">
            {data.experience.map((e, i) =>
              (e.role || e.company || e.year || e.details) && (
                <div key={i}>
                  <strong>{e.role}</strong>
                  {e.company && ` — ${e.company}`}
                  {e.year && <p className="text-gray-700">{e.year}</p>}
                  {e.details && <p>{e.details}</p>}
                </div>
              )
            )}
          </div>
        )}
      </Section>

      <Section title="Achievements">
        {hasAchievements && (
          <ul className="list-disc ml-4 leading-tight">
            {data.achievements.map(
              (a, i) => a.trim() && <li key={i}>{a}</li>
            )}
          </ul>
        )}
      </Section>

      <Section title="Certificates">
        {hasCertificates && (
          <ul className="list-disc ml-4 leading-tight">
            {data.certificates.map(
              (c, i) => c.trim() && <li key={i}>{c}</li>
            )}
          </ul>
        )}
      </Section>
    </div>
  );
}