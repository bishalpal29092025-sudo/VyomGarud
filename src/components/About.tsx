import heroDrone from "@/assets/hero-drone.jpg";

const About = () => {
  return (
    <section id="about" className="py-32 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-b from-secondary/20 via-transparent to-secondary/20"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(255,107,53,0.05),transparent_50%)]"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="order-2 lg:order-1">
            <div className="animate-slide-up" style={{ animationDelay: '0.1s' }}>
              <h2 className="text-4xl md:text-5xl font-bold mb-8">
                Our <span className="text-primary drop-shadow-[0_0_20px_rgba(255,107,53,0.4)]">Mission</span>
              </h2>
            </div>
            <div className="animate-slide-up" style={{ animationDelay: '0.3s' }}>
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-6">
                VyomGarud is at the forefront of unmanned aerial vehicle technology, 
                delivering cutting-edge drone systems for defense, surveillance, and reconnaissance operations.
              </p>
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
                We combine military-grade precision with advanced autonomous capabilities to provide 
                reliable, mission-critical solutions that redefine aerial superiority.
              </p>
            </div>
          </div>

          {/* Image Content */}
          <div className="order-1 lg:order-2">
            <div className="relative group animate-slide-up" style={{ animationDelay: '0.2s' }}>
              {/* Glow Effect */}
              <div className="absolute -inset-4 bg-primary/20 rounded-2xl blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              {/* Image Container */}
              <div className="relative rounded-2xl overflow-hidden border-2 border-primary/20 group-hover:border-primary/50 transition-all duration-500 shadow-xl">
                <img
                  src={heroDrone}
                  alt="VyomGarud UAV System"
                  className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-110"
                />
                {/* Overlay Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                {/* Floating Badge */}
                <div className="absolute top-6 right-6 bg-primary/90 backdrop-blur-sm px-4 py-2 rounded-full border border-primary/50 shadow-glow">
                  <span className="text-sm font-semibold text-primary-foreground">Advanced Technology</span>
                </div>
              </div>

              {/* Decorative Elements */}
              <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-primary/10 rounded-full blur-xl"></div>
              <div className="absolute -top-6 -right-6 w-32 h-32 bg-primary/5 rounded-full blur-2xl"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
