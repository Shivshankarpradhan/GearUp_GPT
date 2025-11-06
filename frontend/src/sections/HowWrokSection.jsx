import { motion } from "motion/react";
import { ArrowUpRight, FileText, Mic, Send } from "lucide-react";
import SectionTitle from "../components/SectionTitle";

const workSteps = [
    {
        icon: <FileText size={32} />,
        title: "Step 1: Upload or Speak",
        description: "Upload your resume or start speaking naturally. Our AI will capture your details accurately.",
    },
    {
        icon: <Mic size={32} />,
        title: "Step 2: AI Conversion",
        description: "The voice-powered AI converts your spoken input into a professional, ATS-friendly resume format.",
    },
    {
        icon: <Send size={32} />,
        title: "Step 3: Download & Share",
        description: "Preview, edit, and download your resume. Share it directly with employers in minutes.",
    },
];

export default function HowItWorksSection() {
    return (
        <div id="work" className="px-4 md:px-16 lg:px-24 xl:px-32">
            <SectionTitle
                text1="How it Works"
                text2="Follow these simple steps"
                text3="Create your professional resume in minutes using AI."
            />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
                {workSteps.map((step, index) => (
                    <motion.div
                        key={index}
                        className="p-6 rounded-xl space-y-4 border border-slate-800 bg-slate-950 w-full text-center"
                        initial={{ y: 100, opacity: 0 }}
                        whileInView={{ y: 0, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.2, type: "spring", stiffness: 320, damping: 70, mass: 1 }}
                    >
                        <div className="flex items-center justify-center text-pink-500 mb-2">
                            {step.icon}
                        </div>
                        <h3 className="text-lg font-semibold text-white">{step.title}</h3>
                        <p className="text-slate-400">{step.description}</p>
                    </motion.div>
                ))}
            </div>
        </div>
    );
}
