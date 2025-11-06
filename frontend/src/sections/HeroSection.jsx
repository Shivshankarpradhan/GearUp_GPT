import { CheckIcon, ChevronRightIcon, VideoIcon } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import TiltedImage from "../components/TiltImage";

export default function HeroSection() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    setIsLoggedIn(!!token);
  }, []);

  const handleGetStarted = () => {
    if (isLoggedIn) {
      navigate("/resume-builder");
    } else {
      navigate("/signup");
    }
  };

  return (
    <div className="relative flex flex-col items-center justify-center px-4 md:px-16 lg:px-24 xl:px-32">
      {/* Background Blur Circle */}
      <div className="absolute top-32 -z-10 left-1/4 w-72 h-72 bg-pink-600 blur-[300px]"></div>

      {/* New Trial Banner */}
      <motion.a
        href="#"
        className="group flex items-center gap-2 rounded-full p-1 pr-3 mt-44 text-pink-100 bg-pink-200/15"
        initial={{ y: -20, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{
          delay: 0.2,
          type: "spring",
          stiffness: 320,
          damping: 70,
          mass: 1,
        }}
      >
        <span className="bg-pink-800 text-white text-xs px-3.5 py-1 rounded-full">
          NEW
        </span>
        <p className="flex items-center gap-1 text-sm md:text-base">
          <span>Try 30 days free trial option</span>
          <ChevronRightIcon
            size={16}
            className="group-hover:translate-x-0.5 transition duration-300"
          />
        </p>
      </motion.a>

      {/* Heading */}
      <motion.h1
        className="text-4xl md:text-6xl lg:text-7xl font-semibold max-w-3xl text-center text-white mt-8"
        initial={{ y: 50, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ type: "spring", stiffness: 240, damping: 70, mass: 1 }}
      >
        Build Your Professional Resume
      </motion.h1>

      <motion.p
        className="text-lg md:text-xl text-center text-pink-200 max-w-2xl mt-4"
        initial={{ y: 50, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{
          delay: 0.2,
          type: "spring",
          stiffness: 320,
          damping: 70,
          mass: 1,
        }}
      >
        Voice-powered AI Assistant for Blue-Collar Professionals
      </motion.p>

      <motion.p
        className="text-base md:text-lg text-center text-slate-200 max-w-2xl mt-6"
        initial={{ y: 50, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{
          delay: 0.3,
          type: "spring",
          stiffness: 320,
          damping: 70,
          mass: 1,
        }}
      >
        Create ATS-friendly resumes in minutes with our conversational AI. No typing required—just speak naturally, and we'll help you showcase your skills and experience.
      </motion.p>

      {/* Buttons */}
      <motion.div
        className="flex flex-col md:flex-row items-center gap-4 mt-8"
        initial={{ y: 50, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ type: "spring", stiffness: 320, damping: 70, mass: 1 }}
      >
        <button
          onClick={handleGetStarted}
          className="bg-pink-600 hover:bg-pink-700 text-white rounded-full px-7 py-3 md:h-11 text-center transition"
        >
          Get Started
        </button>

        <button className="flex items-center gap-2 border border-pink-900 hover:bg-pink-950/50 transition rounded-full px-6 py-3 md:h-11">
          <VideoIcon strokeWidth={1} />
          <span>Watch Demo</span>
        </button>
      </motion.div>

      <TiltedImage />
    </div>
  );
}
