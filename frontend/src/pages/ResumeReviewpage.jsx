import { useState, useEffect, useContext } from "react";
import { useParams } from "react-router-dom";
import { ResumeContext } from "../context/ResumeContext";
import html2canvas from "html2canvas";
import { jsPDF } from "jspdf";
import axios from "axios";
import ModernTemplate from "../Templates/ModernTemplate";
import MinimalTemplate from "../Templates/MinimalTemplate";
import ClassicTemplate from "../Templates/ClassicTemplate";

export default function ResumePreview() {
  const { id } = useParams();
  const { data } = useContext(ResumeContext);

  const [resume, setResume] = useState({ native: null, english: null });
  const [view, setView] = useState("native");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isEditing, setIsEditing] = useState(false);

  const [editableData] = useState({
    name: data.name?.answer || "",
    job: data.job?.answer || "",
    experience: data.experience?.answer || "",
    skills: data.skills?.answer || "",
    language: data.language || "Hindi",
  });

  // 🧠 Generate resume once from backend AI
  useEffect(() => {
    const fetchResume = async () => {
      try {
        setLoading(true);
        const res = await axios.post("http://localhost:5000/api/resume/generate", editableData);
        setResume({
          native: res.data.resume_native,
          english: res.data.resume_english,
        });
      } catch (err) {
        console.error("❌ Error loading resume:", err);
        setError("Failed to generate resume. Please try again.");
      } finally {
        setLoading(false);
      }
    };
    fetchResume();
  }, []);

  // ✅ Google Hindi Transliteration
  useEffect(() => {
    const loadGoogleInputTools = () => {
      if (window.google && window.google.elements) {
        const control = new window.google.elements.transliteration.TransliterationControl({
          sourceLanguage: "en",
          destinationLanguage: ["hi"],
          shortcutKey: "ctrl+g",
          transliterationEnabled: true,
        });
        const ids = [
          "nameInput",
          "summaryInput",
          "skillsInput",
          "eduInput",
          "expInput",
          "achInput",
        ];
        control.makeTransliteratable(ids);
      }
    };

    const script = document.createElement("script");
    script.src = "https://www.google.com/jsapi";
    script.onload = () => {
      window.google.load("elements", "1", { packages: "transliteration", callback: loadGoogleInputTools });
    };
    document.body.appendChild(script);
  }, []);

  // 🎤 Voice Input
  const startVoiceInput = (field) => {
    if (!window.webkitSpeechRecognition) {
      alert("Voice input not supported");
      return;
    }
    const recognition = new window.webkitSpeechRecognition();
    recognition.lang = "hi-IN";
    recognition.onresult = (event) => {
      const text = event.results[0][0].transcript;
      handleLocalEdit(field, text);
    };
    recognition.start();
  };

  // 🧩 Local Edit + Translate
  const handleLocalEdit = async (field, value) => {
    setResume((prev) => {
      const updated = { ...prev };
      const target = view === "native" ? { ...prev.native } : { ...prev.english };
      target[field] = value;
      updated[view] = target;
      return updated;
    });

    if (view === "native") {
      try {
        const res = await axios.post("http://localhost:5000/api/translate/resume", {
          nativeResume: { ...resume.native, [field]: value },
        });
        setResume((prev) => ({ ...prev, english: res.data.translatedResume }));
      } catch (err) {
        console.error("⚠️ Auto-translate failed:", err);
      }
    }
  };

  // ➕ Add new section (Experience / Education / Achievements)
  const handleAddSection = (section) => {
    setResume((prev) => {
      const updated = { ...prev };
      const current = view === "native" ? { ...prev.native } : { ...prev.english };
      if (!current[section]) current[section] = [];
      const newItem =
        section === "experience"
          ? { title: "New Role", company: "Company Name", years: "2025", details: "Describe your work..." }
          : section === "education"
          ? { degree: "New Degree", institution: "Institution Name", years: "2025" }
          : "New Achievement";
      current[section] = [...current[section], newItem];
      updated[view] = current;
      return updated;
    });
  };

  // 🗑️ Delete item
  const handleDeleteItem = (section, index) => {
    setResume((prev) => {
      const updated = { ...prev };
      const current = view === "native" ? { ...prev.native } : { ...prev.english };
      current[section] = current[section].filter((_, i) => i !== index);
      updated[view] = current;
      return updated;
    });
  };

  // 🧾 Download PDF
  const downloadPDF = async () => {
  const resumeElement = document.getElementById("resume-preview");

  if (!resumeElement) {
    alert("Resume preview not found!");
    return;
  }

  const canvas = await html2canvas(resumeElement, {
    scale: 2,
    useCORS: true,
    backgroundColor: "#ffffff",
  });

  const imgData = canvas.toDataURL("image/png");
  const pdf = new jsPDF("p", "mm", "a4");

  const imgProps = pdf.getImageProperties(imgData);
  const pdfWidth = pdf.internal.pageSize.getWidth();
  const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;

  pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
  pdf.save(`${resume?.[view]?.name || "Resume"}_${view}.pdf`);
};

  const bg =
    id === "2" ? "from-gray-800 to-black" : id === "3" ? "from-pink-700 to-purple-800" : "from-blue-600 to-indigo-800";
  const currentResume = view === "native" ? resume.native : resume.english;

  const renderTemplate = () => {
    if (id === "1") return <ModernTemplate resume={currentResume} />;
    if (id === "2") return <MinimalTemplate resume={currentResume} />;
    if (id === "3") return <ClassicTemplate resume={currentResume} />;
    return null;
  };

  return (
    <div className={`min-h-screen bg-gradient-to-br ${bg} text-white flex flex-col items-center justify-center p-6`}>
      <h1 className="text-3xl font-bold text-pink-300 mb-4">
        {isEditing ? "✏️ Edit Your Resume" : "Your AI Resume"}
      </h1>

      {isEditing && currentResume && (
        <div className="w-full max-w-3xl bg-black/70 p-6 rounded-xl mb-6 border border-pink-600/40 space-y-6">
          {/* 🔹 Name */}
          <div>
            <label className="block mb-2 text-pink-400 font-semibold">Name</label>
            <div className="flex items-center">
              <input
                id="nameInput"
                type="text"
                value={currentResume.name || ""}
                onChange={(e) => handleLocalEdit("name", e.target.value)}
                className="w-full p-3 rounded-lg bg-gray-800 border border-pink-500/40"
              />
              <button onClick={() => startVoiceInput("name")} className="ml-2 text-pink-400 hover:text-pink-500">🎤</button>
            </div>
          </div>

          {/* 🔹 Summary */}
          <div>
            <label className="block mb-2 text-pink-400 font-semibold">Summary</label>
            <div className="flex items-start">
              <textarea
                id="summaryInput"
                value={currentResume.summary || ""}
                onChange={(e) => handleLocalEdit("summary", e.target.value)}
                rows="3"
                className="w-full p-3 rounded-lg bg-gray-800 border border-pink-500/40"
              />
              <button onClick={() => startVoiceInput("summary")} className="ml-2 text-pink-400 mt-2 hover:text-pink-500">
                🎤
              </button>
            </div>
          </div>

          {/* 🔹 Skills */}
          <div>
            <label className="block mb-2 text-pink-400 font-semibold">Skills (comma separated)</label>
            <textarea
              id="skillsInput"
              value={(currentResume.skills || []).join(", ")}
              onChange={(e) => handleLocalEdit("skills", e.target.value.split(","))}
              rows="2"
              className="w-full p-3 rounded-lg bg-gray-800 border border-pink-500/40"
            />
          </div>

          {/* 🔹 Experience */}
          <div>
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-bold text-pink-400">Experience</h3>
              <button onClick={() => handleAddSection("experience")} className="text-green-400 hover:underline">➕ Add</button>
            </div>
            {(currentResume.experience || []).map((exp, i) => (
              <div key={i} className="bg-gray-800 p-3 rounded-lg mt-2">
                <input
                  type="text"
                  value={exp.title}
                  onChange={(e) => {
                    const newExps = [...currentResume.experience];
                    newExps[i].title = e.target.value;
                    handleLocalEdit("experience", newExps);
                  }}
                  placeholder="Job Title"
                  className="w-full mb-2 p-2 rounded bg-gray-700"
                />
                <input
                  type="text"
                  value={exp.company}
                  onChange={(e) => {
                    const newExps = [...currentResume.experience];
                    newExps[i].company = e.target.value;
                    handleLocalEdit("experience", newExps);
                  }}
                  placeholder="Company"
                  className="w-full mb-2 p-2 rounded bg-gray-700"
                />
                <textarea
                  value={exp.details}
                  onChange={(e) => {
                    const newExps = [...currentResume.experience];
                    newExps[i].details = e.target.value;
                    handleLocalEdit("experience", newExps);
                  }}
                  rows="2"
                  placeholder="Details"
                  className="w-full mb-2 p-2 rounded bg-gray-700"
                />
                <button onClick={() => handleDeleteItem("experience", i)} className="text-red-400 text-sm hover:underline">🗑️ Delete</button>
              </div>
            ))}
          </div>

          {/* 🔹 Education */}
          <div>
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-bold text-pink-400">Education</h3>
              <button onClick={() => handleAddSection("education")} className="text-green-400 hover:underline">➕ Add</button>
            </div>
            {(currentResume.education || []).map((edu, i) => (
              <div key={i} className="bg-gray-800 p-3 rounded-lg mt-2">
                <input
                  type="text"
                  value={edu.degree}
                  onChange={(e) => {
                    const newEdus = [...currentResume.education];
                    newEdus[i].degree = e.target.value;
                    handleLocalEdit("education", newEdus);
                  }}
                  placeholder="Degree"
                  className="w-full mb-2 p-2 rounded bg-gray-700"
                />
                <input
                  type="text"
                  value={edu.institution}
                  onChange={(e) => {
                    const newEdus = [...currentResume.education];
                    newEdus[i].institution = e.target.value;
                    handleLocalEdit("education", newEdus);
                  }}
                  placeholder="Institution"
                  className="w-full mb-2 p-2 rounded bg-gray-700"
                />
                <button onClick={() => handleDeleteItem("education", i)} className="text-red-400 text-sm hover:underline">🗑️ Delete</button>
              </div>
            ))}
          </div>

          {/* 🔹 Achievements */}
          <div>
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-bold text-pink-400">Achievements</h3>
              <button onClick={() => handleAddSection("achievements")} className="text-green-400 hover:underline">➕ Add</button>
            </div>
            {(currentResume.achievements || []).map((ach, i) => (
              <div key={i} className="flex justify-between items-center bg-gray-800 p-3 rounded-lg mt-2">
                <input
                  id="achInput"
                  type="text"
                  value={ach}
                  onChange={(e) => {
                    const newAch = [...currentResume.achievements];
                    newAch[i] = e.target.value;
                    handleLocalEdit("achievements", newAch);
                  }}
                  className="w-full p-2 rounded bg-gray-700"
                />
                <button onClick={() => handleDeleteItem("achievements", i)} className="ml-3 text-red-400 text-sm hover:underline">🗑️</button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 🌍 Switch Views */}
      <div className="flex gap-4 mb-6">
        <button
          onClick={() => setView("native")}
          className={`px-4 py-2 rounded-lg font-semibold ${view === "native" ? "bg-pink-600" : "bg-gray-700 hover:bg-gray-600"}`}
        >
          🌍 {editableData.language} Version
        </button>
        <button
          onClick={() => setView("english")}
          className={`px-4 py-2 rounded-lg font-semibold ${view === "english" ? "bg-pink-600" : "bg-gray-700 hover:bg-gray-600"}`}
        >
          🇬🇧 English Version
        </button>
      </div>

      <div className="bg-black/70 rounded-2xl shadow-lg p-8 w-full max-w-4xl border border-pink-600/30">
        {loading ? <p className="text-gray-400 animate-pulse">⏳ Generating your resume...</p> : error ? <p className="text-red-400">{error}</p> : renderTemplate()}
      </div>

      {/* Footer */}
      <div className="flex gap-4 mt-8">
        <button
          onClick={downloadPDF}
          disabled={loading}
          className={`px-6 py-3 rounded-xl text-lg font-semibold ${loading ? "bg-gray-600 cursor-not-allowed" : "bg-pink-600 hover:bg-pink-700"}`}
        >
          {loading ? "Generating..." : `Download ${view === "native" ? editableData.language : "English"} PDF`}
        </button>
        <button onClick={() => setIsEditing((prev) => !prev)} className="px-6 py-3 rounded-xl text-lg font-semibold bg-blue-600 hover:bg-blue-700">
          {isEditing ? "✅ Done Editing" : "✏️ Edit Inline"}
        </button>
      </div>
    </div>
  );
}

