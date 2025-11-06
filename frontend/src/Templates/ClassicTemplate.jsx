// frontend/src/Templates/ClassicTemplate.jsx
export default function ClassicTemplate({ resume }) {
  if (!resume) return <p>No data available.</p>;

  return (
    <div className="flex bg-gray-100 max-w-4xl mx-auto rounded-xl overflow-hidden shadow-lg">
      {/* Sidebar */}
      <div className="bg-pink-700 text-white w-1/3 p-8">
        <h1 className="text-3xl font-bold mb-2">{resume.name}</h1>
        <p className="text-sm mb-4">{resume.contact?.email}</p>
        <p className="text-sm mb-4">{resume.contact?.phone}</p>

        <h2 className="text-lg font-semibold mt-6 mb-2 border-b border-white/50 pb-1">
          Skills
        </h2>
        <ul className="list-disc ml-4 text-sm space-y-1">
          {resume.skills?.map((s, i) => (
            <li key={i}>{s}</li>
          ))}
        </ul>

        <h2 className="text-lg font-semibold mt-6 mb-2 border-b border-white/50 pb-1">
          Languages
        </h2>
        <ul className="text-sm space-y-1">
          {resume.languages?.map((l, i) => (
            <li key={i}>{l}</li>
          ))}
        </ul>
      </div>

      {/* Main Content */}
      <div className="w-2/3 p-8 text-gray-900">
        <section className="mb-6">
          <h2 className="text-xl font-bold text-pink-700 mb-2">Summary</h2>
          <p>{resume.summary}</p>
        </section>

        <section className="mb-6">
          <h2 className="text-xl font-bold text-pink-700 mb-2">Experience</h2>
          {resume.experience?.map((exp, i) => (
            <div key={i} className="mb-3">
              <p className="font-semibold">{exp.title}</p>
              <p className="text-sm text-gray-600">
                {exp.company} | {exp.years}
              </p>
              <p>{exp.details}</p>
            </div>
          ))}
        </section>

        <section>
          <h2 className="text-xl font-bold text-pink-700 mb-2">Education</h2>
          {resume.education?.map((edu, i) => (
            <p key={i}>
              🎓 {edu.degree}, {edu.institution} ({edu.years})
            </p>
          ))}
        </section>
      </div>
    </div>
  );
}
