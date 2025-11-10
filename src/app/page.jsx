import HeroSection from "@/components/HeroSection";
import About from "@/components/About";
import Footer from "@/components/Footer"
import Internships from "@/components/Internships"
import Parttime from "@/components/Parttime";
import Contact from "@/components/Contact";

export default function HomePage() {
  return (
    <>
      <HeroSection /> 
      <About />   
      <Internships /> 
       <Parttime />
       <Contact />
      <Footer />   
    </>
  );
}
