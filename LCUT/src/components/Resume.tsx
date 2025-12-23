import profileImg from "@/assets/profile.png";
import davinciLogo from "@/assets/logos/davinci-resolve.jpeg";
import aeLogo from "@/assets/logos/after-effects.jpeg";

export const Resume = () => {
  return (
    <section className="min-h-screen bg-background py-20 px-6">
      <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-10">

        
        <div className="space-y-8">

          
          <div>
            <h1 className="text-4xl font-bold leading-tight">
              LAKSHYA<br />TOMAR
            </h1>
            <p className="uppercase tracking-wide text-sm text-muted-foreground mt-2">
              Video Editor
            </p>
          </div>

          
          <img
            src={profileImg}
            alt="Lakshya Tomar"
            className="w-full aspect-[3/4] rounded-md"
            loading="lazy"
          />

          
          <div>
            <h3 className="font-bold mb-3">Contact</h3>
            <p className="text-sm text-muted-foreground">Phone</p>
            <p className="mb-2">+91 82736-73620</p>
            <p className="text-sm text-muted-foreground">Email</p>
            <p>worklakshya41@gmail.com</p>
          </div>

          
          <div>
            <h3 className="font-bold mb-3">Education</h3>
            <p className="font-medium">GALGOTIAS COLLEGE</p>
            <p className="text-sm text-muted-foreground mb-2">
              2024–2028
            </p>
            <p className="font-medium">Senior High School</p>
            <p className="text-sm text-muted-foreground">
              2022–2023
            </p>
          </div>

        </div>

        
        <div className="md:col-span-2 space-y-10">

          
          <div>
            <h3 className="font-bold mb-4">About Me</h3>
            <p className="leading-relaxed text-muted-foreground">
              I am a video editor specializing in premium, engaging content for
              YouTube and Instagram. My editing style blends storytelling,
              design, and clear communication to create visually compelling and
              impactful videos. I focus on delivering content that not only
              looks great but connects with the audience.
            </p>
          </div>

          
          <div>
            <h3 className="font-bold mb-4">Learning & Certifications</h3>
            <ul className="space-y-2 text-muted-foreground">
              <li>Control Z – DaVinci Mastery</li>
              <li>Aaksh K Ravi – DaVinci Course</li>
              <li>Tharun Speaks Cohort</li>
              <li>Aevy TV Masterclass</li>
              <li>Videography Certificate (2023)</li>
            </ul>
          </div>

          
          <div>
            <h3 className="font-bold mb-4">Software</h3>
            <div className="flex gap-6 items-center">
              <img
                src={davinciLogo}
                alt="DaVinci Resolve"
                className="h-10 w-auto object-contain"
                loading="lazy"
              />
              <img
                src={aeLogo}
                alt="After Effects"
                className="h-10 w-auto object-contain"
                loading="lazy"
              />
            </div>
            <p className="mt-3 text-sm text-muted-foreground">
              And industry-relevant AI tools: ChatGPT, Sora, Veed.io, and more
            </p>
          </div>

          
          <div>
            <h3 className="font-bold mb-4">Expertise</h3>
            <div className="grid grid-cols-2 gap-y-2 text-muted-foreground">
              <span>Long Form Content</span>
              <span>Talking Head Videos</span>
              <span>Tutorial Videos</span>
              <span>Podcast Editing</span>
              <span>Case Study Videos</span>
              <span>Short Form Content</span>
              <span>Tips & Tricks Reels</span>
              <span>Product Review Reels</span>
              <span>2D Animation</span>
              <span>Vlogs</span>
              <span>Reaction & Review</span>
              <span>Clean & Minimal Edits</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
