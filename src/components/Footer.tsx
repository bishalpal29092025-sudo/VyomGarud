import { Mail, Phone, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const Footer = () => {
  return (
    <footer id="contact" className="bg-card border-t border-primary/20 py-20 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-t from-primary/5 via-transparent to-transparent"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 mb-12">
          {/* Contact Info */}
          <div className="animate-slide-up" style={{ animationDelay: '0.1s' }}>
            <h3 className="text-3xl font-bold mb-8">
              Get in <span className="text-primary drop-shadow-[0_0_20px_rgba(255,107,53,0.4)]">Touch</span>
            </h3>
            <div className="space-y-5">
              <div className="flex items-center gap-4 p-4 rounded-lg bg-background/50 hover:bg-background/70 border border-border/50 hover:border-primary/30 transition-all duration-300 group">
                <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center group-hover:bg-primary/30 group-hover:scale-110 transition-all duration-300">
                  <Phone className="h-5 w-5 text-primary" />
                </div>
                <span className="text-foreground group-hover:text-primary transition-colors duration-300">+91 8881444693</span>
              </div>
              <div className="flex items-center gap-4 p-4 rounded-lg bg-background/50 hover:bg-background/70 border border-border/50 hover:border-primary/30 transition-all duration-300 group">
                <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center group-hover:bg-primary/30 group-hover:scale-110 transition-all duration-300">
                  <Mail className="h-5 w-5 text-primary" />
                </div>
                <span className="text-foreground group-hover:text-primary transition-colors duration-300">contact@vyomgarud.com</span>
              </div>
              <div className="flex items-center gap-4 p-4 rounded-lg bg-background/50 hover:bg-background/70 border border-border/50 hover:border-primary/30 transition-all duration-300 group">
                <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center group-hover:bg-primary/30 group-hover:scale-110 transition-all duration-300">
                  <MapPin className="h-5 w-5 text-primary" />
                </div>
                <span className="text-foreground group-hover:text-primary transition-colors duration-300">India</span>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="animate-slide-up" style={{ animationDelay: '0.3s' }}>
            <h3 className="text-3xl font-bold mb-8">Request Information</h3>
            <div className="space-y-5">
              <Input 
                placeholder="Your Email" 
                type="email"
                className="bg-background border-border/50 focus:border-primary/50 focus:ring-primary/20 h-12 transition-all duration-300"
              />
              <Button className="w-full bg-gradient-primary hover:bg-gradient-primary text-primary-foreground shadow-glow hover:shadow-glow-lg transition-all duration-300 hover:scale-105 font-semibold py-6">
                Submit Inquiry
              </Button>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-8 border-t border-primary/20 text-center">
          <p className="text-muted-foreground">
            © {new Date().getFullYear()} VyomGarud. All rights reserved. | Advanced UAV Systems
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
