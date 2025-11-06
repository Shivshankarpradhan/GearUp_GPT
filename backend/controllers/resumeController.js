import openai from "../config/openaiConfig.js";

/**
 * Map of supported languages
 */
const languageMap = {
  "en-IN": "English",
  "hi-IN": "Hindi",
  "ta-IN": "Tamil",
  "te-IN": "Telugu",
  "bn-IN": "Bengali",
  "or-IN": "Odia",
};

/**
 * Generate a resume for blue-collar or skilled-trade workers
 */
export const generateResume = async (req, res) => {
  try {
    const {
      name = "",
      job = "",
      experience = "",
      skills = "",
      phone = "",
      email = "",
      language = "en-IN",
    } = req.body;

    const languageName = languageMap[language] || language || "English";

    // 🧰 Tailored prompt for BLUE-COLLAR / TRADE professionals
    const nativePrompt = `
You are a professional resume writer who specializes in creating resumes for blue-collar workers, technicians, and skilled tradespeople.

✏️ Write a clear, simple, and practical resume.

📋 Personal Details:
- Name: ${name}
- Job / Trade: ${job}
- Work Experience: ${experience}
- Skills / Tools Used: ${skills}
- Phone: ${phone}
- Email: ${email}

🌐 Language: Write the entire resume in **${languageName}**.

🎯 Guidelines:
- Keep it short, clear, and easy to read (for HR or factory hiring).
- Include a short professional summary (2–3 lines).
- Mention practical skills (tools, machinery, equipment, or driving licenses).
- Add 2–3 past work experiences (job title, company, years, key duties).
- Add education/training (even short courses or certifications).
- Add 2–3 achievements (e.g., “Completed 100+ installations”, “Zero safety issues”, etc.)
- Include a “languages” field (list spoken languages).
- Use a friendly, formal tone.
- Return **ONLY valid JSON** with the following structure:

{
  "name": "",
  "contact": {
    "phone": "",
    "email": ""
  },
  "summary": "",
  "skills": [],
  "experience": [
    { "title": "", "company": "", "years": "", "details": "" }
  ],
  "education": [
    { "degree": "", "institution": "", "years": "" }
  ],
  "achievements": [],
  "languages": []
}
`;

    // 1️⃣ Generate Resume in Native Language
    const nativeResponse = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: nativePrompt }],
      temperature: 0.4,
      response_format: { type: "json_object" },
    });

    const nativeResume = JSON.parse(nativeResponse.choices[0].message.content);

    // 2️⃣ Translate to English while keeping structure
    const englishPrompt = `
Translate the following resume JSON into English. Keep structure and field names identical.
Return only valid JSON.

${JSON.stringify(nativeResume, null, 2)}
`;

    const englishResponse = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: englishPrompt }],
      temperature: 0.4,
      response_format: { type: "json_object" },
    });

    const englishResume = JSON.parse(englishResponse.choices[0].message.content);

    // ✅ Return both bilingual versions
    return res.status(200).json({
      resume_native: nativeResume,
      resume_english: englishResume,
    });

  } catch (err) {
    console.error("❌ Error generating bilingual resume:", err);
    return res.status(500).json({
      error: "AI resume generation failed",
      details: err.message || "Unknown error",
    });
  }
};
