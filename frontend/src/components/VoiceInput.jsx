import React, { useState } from "react";
import { Mic, Send } from "lucide-react";
import { speak, listen } from "../utils/speech";

export default function VoiceInput({ question, onAnswer, language = "en-IN" }) {
  const [answer, setAnswer] = useState("");
  const [listening, setListening] = useState(false);

  const handleVoice = async () => {
    try {
      setListening(true);
      speak(question, language);
      await new Promise((r) => setTimeout(r, 1500));
      const result = await listen(language);
      setAnswer(result);
    } catch (err) {
      console.error(err);
    } finally {
      setListening(false);
    }
  };

  return (
    <div className="bg-gray-900/90 p-6 rounded-2xl shadow-xl w-full max-w-2xl mx-auto">
      <p className="text-gray-200 mb-3 text-lg">{question}</p>

      <div className="flex items-center gap-2">
        <input
          type="text"
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
          placeholder="Speak or type your answer..."
          className="flex-1 bg-black/50 text-white p-3 rounded-full border border-gray-700 outline-none"
        />
        <button
          onClick={handleVoice}
          className={`p-3 rounded-full ${
            listening ? "bg-pink-700" : "bg-pink-600"
          }`}
        >
          <Mic className="text-white" />
        </button>
        <button
          onClick={() => onAnswer(answer)}
          className="p-3 rounded-full bg-green-600 hover:bg-green-700"
        >
          <Send className="text-white" />
        </button>
      </div>
    </div>
  );
}
