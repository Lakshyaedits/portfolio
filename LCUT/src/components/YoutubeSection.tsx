import { Card } from "@/components/ui/card";
import { Play, Eye, X } from "lucide-react";
import { useState } from "react";

const youtubeProjects = [
  {
    id: 1,
    title: "Clean Minimal Style",
    preview: "/youtube/video1.mov",
    video: "/youtube/video1.mov",
  },
  {
    id: 2,
    title: "Gaming Style",
    preview: "/youtube/video2.mp4",
    video: "/youtube/video2.mp4",
  },
];

export const YoutubeSection = () => {
  const [activeVideo, setActiveVideo] = useState(null);

  return (
    <section className="py-24 px-4 bg-secondary/30" id="youtube">
      <div className="container mx-auto">

        
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold mb-4">
            <span className="text-primary">Youtube - </span> Talking Head
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Engaging talking head videos with dynamic editing styles for YouTube
          </p>
        </div>

        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {youtubeProjects.map((project) => (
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
                  <div className="w-20 h-20 rounded-full bg-primary/90 flex items-center justify-center shadow-glow">
                    <Play className="w-8 h-8 text-primary-foreground ml-1" fill="currentColor" />
                  </div>
                </div>

               
            
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold mb-3">{project.title}</h3>
                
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
              className="w-[90%] max-w-5xl rounded-xl"
            />
          </div>
        )}

      </div>
    </section>
  );
};
