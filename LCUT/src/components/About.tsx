import { Card } from "@/components/ui/card";
import { Film, Zap, Award, Users } from "lucide-react";

const stats = [
  { icon: Film, label: "Projects Completed", value: "150+" },
  { icon: Award, label: "Awards Won", value: "12" },
  { icon: Users, label: "Happy Clients", value: "80+" },
  { icon: Zap, label: "Years Experience", value: "8" },
];

export const About = () => {
  return (
    <section className="py-24 px-4 bg-secondary/30">
      <div className="container mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="animate-slide-up">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Bringing Stories to Life
            </h2>
            <p className="text-muted-foreground text-lg mb-6">
              With over 8 years of experience in video editing, I specialize in transforming raw footage into compelling narratives. From commercial content to documentaries, I bring technical expertise and creative vision to every project.
            </p>
            <p className="text-muted-foreground text-lg">
              My approach combines cutting-edge editing techniques with a deep understanding of storytelling, ensuring each frame serves the narrative and engages the audience.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6">
            {stats.map((stat, index) => (
              <Card 
                key={stat.label}
                className="p-6 bg-gradient-card border-border/50 hover:border-primary/50 transition-all duration-300 hover:shadow-card text-center"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <stat.icon className="w-10 h-10 mx-auto mb-4 text-primary" />
                <div className="text-3xl font-bold mb-2">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
