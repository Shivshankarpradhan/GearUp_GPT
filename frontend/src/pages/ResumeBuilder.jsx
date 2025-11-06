import { useState, useEffect, useContext } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { ResumeContext } from "../context/ResumeContext";
import { speak } from "../utils/speech";
import { translateText } from "../utils/translate";
import { generateResume } from "../api/resumeApi";
import VoiceInput from "../components/VoiceInput";
import Stepper from "../components/Stepper";
import { questions } from "../data/questions";

export default function ResumeBuilder() {
  const [step, setStep] = useState(-1); // -1 = choose language
  const [language, setLanguage] = useState("en-IN");
  const { data, setData } = useContext(ResumeContext);
  const navigate = useNavigate();
  const location = useLocation();

  const stepKeys = [
    "name",
    "phone",
    "email",
    "location",
    "job",
    "experienceYears",
    "education",
    "skills",
    "equipment",
    "licenses",
    "industries",
    "achievement",
    "safety",
    "strengths",
    "traits",
  ];

  // Restore if coming from preview/edit
  useEffect(() => {
    if (location?.state?.previousData) {
      setData((prev) => ({ ...prev, ...location.state.previousData }));
      setLanguage(location.state.previousData.language || "en-IN");
      setStep(0);
    }
  }, [location, setData]);

  // Load saved draft from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("resumeData");
    if (saved) {
      const parsed = JSON.parse(saved);
      setData(parsed);
      setLanguage(parsed.language || "en-IN");
    }
  }, [setData]);

  // Save draft on change
  useEffect(() => {
    if (Object.keys(data).length) {
      localStorage.setItem("resumeData", JSON.stringify(data));
    }
  }, [data]);

  // Welcome message
  useEffect(() => {
    speak("Welcome to GearUp GPT! Please choose your preferred language.", "en-IN");
  }, []);

  const handleLanguageSelect = (lang) => {
    setLanguage(lang);
    const names = {
      "en-IN": "English",
      "hi-IN": "Hindi",
      "ta-IN": "Tamil",
      "te-IN": "Telugu",
      "bn-IN": "Bengali",
      "or-IN": "Odia",
    };
    speak(`You have selected ${names[lang]}. Let's begin!`, lang);
    setData((prev) => ({ ...prev, language: lang }));
    setTimeout(() => setStep(0), 800);
  };

  const handleAnswer = async (answer) => {
    if (step < 0) return;
    const key = stepKeys[step] || `extra_${step}`;
    const translated = language === "en-IN" ? answer : await translateText(answer, language);

    const updatedData = {
      ...data,
      [key]: { answer: translated },
      language,
    };
    setData(updatedData);

    const currentQs = questions[language] || [];
    const isLastStep = step === currentQs.length - 1;

    if (!isLastStep) {
      setStep(step + 1);
      return;
    }

    // Last step — Generate resume
    await speak(await translateText("Your resume is complete! Generating now...", language), language);

    const payload = Object.fromEntries(
      Object.entries(updatedData).map(([k, v]) => [k, v.answer || ""])
    );

    const result = await generateResume(payload);
    if (result) {
      setData((prev) => ({ ...prev, generated: result }));
      await speak(await translateText("Your resume is ready! Redirecting to templates...", language), language);
      navigate("/templates");
    } else {
      await speak(await translateText("Sorry, something went wrong. Please try again.", language), language);
    }
  };

  const handleBack = () => {
    if (step === 0) return setStep(-1);
    setStep((s) => s - 1);
  };

  const currentQs = questions[language] || [];
  const currentQ = step >= 0 ? currentQs[step] : null;

  // Speak each question
  useEffect(() => {
    if (currentQ?.text) speak(currentQ.text, language);
  }, [step, language, currentQ]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-pink-800 flex flex-col items-center justify-center text-white px-4">
      {step === -1 ? (
        // 🌍 Language Selection
        <div className="bg-gray-900/90 p-8 rounded-2xl text-center shadow-lg max-w-xl animate-fadeIn">
          <h1 className="text-3xl mb-6 text-pink-400 font-semibold">Welcome to GearUp GPT</h1>
          <p className="mb-4 text-gray-300">Please select your preferred language:</p>
          <div className="flex flex-wrap gap-4 justify-center">
            {[
              { code: "en-IN", label: "English" },
              { code: "hi-IN", label: "हिंदी" },
              { code: "ta-IN", label: "தமிழ்" },
              { code: "te-IN", label: "తెలుగు" },
              { code: "bn-IN", label: "বাংলা" },
              { code: "or-IN", label: "ଓଡ଼ିଆ" },
            ].map((l) => (
              <button
                key={l.code}
                onClick={() => handleLanguageSelect(l.code)}
                className="bg-pink-600 hover:bg-pink-700 px-6 py-3 rounded-xl text-lg"
              >
                {l.label}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <>
          {/* Progress Stepper */}
          <div className="w-full max-w-3xl mb-6">
            <Stepper currentStep={step} totalSteps={currentQs.length} />
          </div>

          {/* Question Area */}
          <div className="w-full max-w-2xl bg-gray-900/80 border border-pink-600/40 rounded-2xl shadow-2xl p-8 text-center backdrop-blur-md animate-fadeIn">
            <h1 className="text-3xl font-semibold mb-4 text-pink-400">Resume Builder AI</h1>

            <p className="text-gray-300 mb-4 font-medium">
              Question {step + 1} of {currentQs.length}
            </p>

            <VoiceInput
              key={step}
              question={currentQ || "No question"}
              onAnswer={handleAnswer}
              language={language}
            />

            <div className="flex justify-between mt-6">
              <button
                onClick={handleBack}
                className="px-4 py-2 rounded bg-gray-700 hover:bg-gray-600"
              >
                ⬅️ Back
              </button>
              <button
                onClick={() => handleAnswer("")}
                className="px-4 py-2 rounded bg-pink-600 hover:bg-pink-700"
              >
                Skip ➡️
              </button>
            </div>

            {step > 1 && (
              <button
                onClick={() => navigate("/templates", { state: { previousData: data } })}
                className="mt-6 text-sm text-pink-400 hover:text-pink-300 underline"
              >
                👀 Preview Current Progress
              </button>
            )}
          </div>

          <div className="mt-6 text-gray-400 text-sm">
            Step {step + 1} of {currentQs.length}
          </div>
        </>
      )}
    </div>
  );
}

/* 🔥 Smooth fade animation */
