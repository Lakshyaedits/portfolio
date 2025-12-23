import { LandingHero } from "@/components/LandingHero";
import { Resume } from "@/components/Resume";
import { ReelsSection } from "@/components/ReelsSection";
import { YoutubeSection } from "@/components/YoutubeSection";
import { MotionSection } from "@/components/MotionSection";
import { DVCSection } from "@/components/DVCSection";
import { Contact } from "@/components/Contact";

const Index = () => {
  return (
    <div className="min-h-screen">
      <LandingHero />
      <Resume />
      <ReelsSection />
      <YoutubeSection />
      <MotionSection />
      <DVCSection />
      <Contact />
    </div>
  );
};

export default Index;
