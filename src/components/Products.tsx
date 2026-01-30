import cappuccinoImg from "@/assets/cappuccino.jpg";
import pastriesImg from "@/assets/pastries.jpg";
import breadImg from "@/assets/bread.jpg";
import { Pizza, Wheat, Sandwich } from "lucide-react";

const products = [
  {
    title: "Pizzette & Focacce",
    description: "Pizzette fragranti appena sfornate e focacce morbide con olio extravergine, preparate ogni giorno con impasto artigianale.",
    image: pastriesImg,
    icon: Pizza,
  },
  {
    title: "Pane Fresco",
    description: "Pane a lievitazione naturale, ciabatte croccanti, filoni e specialità da forno cotti nel nostro laboratorio.",
    image: breadImg,
    icon: Wheat,
  },
  {
    title: "Panini & Snack",
    description: "Panini farciti, tramezzini e snack salati perfetti per una pausa pranzo veloce e gustosa.",
    image: cappuccinoImg,
    icon: Sandwich,
  },
];

const Products = () => {
  return (
    <section id="products" className="py-24 px-4 bg-background">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-accent font-body text-sm tracking-[0.2em] uppercase mb-3">
            Le Nostre Specialità
          </p>
          <h2 className="font-display text-4xl md:text-5xl text-foreground mb-4">
            Prodotti Artigianali
          </h2>
          <p className="font-body text-muted-foreground max-w-2xl mx-auto">
            Ogni giorno prepariamo con passione dolci e prodotti da forno seguendo le ricette della tradizione italiana.
          </p>
        </div>
        
        {/* Products Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <div 
              key={product.title}
              className="group bg-card rounded-2xl overflow-hidden shadow-card hover:shadow-hover transition-all duration-500 hover:-translate-y-2"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              {/* Image */}
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={product.image} 
                  alt={product.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                {/* Icon Badge */}
                <div className="absolute top-4 right-4 w-12 h-12 bg-gradient-warm rounded-full flex items-center justify-center shadow-lg">
                  <product.icon className="h-5 w-5 text-accent-foreground" />
                </div>
              </div>
              
              {/* Content */}
              <div className="p-6">
                <h3 className="font-display text-2xl text-foreground mb-3">
                  {product.title}
                </h3>
                <p className="font-body text-muted-foreground leading-relaxed">
                  {product.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Products;
