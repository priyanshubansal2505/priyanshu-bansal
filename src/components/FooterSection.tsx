import { Mail, Linkedin } from "lucide-react";

const FooterSection = () => {
  return (
    <footer id="contact" className="py-16 border-t border-border scroll-mt-14">
      <div className="container max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-serif mb-4">Let's Connect</h2>
        <p className="text-muted-foreground mb-8 max-w-md mx-auto">
          Open to internship opportunities in digital marketing, brand communication, or content development.
        </p>
        <div className="flex justify-center gap-6">
          <a
            href="mailto:priyanshubansal3031@gmail.com"
            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <Mail className="w-4 h-4" />
            Email
          </a>
          <a
            href="https://www.linkedin.com/in/priyanshu-bansal-profile"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <Linkedin className="w-4 h-4" />
            LinkedIn
          </a>
        </div>
        <p className="text-xs text-muted-foreground mt-12">
          © {new Date().getFullYear()} Priyanshu Bansal. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default FooterSection;
