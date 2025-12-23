import { Card } from "@/components/ui/card";
import { Play, X } from "lucide-react";
import { useState } from "react";

const dvcProjects = [
  {
    id: 1,
    title: "Cinematic Travel Vlog",
    video: "/cinematic/video1.mp4",
  },
  {
    id: 2,
    title: "Aesthetic Visual Content",
    video: "/cinematic/video2.mp4",
  },
];

export const DVCSection = () => {
  const [activeVideo, setActiveVideo] = useState(null);

  return (
    <section className="py-24 px-4" id="dvc">
      <div className="container mx-auto">

        
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold mb-4">
            <span className="text-primary">Cinematic</span> Vlogs
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Professional interview and direct-to-camera content
          </p>
        </div>

        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {dvcProjects.map((project) => (
            <Card
              key={project.id}
              onClick={() => setActiveVideo(project)}
              className="group relative overflow-hidden bg-gradient-card border-border/50 hover:border-primary/50 transition-all cursor-pointer hover:shadow-card"
            >
              
              <div className="relative aspect-video overflow-hidden">
                <video
                  src={project.video}
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover"
                />

              
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition" />

                
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-16 h-16 rounded-full bg-primary/90 flex items-center justify-center shadow-glow">
                    <Play
                      className="w-7 h-7 text-primary-foreground ml-1"
                      fill="currentColor"
                    />
                  </div>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold">{project.title}</h3>
              </div>
            </Card>
          ))}
        </div>

        
        {activeVideo && (
          <div className="fixed inset-0 z-50 bg-black flex items-center justify-center">

            
            <button
              onClick={() => setActiveVideo(null)}
              className="absolute top-6 right-6 text-white z-50"
            >
              <X size={32} />
            </button>

            
            <div className="w-full max-w-6xl px-4">
              <video
                src={activeVideo.video}
                autoPlay
                controls
                className="w-full h-auto max-h-screen object-contain rounded-xl"
              />
            </div>
          </div>
        )}

      </div>
    </section>
  );
};
