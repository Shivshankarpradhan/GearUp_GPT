import React from "react";

export default function Stepper({ currentStep, totalSteps = 15 }) {
  // Default step names (you can also import from stepKeys if you want)
  const steps = [
    "Name", "Phone", "Email", "Location", "Job", "Experience",
    "Education", "Skills", "Equipment", "Licenses", "Industries",
    "Achievements", "Safety", "Strengths", "Traits"
  ].slice(0, totalSteps);

  return (
    <div className="w-full overflow-x-auto scrollbar-thin scrollbar-thumb-pink-700 scrollbar-track-gray-800 py-2">
      <div className="flex justify-start items-center gap-6 min-w-max px-2 flex-wrap sm:flex-nowrap">
        {steps.map((step, index) => (
          <div key={index} className="flex flex-col items-center min-w-[60px]">
            <div
              className={`w-10 h-10 flex items-center justify-center rounded-full border-2 text-sm
                ${index === currentStep
                  ? "bg-pink-600 text-white border-pink-600"
                  : index < currentStep
                  ? "bg-pink-400 text-white border-pink-400"
                  : "border-gray-500 text-gray-400"
                }`}
            >
              {index + 1}
            </div>
            <span className="text-[11px] mt-1 text-gray-300 text-center whitespace-nowrap">
              {step}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}


