import { Coffee } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center">
              <Coffee className="h-5 w-5 text-accent-foreground" />
            </div>
            <span className="font-display text-xl text-primary-foreground">
              ECFoP Velasca
            </span>
          </div>
          
          {/* Links */}
          <nav className="flex items-center gap-6">
            <a 
              href="#products" 
              className="font-body text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors"
            >
              Prodotti
            </a>
            <a 
              href="#hours" 
              className="font-body text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors"
            >
              Orari
            </a>
            <a 
              href="#contact" 
              className="font-body text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors"
            >
              Contatti
            </a>
          </nav>
          
          {/* Copyright */}
          <p className="font-body text-sm text-primary-foreground/60">
            © {currentYear} ECFoP Velasca. Tutti i diritti riservati.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
