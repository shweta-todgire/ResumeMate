import { MdEmail, MdPhone, MdLanguage } from "react-icons/md";

export default function DefaultTemplate({ data }) {
  return (
    <div
      className="space-y-4"
      style={{ fontFamily: "Times New Roman" }}
    >

      {/* NAME + PROFESSION INLINE */}
      {(data.name || data.profession) && (
        <div className="flex justify-between items-end leading-[1.1]">
          {data.name && (
            <h1 className="text-3xl font-bold">{data.name}</h1>
          )}
          {data.profession && (
            <p className="text-lg font-semibold italic">
              {data.profession}
            </p>
          )}
        </div>
      )}

      {/* CONTACT ROW WITH ICONS + VERY TIGHT SPACING */}
      {(data.email || data.phone || (data.socials && data.socials.some(s => s.trim()))) && (
        <div className="text-sm flex flex-wrap gap-4 leading-[1] -mt-1">

          {/* Email */}
          {data.email && (
            <span className="flex items-center gap-1">
              <MdEmail size={14} /> {data.email}
            </span>
          )}

          {/* Phone */}
          {data.phone && (
            <span className="flex items-center gap-1">
              <MdPhone size={14} /> {data.phone}
            </span>
          )}

          {/* Socials (web links) */}
          {data.socials
            ?.filter(s => s.trim() !== "")
            .map((s, i) => (
              <span key={i} className="flex items-center gap-1">
                <MdLanguage size={14} /> {s}
              </span>
            ))}
        </div>
      )}

      {/* OBJECTIVE */}
      {data.objective?.trim() && (
        <div className="leading-[1.1]">
          <h2 className="text-xl font-semibold border-b pb-1">Objective</h2>
          <p className="text-sm">{data.objective}</p>
        </div>
      )}

      {/* SKILLS */}
      {data.skills?.some(s => s.trim()) && (
        <div className="leading-[1.1]">
          <h2 className="text-xl font-semibold border-b pb-1">Skills</h2>
          <ul className="list-disc ml-6 text-sm space-y-0.5">
            {data.skills.filter(s => s.trim()).map((s, i) => (
              <li key={i}>{s}</li>
            ))}
          </ul>
        </div>
      )}

      {/* PROJECTS */}
      {data.projects?.some(p => p.title || p.year || p.description) && (
        <div className="leading-[1.1]">
          <h2 className="text-xl font-semibold border-b pb-1">Projects</h2>
          {data.projects.map((p, i) =>
            (p.title || p.year || p.description) && (
              <div key={i} className="mb-1">
                {(p.title || p.year) && (
                  <h3 className="font-semibold">
                    {p.title} {p.year && `— ${p.year}`}
                  </h3>
                )}
                {p.description && (
                  <p className="text-sm">{p.description}</p>
                )}
              </div>
            )
          )}
        </div>
      )}

      {/* EXPERIENCE */}
      {data.experience?.some(e => e.role || e.company || e.year || e.details) && (
        <div className="leading-[1.1]">
          <h2 className="text-xl font-semibold border-b pb-1">Experience</h2>
          {data.experience.map((e, i) =>
            (e.role || e.company || e.year || e.details) && (
              <div key={i} className="mb-1">
                {(e.role || e.company) && (
                  <h3 className="font-semibold">
                    {e.role} {e.company && `— ${e.company}`}
                  </h3>
                )}
                {e.year && (
                  <p className="text-xs text-gray-600">{e.year}</p>
                )}
                {e.details && (
                  <p className="text-sm">{e.details}</p>
                )}
              </div>
            )
          )}
        </div>
      )}

      {/* ACHIEVEMENTS */}
      {data.achievements?.some(a => a.trim()) && (
        <div className="leading-[1.1]">
          <h2 className="text-xl font-semibold border-b pb-1">Achievements</h2>
          <ul className="list-disc ml-6 text-sm space-y-0.5">
            {data.achievements.filter(a => a.trim()).map((a, i) => (
              <li key={i}>{a}</li>
            ))}
          </ul>
        </div>
      )}

      {/* CERTIFICATES */}
      {data.certificates?.some(c => c.trim()) && (
        <div className="leading-[1.1]">
          <h2 className="text-xl font-semibold border-b pb-1">Certificates</h2>
          <ul className="list-disc ml-6 text-sm space-y-0.5">
            {data.certificates.filter(c => c.trim()).map((c, i) => (
              <li key={i}>{c}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}