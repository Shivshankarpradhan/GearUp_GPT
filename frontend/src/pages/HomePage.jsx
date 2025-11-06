import HeroSection from "../sections/HeroSection";
import FeaturesSection from "../sections/FeaturesSection";
import TestimonialSection from "../sections/TestimonialSection";
import CTASection from "../sections/CTASection";
import HowItWorksSection from "../sections/HowWrokSection";
import ResumeTemplateSection from "../sections/ResumeTemplateSection";

export default function HomePage() {
    return (
        <>
            <HeroSection />
            <FeaturesSection />
            <HowItWorksSection/>
            <ResumeTemplateSection/>
            <TestimonialSection />
            <CTASection />
        </>
    );
}