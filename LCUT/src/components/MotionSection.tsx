import { Card } from "@/components/ui/card";
import { Play, X } from "lucide-react";
import { useState } from "react";

const motionProjects = [
  {
    id: 1,
    title: "Blinkit Commercial",
    category: "Logo Animation",
    preview: "/motion/video1.mp4",
    video: "/motion/video1.mp4",
  },
  {
    id: 2,
    title: "SAAS Commercial",
    category: "Motion Graphics",
    preview: "/motion/video2.mp4",
    video: "/motion/video2.mp4",
  },
];

export const MotionSection = () => {
  const [activeVideo, setActiveVideo] = useState(null);

  return (
    <section className="py-24 px-4 bg-secondary/30" id="motion">
      <div className="container mx-auto">

        
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold mb-4">
            <span className="text-primary">Brand Motion</span> Design
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Creative animated graphics and visual effects for brands
          </p>
        </div>

        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {motionProjects.map((project) => (
            <Card
              key={project.id}
              onClick={() => setActiveVideo(project.video)}
              className="group relative overflow-hidden cursor-pointer bg-gradient-card"
            >
              
              <div className="relative aspect-video overflow-hidden">
                <video
                  src={project.preview}
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover"
                />

                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition" />

                
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-16 h-16 rounded-full bg-primary/90 flex items-center justify-center">
                    <Play className="w-7 h-7 text-primary-foreground ml-1" fill="currentColor" />
                  </div>
                </div>
              </div>

              <div className="p-6">
                <div className="text-sm text-primary mb-2">{project.category}</div>
                <h3 className="text-xl font-bold">{project.title}</h3>
              </div>
            </Card>
          ))}
        </div>

        
        {activeVideo && (
          <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center">
            <button
              onClick={() => setActiveVideo(null)}
              className="absolute top-6 right-6 text-white"
            >
              <X size={32} />
            </button>

            <video
              src={activeVideo}
              controls
              autoPlay
              className="w-[90%] max-w-4xl rounded-xl"
            />
          </div>
        )}

      </div>
    </section>
  );
};
