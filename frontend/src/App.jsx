import { Route, Routes } from "react-router-dom";
import HomePage from "./pages/HomePage";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import "./globals.css";
import LenisScroll from "./components/LenisScroll";
import Signup from "./sections/SignupSection";
import Login from "./sections/LoginSection";
import Resume from "./pages/ResumeBuilder";
import ResumeReview from "./pages/ResumeReviewpage";
import TemplateSelector from "./pages/Templatess";

import { ResumeProvider } from "./context/ResumeContext";

export default function App() {
  return (
    <ResumeProvider>

      <Navbar />
      <LenisScroll />
     


      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/resume-builder" element={<Resume />} />
        <Route path="/templates" element={<TemplateSelector />} />
        <Route path="/resume-preview/:id" element={<ResumeReview />} />
      </Routes>

      <Footer />
  
      
    </ResumeProvider>
  );
}
