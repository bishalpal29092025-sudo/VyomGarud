import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Shield, Eye, Zap, Radio } from "lucide-react";

const capabilities = [
  {
    icon: Shield,
    title: "Defense Systems",
    description: "Military-grade UAVs designed for tactical defense operations with advanced payload integration and real-time threat assessment."
  },
  {
    icon: Eye,
    title: "ISR Solutions",
    description: "Intelligence, Surveillance, and Reconnaissance platforms delivering high-resolution imaging and persistent monitoring capabilities."
  },
  {
    icon: Zap,
    title: "Autonomous Flight",
    description: "AI-powered navigation systems enabling fully autonomous missions with obstacle avoidance and adaptive path planning."
  },
  {
    icon: Radio,
    title: "Secure Communications",
    description: "Encrypted data links and anti-jamming technology ensuring mission-critical communication integrity in contested environments."
  }
];

const Capabilities = () => {
  return (
    <section id="capabilities" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <div className="animate-slide-up" style={{ animationDelay: '0.1s' }}>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Core <span className="text-primary drop-shadow-[0_0_20px_rgba(255,107,53,0.4)]">Capabilities</span>
            </h2>
          </div>
          <div className="animate-slide-up" style={{ animationDelay: '0.3s' }}>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Advanced UAV systems engineered for the most demanding operational requirements
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {capabilities.map((capability, index) => {
            const Icon = capability.icon;
            return (
              <Card 
                key={index} 
                className="bg-gradient-card border-border/50 hover:border-primary/50 transition-all duration-500 hover:shadow-glow group cursor-pointer animate-slide-up hover:-translate-y-2 hover:scale-[1.02] relative overflow-hidden"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Hover Effect Background */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                <CardHeader className="relative z-10">
                  <div className="mb-4 w-14 h-14 rounded-xl bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center group-hover:from-primary/30 group-hover:to-primary/20 transition-all duration-300 group-hover:scale-110 group-hover:rotate-3 shadow-lg">
                    <Icon className="h-7 w-7 text-primary group-hover:scale-110 transition-transform duration-300" />
                  </div>
                  <CardTitle className="text-xl mb-3 group-hover:text-primary transition-colors duration-300">
                    {capability.title}
                  </CardTitle>
                  <CardDescription className="text-muted-foreground leading-relaxed">
                    {capability.description}
                  </CardDescription>
                </CardHeader>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Capabilities;
