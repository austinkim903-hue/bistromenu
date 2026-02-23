import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import MenuSection from "@/components/MenuSection";
import DrinksHighlight from "@/components/DrinksHighlight";

import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <About />
      <MenuSection />
      <DrinksHighlight />
      
      <Footer />
    </div>
  );
};

export default Index;
