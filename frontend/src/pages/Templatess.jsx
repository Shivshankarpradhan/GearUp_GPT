// src/pages/TemplateSelector.jsx
import { useNavigate } from "react-router-dom";

export default function TemplateSelector() {
  const navigate = useNavigate();

  const templates = [
    { id: 1, name: "Modern", color: "bg-gradient-to-br from-blue-600 to-indigo-700" },
    { id: 2, name: "Minimal", color: "bg-gradient-to-br from-gray-600 to-gray-800" },
    { id: 3, name: "Classic", color: "bg-gradient-to-br from-pink-600 to-red-700" },
  ];

  const handleSelect = (id) => {
    navigate(`/resume-preview/${id}`);
  };

  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center px-4">
      <h1 className="text-3xl font-bold mb-6 text-pink-400">Choose Your Resume Template</h1>
      <p className="text-gray-400 mb-10 text-center max-w-xl">
        Pick a design that matches your style. You can preview and download your resume in any format.
      </p>

      <div className="flex flex-wrap gap-6 justify-center">
        {templates.map((t) => (
          <div
            key={t.id}
            onClick={() => handleSelect(t.id)}
            className={`${t.color} hover:scale-105 transition-transform cursor-pointer rounded-2xl shadow-xl w-60 h-72 flex flex-col justify-center items-center text-center`}
          >
            <h2 className="text-2xl font-semibold mb-2">{t.name}</h2>
            <p className="text-sm text-gray-200">Click to preview</p>
          </div>
        ))}
      </div>
    </div>
  );
}
