import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Gallery from "@/components/Gallery";
import Capabilities from "@/components/Capabilities";
import Highlights from "@/components/Highlights";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <About />
      <Gallery />
      <Capabilities />
      <Highlights />
      <Footer />
    </div>
  );
};

export default Index;
