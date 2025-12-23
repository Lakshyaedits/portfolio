import timelineBg from "@/assets/timeline-bg.jpg";

const categories = [
  { name: "Reels / Tiktok", href: "#reels" },
  { name: "Youtube - Talking Head", href: "#youtube" },
  { name: "Brand Motion Design", href: "#motion" },
  { name: "Cinematic Vlogs", href: "#dvc" },
];

export const LandingHero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background">
      
      <div 
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: `url(${timelineBg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />

      
      <div className="container relative z-10 mx-auto px-4">
        <div className="max-w-6xl mx-auto text-center">
          
          <div className="mb-8 animate-fade-in">
            <p className="text-sm md:text-base text-muted-foreground tracking-widest uppercase">
              VIDEO EDITOR | 2026
            </p>
          </div>

          
          <div className="mb-16 animate-scale-in">
            <h1 className="text-6xl md:text-9xl font-bold tracking-tight">
              <span className="bg-gradient-to-r from-primary via-foreground to-primary/60 bg-clip-text text-transparent">
                POrTFOLIO
              </span>
            </h1>
          </div>

          
          <nav className="flex flex-wrap justify-center gap-4 md:gap-12 animate-slide-up">
            {categories.map((category, index) => (
              <a 
                key={category.name} 
                href={category.href}
                className="text-lg md:text-xl font-semibold text-foreground/80 hover:text-primary transition-colors duration-300 relative after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-primary after:scale-x-0 after:origin-center after:transition-transform hover:after:scale-x-100"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {category.name}
              </a>
            ))}
          </nav>
        </div>
      </div>

      
      <div className="absolute top-1/4 left-10 w-32 h-32 bg-primary/5 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-1/4 right-10 w-40 h-40 bg-accent/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
    </section>
  );
};
