// utils/speech.js

export const speak = (text, lang = "en-IN") => {
  if ("speechSynthesis" in window) {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang;
    utterance.rate = 1;
    speechSynthesis.speak(utterance);
  }
};

export const listen = (lang = "en-IN") => {
  return new Promise((resolve, reject) => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      reject("Speech Recognition not supported");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = lang; // 👈 user language
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onresult = (event) => {
      if (event.results && event.results[0] && event.results[0][0]) {
        const result = event.results[0][0].transcript;
        console.log("Heard:", result);
        resolve(result);
      } else {
        reject("No speech detected");
      }
    };

    recognition.onerror = (err) => reject(err);
    recognition.start();
  });
};

