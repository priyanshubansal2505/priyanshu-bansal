import { Mail, Linkedin, Phone, MapPin } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="min-h-[80vh] flex items-center">
      <div className="container max-w-4xl mx-auto px-6">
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
    </section>
  );
};

export default HeroSection;
