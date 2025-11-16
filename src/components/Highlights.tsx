import { CheckCircle } from "lucide-react";

const highlights = [
  "99.9% Mission Success Rate with proven reliability in critical operations",
  "24/7 Technical Support with dedicated engineering teams for rapid deployment assistance",
  "Modular Architecture enabling rapid configuration changes for diverse mission profiles"
];

const Highlights = () => {
  return (
    <section id="highlights" className="py-32 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-b from-secondary/20 via-transparent to-secondary/20"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,rgba(255,107,53,0.05),transparent_50%)]"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto">
          <div className="animate-slide-up" style={{ animationDelay: '0.1s' }}>
            <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
              Why Choose <span className="text-primary drop-shadow-[0_0_20px_rgba(255,107,53,0.4)]">VyomGarud</span>
            </h2>
          </div>
          <div className="space-y-6">
            {highlights.map((highlight, index) => (
              <div 
                key={index} 
                className="flex items-start gap-6 p-6 rounded-xl bg-card/50 border border-border/50 hover:border-primary/30 hover:bg-card/70 transition-all duration-300 hover:shadow-lg hover:-translate-x-2 animate-slide-up backdrop-blur-sm group"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <div className="shrink-0 mt-1">
                  <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center group-hover:bg-primary/30 group-hover:scale-110 transition-all duration-300">
                    <CheckCircle className="h-6 w-6 text-primary group-hover:scale-110 transition-transform duration-300" />
                  </div>
                </div>
                <p className="text-lg md:text-xl text-foreground leading-relaxed group-hover:text-primary/90 transition-colors duration-300">
                  {highlight}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Highlights;
