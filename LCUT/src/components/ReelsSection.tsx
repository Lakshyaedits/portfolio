import { Card } from "@/components/ui/card";
import { Play, X } from "lucide-react";
import { useState } from "react";

const reels = [
  {
    id: 1,
    title: "Talking Head Reels",
    video: "/reels/reel1.mp4",
  },
  {
    id: 2,
    title: "Faceless Reels",
    video: "/reels/reel2.mp4",
  },
  {
    id: 3,
    title: "Brand Promotion",
    video: "/reels/reel3.mp4",
  },
  {
    id: 4,
    title: "Talking Head",
    video: "/reels/reel4.mp4",
  },
];

export const ReelsSection = () => {
  const [activeReel, setActiveReel] = useState(null);

  return (
    <section className="py-24 px-4" id="reels">
      <div className="container mx-auto">

        
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold mb-4">
            Reels / <span className="text-primary">TikTok</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Short-form vertical content optimized for social media engagement
          </p>
        </div>

        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {reels.map((reel) => (
            <Card
              key={reel.id}
              onClick={() => setActiveReel(reel)}
              className="group relative overflow-hidden cursor-pointer bg-gradient-card border-border/50 hover:border-primary/50 transition-all hover:shadow-card"
            >
              <div className="relative aspect-[9/16] overflow-hidden">
                
                <video
                  src={reel.video}
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover"
                />

                
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition" />

                
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-14 h-14 rounded-full bg-primary/90 flex items-center justify-center shadow-glow">
                    <Play
                      className="w-6 h-6 text-primary-foreground ml-1"
                      fill="currentColor"
                    />
                  </div>
                </div>

              </div>

              <div className="p-4">
                <h3 className="font-bold text-sm">{reel.title}</h3>
              </div>
            </Card>
          ))}
        </div>

        
        {activeReel && (
          <div className="fixed inset-0 z-50 bg-black flex items-center justify-center">
            
            
            <button
              onClick={() => setActiveReel(null)}
              className="absolute top-6 right-6 text-white z-50"
            >
              <X size={32} />
            </button>

            
            <div className="h-full max-h-screen aspect-[9/16] flex items-center">
              <video
                src={activeReel.video}
                autoPlay
                controls
                className="h-full w-auto max-h-screen object-contain"
              />
            </div>
          </div>
        )}

      </div>
    </section>
  );
};
