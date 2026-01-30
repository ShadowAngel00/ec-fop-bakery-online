import { Clock, CheckCircle, XCircle } from "lucide-react";

const schedule = [
  { day: "Lunedì", hours: "09:00 - 13:30", open: true },
  { day: "Martedì", hours: "09:00 - 13:30", open: true },
  { day: "Mercoledì", hours: "09:00 - 13:30", open: true },
  { day: "Giovedì", hours: "09:00 - 13:30", open: true },
  { day: "Venerdì", hours: "09:00 - 13:30", open: true },
  { day: "Sabato", hours: "09:00 - 14:00", open: true },
  { day: "Domenica", hours: "Chiuso", open: false },
];

const Hours = () => {
  const today = new Date().getDay();
  const dayIndex = today === 0 ? 6 : today - 1; // Adjust to match our array (Monday = 0)

  return (
    <section id="hours" className="py-24 px-4 bg-secondary">
      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-warm rounded-full mb-6">
            <Clock className="h-7 w-7 text-accent-foreground" />
          </div>
          <h2 className="font-display text-4xl md:text-5xl text-foreground mb-4">
            Orari di Apertura
          </h2>
          <p className="font-body text-muted-foreground">
            Ti aspettiamo per una pausa gustosa
          </p>
        </div>
        
        {/* Schedule Card */}
        <div className="bg-card rounded-2xl shadow-card overflow-hidden">
          <div className="divide-y divide-border">
            {schedule.map((item, index) => (
              <div 
                key={item.day}
                className={`flex items-center justify-between px-6 py-5 transition-colors ${
                  index === dayIndex ? "bg-accent/10" : ""
                }`}
              >
                <div className="flex items-center gap-4">
                  {item.open ? (
                    <CheckCircle className="h-5 w-5 text-accent" />
                  ) : (
                    <XCircle className="h-5 w-5 text-muted-foreground" />
                  )}
                  <span className={`font-body font-medium ${index === dayIndex ? "text-accent" : "text-foreground"}`}>
                    {item.day}
                    {index === dayIndex && (
                      <span className="ml-2 text-xs bg-accent text-accent-foreground px-2 py-0.5 rounded-full">
                        Oggi
                      </span>
                    )}
                  </span>
                </div>
                <span className={`font-body ${item.open ? "text-foreground" : "text-muted-foreground"}`}>
                  {item.hours}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hours;
