import express from "express";
import openai from "../config/openaiConfig.js";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { nativeResume } = req.body;
    if (!nativeResume) return res.status(400).json({ error: "Missing native resume" });

    const translatePrompt = `
Translate the following JSON resume into English. 
Keep the same structure and field names. Return only valid JSON.

${JSON.stringify(nativeResume, null, 2)}
`;

    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: translatePrompt }],
      temperature: 0.4,
      response_format: { type: "json_object" },
    });

    const englishResume = JSON.parse(response.choices[0].message.content);
    res.json({ translatedResume: englishResume });
  } catch (err) {
    console.error("❌ Translation error:", err);
    res.status(500).json({ error: "Translation failed", details: err.message });
  }
});

export default router;
