import { Coffee, Menu, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
    setIsOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a href="/" className="flex items-center gap-2">
            <div className="w-9 h-9 bg-gradient-warm rounded-full flex items-center justify-center">
              <Coffee className="h-4 w-4 text-accent-foreground" />
            </div>
            <span className="font-display text-lg text-foreground">
              ECFoP Velasca
            </span>
          </a>
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <button 
              onClick={() => scrollToSection("products")}
              className="font-body text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Prodotti
            </button>
            <button 
              onClick={() => scrollToSection("hours")}
              className="font-body text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Orari
            </button>
            <button 
              onClick={() => scrollToSection("contact")}
              className="font-body text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Contatti
            </button>
          </nav>
          
          {/* CTA Button */}
          <Button 
            variant="warm" 
            size="sm"
            className="hidden md:flex"
            onClick={() => scrollToSection("contact")}
          >
            Vieni a Trovarci
          </Button>
          
          {/* Mobile Menu Button */}
          <button 
            className="md:hidden p-2"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? (
              <X className="h-6 w-6 text-foreground" />
            ) : (
              <Menu className="h-6 w-6 text-foreground" />
            )}
          </button>
        </div>
        
        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden py-4 border-t border-border">
            <nav className="flex flex-col gap-4">
              <button 
                onClick={() => scrollToSection("products")}
                className="font-body text-foreground py-2"
              >
                Prodotti
              </button>
              <button 
                onClick={() => scrollToSection("hours")}
                className="font-body text-foreground py-2"
              >
                Orari
              </button>
              <button 
                onClick={() => scrollToSection("contact")}
                className="font-body text-foreground py-2"
              >
                Contatti
              </button>
              <Button 
                variant="warm" 
                className="mt-2"
                onClick={() => scrollToSection("contact")}
              >
                Vieni a Trovarci
              </Button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;
