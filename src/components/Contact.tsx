import { MapPin, Phone, Mail, Navigation } from "lucide-react";
import { Button } from "@/components/ui/button";

const Contact = () => {
  const address = "Via Giuseppe Ungaretti, 10, 20871 Vimercate MB, Italia";
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("E.C.Fo.P. Bakery Cafe Vimercate")}`;

  return (
    <section id="contact" className="py-24 px-4 bg-background">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-accent font-body text-sm tracking-[0.2em] uppercase mb-3">
            Vieni a Trovarci
          </p>
          <h2 className="font-display text-4xl md:text-5xl text-foreground mb-4">
            Dove Siamo
          </h2>
          <p className="font-body text-muted-foreground max-w-xl mx-auto">
            Il nostro bar pasticceria si trova nel cuore di Vimercate, facilmente raggiungibile.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Map Embed */}
          <div className="rounded-2xl overflow-hidden shadow-card h-[400px] bg-muted">
            <iframe
              title="Posizione E.C.Fo.P. - Bakery Cafe"
              src="https://www.google.com/maps/embed/v1/place?key=AIzaSyBFw0Qbyq9zTFTd-tUY6dZWTgaQzuU17R8&q=E.C.Fo.P.+Bakery+Cafe,Vimercate,Italy&zoom=17"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          
          {/* Contact Info */}
          <div className="space-y-8">
            {/* Address Card */}
            <div className="bg-card rounded-xl p-6 shadow-soft">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <MapPin className="h-5 w-5 text-accent" />
                </div>
                <div>
                  <h3 className="font-display text-xl text-foreground mb-2">Indirizzo</h3>
                  <p className="font-body text-muted-foreground mb-4">{address}</p>
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => window.open(mapsUrl, "_blank")}
                  >
                    <Navigation className="mr-2 h-4 w-4" />
                    Ottieni indicazioni
                  </Button>
                </div>
              </div>
            </div>
            
            {/* Phone */}
            <div className="bg-card rounded-xl p-6 shadow-soft">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <Phone className="h-5 w-5 text-accent" />
                </div>
                <div>
                  <h3 className="font-display text-xl text-foreground mb-2">Telefono</h3>
                  <p className="font-body text-muted-foreground">
                    Contattaci per ordini e informazioni
                  </p>
                </div>
              </div>
            </div>
            
            {/* Rating */}
            <div className="bg-gradient-warm rounded-xl p-6">
              <div className="text-center">
                <div className="flex items-center justify-center gap-1 mb-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <svg
                      key={star}
                      className={`w-6 h-6 ${star <= 4 ? "text-accent-foreground" : "text-accent-foreground/50"}`}
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="font-display text-2xl text-accent-foreground font-semibold">4.6 / 5</p>
                <p className="font-body text-sm text-accent-foreground/80">30+ recensioni su Google</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
