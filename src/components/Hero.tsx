import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import heroDrone from "@/assets/hero-drone.jpg";

const Hero = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated Background Gradient */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-primary/5"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,107,53,0.1),transparent_70%)]"></div>
      </div>

      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroDrone} 
          alt="Advanced UAV System" 
          className="w-full h-full object-cover opacity-30 blur-[1px] scale-110 transition-transform duration-[20s] ease-out"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/90 to-background"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent"></div>
      </div>

      {/* Floating Particles Effect */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        {Array.from({ length: 20 }, (_, i) => {
          const positions = [
            { left: '10%', top: '20%', delay: '0s', duration: '5s' },
            { left: '20%', top: '60%', delay: '1s', duration: '6s' },
            { left: '30%', top: '40%', delay: '0.5s', duration: '7s' },
            { left: '40%', top: '80%', delay: '2s', duration: '5.5s' },
            { left: '50%', top: '30%', delay: '1.5s', duration: '6.5s' },
            { left: '60%', top: '70%', delay: '0.8s', duration: '5.8s' },
            { left: '70%', top: '25%', delay: '2.5s', duration: '6.2s' },
            { left: '80%', top: '55%', delay: '1.2s', duration: '7.2s' },
            { left: '15%', top: '75%', delay: '0.3s', duration: '5.3s' },
            { left: '25%', top: '15%', delay: '1.8s', duration: '6.8s' },
            { left: '35%', top: '85%', delay: '0.7s', duration: '5.7s' },
            { left: '45%', top: '45%', delay: '2.2s', duration: '6.3s' },
            { left: '55%', top: '65%', delay: '1.4s', duration: '7.4s' },
            { left: '65%', top: '35%', delay: '0.6s', duration: '5.6s' },
            { left: '75%', top: '90%', delay: '2.8s', duration: '6.8s' },
            { left: '85%', top: '50%', delay: '1.1s', duration: '5.9s' },
            { left: '5%', top: '50%', delay: '0.4s', duration: '7.1s' },
            { left: '90%', top: '20%', delay: '1.7s', duration: '6.1s' },
            { left: '12%', top: '90%', delay: '2.3s', duration: '5.4s' },
            { left: '95%', top: '75%', delay: '0.9s', duration: '6.7s' },
          ];
          const pos = positions[i] || { left: '50%', top: '50%', delay: '0s', duration: '6s' };
          return (
            <div
              key={i}
              className="absolute w-1 h-1 bg-primary/30 rounded-full animate-float"
              style={{
                left: pos.left,
                top: pos.top,
                animationDelay: pos.delay,
                animationDuration: pos.duration,
              }}
            />
          );
        })}
      </div>

      {/* Content */}
      <div className="container mx-auto px-6 relative z-10 text-center">
        <div className="max-w-4xl mx-auto animate-fade-in">
          <div className="mb-8 animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <h1 className="text-6xl md:text-8xl font-bold mb-6 tracking-tight">
              <span className="inline-block">Vyom</span>
              <span className="inline-block text-primary drop-shadow-[0_0_30px_rgba(255,107,53,0.5)]">Garud</span>
            </h1>
          </div>
          <p className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-2xl mx-auto leading-relaxed animate-slide-up" style={{ animationDelay: '0.4s' }}>
            Military-Grade UAV Systems. Precision Engineering. Advanced Autonomy.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center animate-slide-up" style={{ animationDelay: '0.6s' }}>
            <Button 
              size="lg" 
              onClick={() => scrollToSection("capabilities")}
              className="bg-gradient-primary hover:bg-gradient-primary text-primary-foreground px-10 py-7 text-lg font-semibold shadow-glow hover:shadow-glow-lg transition-all duration-300 hover:scale-110 hover:-translate-y-1 group"
            >
              <span className="flex items-center gap-2">
                Explore Systems
                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </span>
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              onClick={() => scrollToSection("contact")}
              className="border-2 border-primary/30 hover:border-primary/60 hover:bg-primary/10 px-10 py-7 text-lg font-semibold transition-all duration-300 hover:scale-110 hover:-translate-y-1 backdrop-blur-sm"
            >
              Contact Us
            </Button>
          </div>
        </div>

        {/* Enhanced Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-primary/50 rounded-full flex items-start justify-center p-2 backdrop-blur-sm">
            <div className="w-1.5 h-3 bg-primary rounded-full shadow-glow"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
