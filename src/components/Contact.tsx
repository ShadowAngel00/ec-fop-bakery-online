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
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1397.2!2d9.367!3d45.617!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4786b8e5e8d0f8f7%3A0x8e6f9a4c5b3d2a1e!2sE.C.Fo.P.%20-%20Bakery%20Cafe!5e0!3m2!1sit!2sit!4v1700000000000!5m2!1sit!2sit"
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
