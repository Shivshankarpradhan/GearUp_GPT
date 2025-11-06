// frontend/src/Templates/ModernTemplate.jsx
export default function ModernTemplate({ resume }) {
  if (!resume) return <p>No data available.</p>;

  return (
    <div className="bg-white text-gray-900 p-10 rounded-xl shadow-2xl max-w-3xl mx-auto">
      <header className="border-b-4 border-blue-700 pb-4 mb-6">
        <h1 className="text-4xl font-extrabold text-blue-800">{resume.name}</h1>
        <p className="text-sm text-gray-600">
          📞 {resume.contact?.phone} | 📧 {resume.contact?.email}
        </p>
      </header>

      <section>
        <h2 className="text-xl font-bold text-blue-700 mb-2">Professional Summary</h2>
        <p className="text-gray-700">{resume.summary}</p>
      </section>

      <section className="mt-6">
        <h2 className="text-xl font-bold text-blue-700 mb-2">Skills</h2>
        <ul className="grid grid-cols-2 gap-x-6 list-disc list-inside text-gray-700">
          {resume.skills?.map((s, i) => (
            <li key={i}>{s}</li>
          ))}
        </ul>
      </section>

      <section className="mt-6">
        <h2 className="text-xl font-bold text-blue-700 mb-2">Experience</h2>
        {resume.experience?.map((exp, i) => (
          <div key={i} className="mb-4">
            <h3 className="font-semibold text-gray-900">
              {exp.title} - {exp.company}
            </h3>
            <p className="text-sm text-gray-600">{exp.years}</p>
            <p className="text-gray-700">{exp.details}</p>
          </div>
        ))}
      </section>

      <section className="mt-6">
        <h2 className="text-xl font-bold text-blue-700 mb-2">Education</h2>
        {resume.education?.map((edu, i) => (
          <p key={i} className="text-gray-700">
            🎓 {edu.degree}, {edu.institution} ({edu.years})
          </p>
        ))}
      </section>

      <section className="mt-6">
        <h2 className="text-xl font-bold text-blue-700 mb-2">Achievements</h2>
        <ul className="list-disc list-inside text-gray-700">
          {resume.achievements?.map((a, i) => (
            <li key={i}>{a}</li>
          ))}
        </ul>
      </section>

      <section className="mt-6">
        <h2 className="text-xl font-bold text-blue-700 mb-2">Languages</h2>
        <p className="text-gray-700">{resume.languages?.join(", ")}</p>
      </section>
    </div>
  );
}
