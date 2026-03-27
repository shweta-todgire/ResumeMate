import { MdEmail, MdPhone, MdLanguage } from "react-icons/md";

export default function ModernTemplate({ data }) {
  const darkBlue = "text-blue-900";
  const bgDarkBlue = "bg-blue-900";

  const hasSkills = data.skills?.some(s => s.trim());
  const hasSocials = data.socials?.some(s => s.trim());
  const hasProjects = data.projects?.some(
    p => p.title || p.year || p.description
  );
  const hasExperience = data.experience?.some(
    e => e.role || e.company || e.year || e.details
  );
  const hasAchievements = data.achievements?.some(a => a.trim());
  const hasCertificates = data.certificates?.some(c => c.trim());

  return (
    <div className="space-y-6 font-[Times_New_Roman]">

      {/* HEADER — Dark Blue */}
      <header className={`${bgDarkBlue} text-white p-5 rounded-lg leading-tight`}>
        {data.name && <h1 className="text-3xl font-bold">{data.name}</h1>}

        {/* Contact + Social Icons */}
        <div className="flex flex-wrap gap-4 text-sm mt-1">

          {data.email && (
            <span className="flex items-center gap-1">
              <MdEmail size={15} /> {data.email}
            </span>
          )}

          {data.phone && (
            <span className="flex items-center gap-1">
              <MdPhone size={15} /> {data.phone}
            </span>
          )}

          {hasSocials &&
            data.socials
              .filter(s => s.trim())
              .map((s, i) => (
                <span key={i} className="flex items-center gap-1">
                  <MdLanguage size={15} /> {s}
                </span>
              ))}
        </div>
      </header>

      {/* OBJECTIVE */}
      {data.objective?.trim() && (
        <section>
          <h2 className={`text-xl font-semibold ${darkBlue}`}>Objective</h2>
          <p className="text-gray-800">{data.objective}</p>
        </section>
      )}

      {/* SKILLS */}
      {hasSkills && (
        <section>
          <h2 className={`text-xl font-semibold ${darkBlue}`}>Skills</h2>
          <div className="flex flex-wrap gap-2">
            {data.skills
              .filter(s => s.trim())
              .map((s, i) => (
                <span
                  key={i}
                  className="px-3 py-1 bg-blue-100 text-blue-900 rounded-full text-sm"
                >
                  {s}
                </span>
              ))}
          </div>
        </section>
      )}

      {/* PROJECTS */}
      {hasProjects && (
        <section>
          <h2 className={`text-xl font-semibold ${darkBlue}`}>Projects</h2>
          {data.projects.map(
            (p, i) =>
              (p.title || p.year || p.description) && (
                <div
                  key={i}
                  className="border-l-4 border-blue-900 pl-4 mb-3"
                >
                  <h3 className="font-semibold">
                    {p.title} {p.year && `— ${p.year}`}
                  </h3>
                  {p.description && (
                    <p className="text-gray-700">{p.description}</p>
                  )}
                </div>
              )
          )}
        </section>
      )}

      {/* EXPERIENCE */}
      {hasExperience && (
        <section>
          <h2 className={`text-xl font-semibold ${darkBlue}`}>Experience</h2>
          {data.experience.map(
            (e, i) =>
              (e.role || e.company || e.year || e.details) && (
                <div
                  key={i}
                  className="border-l-4 border-blue-900 pl-4 mb-3"
                >
                  <h3 className="font-semibold">
                    {e.role} {e.company && `— ${e.company}`}
                  </h3>
                  {e.year && (
                    <p className="text-gray-600 text-sm">{e.year}</p>
                  )}
                  {e.details && (
                    <p className="text-gray-700">{e.details}</p>
                  )}
                </div>
              )
          )}
        </section>
      )}

      {/* ACHIEVEMENTS */}
      {hasAchievements && (
        <section>
          <h2 className={`text-xl font-semibold ${darkBlue}`}>Achievements</h2>
          <ul className="list-disc ml-6 text-gray-800">
            {data.achievements
              .filter(a => a.trim())
              .map((a, i) => (
                <li key={i}>{a}</li>
              ))}
          </ul>
        </section>
      )}

      {/* CERTIFICATES */}
      {hasCertificates && (
        <section>
          <h2 className={`text-xl font-semibold ${darkBlue}`}>Certificates</h2>
          <ul className="list-disc ml-6 text-gray-800">
            {data.certificates
              .filter(c => c.trim())
              .map((c, i) => (
                <li key={i}>{c}</li>
              ))}
          </ul>
        </section>
      )}
    </div>
  );
}