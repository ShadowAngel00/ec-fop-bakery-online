import heroImage from "@/assets/hero-bakery.jpg";
import { Button } from "@/components/ui/button";
import { MapPin, Phone } from "lucide-react";

const Hero = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      
      {/* Overlay */}
      <div className="absolute inset-0 bg-hero-overlay" />
      
      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <p className="text-accent font-body text-sm md:text-base tracking-[0.3em] uppercase mb-4 animate-fade-in opacity-0" style={{ animationDelay: "0.2s" }}>
          Pasticceria & Caffetteria
        </p>
        
        <h1 className="font-display text-5xl md:text-7xl lg:text-8xl text-primary-foreground font-medium mb-6 animate-fade-in-up opacity-0" style={{ animationDelay: "0.4s" }}>
          ECFoP Velasca
        </h1>
        
        <p className="font-body text-primary-foreground/90 text-lg md:text-xl max-w-2xl mx-auto mb-8 leading-relaxed animate-fade-in-up opacity-0" style={{ animationDelay: "0.6s" }}>
          Dolci artigianali, caffè selezionato e atmosfera accogliente nel cuore di Vimercate
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up opacity-0" style={{ animationDelay: "0.8s" }}>
          <Button 
            variant="warm" 
            size="lg"
            onClick={() => scrollToSection("products")}
            className="min-w-[180px]"
          >
            Scopri i Prodotti
          </Button>
          <Button 
            variant="outline-hero" 
            size="lg"
            onClick={() => scrollToSection("contact")}
            className="min-w-[180px]"
          >
            <MapPin className="mr-2 h-4 w-4" />
            Trovaci
          </Button>
        </div>
        
        {/* Quick Info */}
        <div className="mt-16 flex flex-col sm:flex-row items-center justify-center gap-8 text-primary-foreground/80 text-sm animate-fade-in opacity-0" style={{ animationDelay: "1s" }}>
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4 text-accent" />
            <span>Via Giuseppe Ungaretti, 10 - Vimercate</span>
          </div>
          <div className="flex items-center gap-2">
            <Phone className="h-4 w-4 text-accent" />
            <span>Lun-Ven: 09:00-13:30</span>
          </div>
        </div>
      </div>
      
      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-primary-foreground/40 rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-2 bg-primary-foreground/60 rounded-full" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
