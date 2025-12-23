import { Card } from "@/components/ui/card";
import { Scissors, Sparkles, Video, Music } from "lucide-react";

const services = [
  {
    icon: Scissors,
    title: "Commercial Editing",
    description: "High-impact edits for brands, products, and marketing campaigns that drive results",
  },
  {
    icon: Video,
    title: "Documentary Production",
    description: "Compelling storytelling through careful narrative structure and pacing",
  },
  {
    icon: Music,
    title: "Music Videos",
    description: "Creative visual treatments synchronized perfectly with music and rhythm",
  },
  {
    icon: Sparkles,
    title: "Color Grading",
    description: "Professional color correction and grading for cinematic visual appeal",
  },
];

export const Services = () => {
  return (
    <section className="py-24 px-4">
      <div className="container mx-auto">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Services</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Comprehensive video editing solutions tailored to your needs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <Card 
              key={service.title}
              className="p-6 bg-gradient-card border-border/50 hover:border-primary/50 transition-all duration-300 hover:shadow-card group"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <service.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-3">{service.title}</h3>
              <p className="text-muted-foreground">{service.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
