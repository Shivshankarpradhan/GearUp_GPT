// src/api/resumeApi.js
import axios from "axios";

export const generateResume = async (formData) => {
  try {
    const res = await axios.post("http://localhost:5000/api/resume/generate", formData, {
      headers: { "Content-Type": "application/json" },
      timeout: 120000,
    });
    // success -> return the data (caller will handle navigation)
    return res.data;
  } catch (err) {
    console.error("Error calling generateResume API:", err);
    return null;
  }
};
