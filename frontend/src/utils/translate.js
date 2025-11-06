export async function translateText(text, lang = "hi-IN") {
  try {
    // For demo, using LibreTranslate (free & no auth required)
    const res = await fetch("https://libretranslate.de/translate", {
      method: "POST",
      body: JSON.stringify({
        q: text,
        source: lang.split("-")[0], // e.g., "hi"
        target: "en",
        format: "text",
      }),
      headers: { "Content-Type": "application/json" },
    });

    const data = await res.json();
    return data.translatedText || text;
  } catch (err) {
    console.error("Translation error:", err);
    return text; // fallback
  }
}
