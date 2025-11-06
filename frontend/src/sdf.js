import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";

// Import translation files
import en from "./locals/en/translation.json";
import hi from "./locals/hi/translation.json";
import or from "./locals/or/translation.json";


i18n
  .use(LanguageDetector) // detects browser or saved language
  .use(initReactI18next)
  .init({
    resources: {
      en: { translation: en },
      hi: { translation: hi },
      or: { translation: or },
    
    },
    fallbackLng: "en",
    interpolation: { escapeValue: false },
  });

export default i18n;
