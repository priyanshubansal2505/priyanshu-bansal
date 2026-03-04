import { Mail, Linkedin, Phone, MapPin, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import profilePhoto from "@/assets/profile-photo.png";

const HeroSection = () => {
  return (
    <section id="about" className="min-h-[80vh] flex items-center pt-14">
      <div className="container max-w-4xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-center gap-10 md:gap-16">
          <div className="shrink-0">
            <img
              src={profilePhoto}
              alt="Priyanshu Bansal"
              className="w-40 h-40 md:w-52 md:h-52 rounded-full object-cover border-4 border-border shadow-sm"
            />
          </div>
          <div>
            <p className="text-sm font-medium tracking-widest uppercase text-muted-foreground mb-4">
              Digital Marketing · Graphic Design · AI
            </p>
            <h1 className="text-5xl md:text-7xl font-serif leading-tight mb-6">
              Priyanshu Bansal
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mb-8 leading-relaxed">
              BBA student at Geeta University with hands-on expertise in digital marketing, 
              graphic design, generative AI, and prompt engineering. Building brands through 
              strategy, creativity, and technology.
            </p>
            <div className="flex flex-wrap items-center gap-4 mb-6">
              <Button asChild variant="outline" size="sm">
                <a href="/resume.pdf" download>
                  <Download className="w-4 h-4" />
                  Download Resume
                </a>
              </Button>
            </div>
            <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
              <a
                href="mailto:priyanshubansal3031@gmail.com"
                className="flex items-center gap-2 hover:text-foreground transition-colors"
              >
                <Mail className="w-4 h-4" />
                priyanshubansal3031@gmail.com
              </a>
              <a
                href="https://www.linkedin.com/in/priyanshu-bansal-profile"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-foreground transition-colors"
              >
                <Linkedin className="w-4 h-4" />
                LinkedIn
              </a>
              <span className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                +91 9548404720
              </span>
              <span className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                Shamli, Uttar Pradesh
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
