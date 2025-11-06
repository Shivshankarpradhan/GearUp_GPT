// src/context/ResumeContext.jsx
import { createContext, useState } from "react";

export const ResumeContext = createContext();

export function ResumeProvider({ children }) {
  const [data, setData] = useState({
    name: { answer: "" },
    email: { answer: "" },
    job: { answer: "" },           // <-- added job
    education: { answer: "" },
    experience: { answer: "" },
    skills: { answer: "" },
    projects: { answer: "" },
    summary: { answer: "" },
    language: "en-IN",             // current selected language code
  });

  return (
    <ResumeContext.Provider value={{ data, setData }}>
      {children}
    </ResumeContext.Provider>
  );
}

