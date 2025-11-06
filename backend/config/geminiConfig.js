import { GoogleGenAI } from "@google/genai"; // <-- ❗️ MAKE SURE THIS LINE IS CORRECT
import dotenv from "dotenv";

dotenv.config();

// Initialize Gemini client with your API key
const genAI = new GoogleGenAI(process.env.GEMINI_API_KEY);

// Export the instance so controllers can use it
export default genAI;
console.log("✅ geminiConfig.js was reloaded!");