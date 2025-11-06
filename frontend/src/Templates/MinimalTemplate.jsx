// frontend/src/Templates/MinimalTemplate.jsx
export default function MinimalTemplate({ resume }) {
  if (!resume) return <p>No data available.</p>;

  return (
    <div className="bg-white text-gray-900 p-10 rounded-lg shadow-md max-w-3xl mx-auto font-sans">
      <header className="border-b pb-3 mb-6">
        <h1 className="text-3xl font-bold">{resume.name}</h1>
        <p className="text-sm text-gray-600">
          {resume.contact?.phone} | {resume.contact?.email}
        </p>
      </header>

      <section className="mb-4">
        <h2 className="text-lg font-semibold mb-1">Summary</h2>
        <p>{resume.summary}</p>
      </section>

      <section className="mb-4">
        <h2 className="text-lg font-semibold mb-1">Skills</h2>
        <div className="flex flex-wrap gap-2">
          {resume.skills?.map((s, i) => (
            <span
              key={i}
              className="bg-gray-200 text-gray-800 px-3 py-1 rounded-full text-sm"
            >
              {s}
            </span>
          ))}
        </div>
      </section>

      <section className="mb-4">
        <h2 className="text-lg font-semibold mb-1">Experience</h2>
        {resume.experience?.map((exp, i) => (
          <div key={i} className="mb-2">
            <p className="font-semibold">
              {exp.title} – {exp.company}
            </p>
            <p className="text-sm text-gray-500">{exp.years}</p>
            <p>{exp.details}</p>
          </div>
        ))}
      </section>

      <section className="mb-4">
        <h2 className="text-lg font-semibold mb-1">Education</h2>
        {resume.education?.map((edu, i) => (
          <p key={i}>
            {edu.degree} – {edu.institution} ({edu.years})
          </p>
        ))}
      </section>

      <section>
        <h2 className="text-lg font-semibold mb-1">Languages</h2>
        <p>{resume.languages?.join(", ")}</p>
      </section>
    </div>
  );
}

