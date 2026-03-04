import { ExternalLink } from "lucide-react";

const projects = [
  {
    title: "Social Media Campaign – Geeta University",
    category: "Digital Marketing",
    description:
      "Designed and executed a multi-platform social media campaign for university events, increasing engagement by 40% across Instagram and LinkedIn.",
    tags: ["Canva", "Instagram", "Content Strategy"],
  },
  {
    title: "AI-Powered Content Series",
    category: "Generative AI",
    description:
      "Developed a series of AI-generated marketing creatives using prompt engineering techniques, reducing content production time by 60%.",
    tags: ["ChatGPT", "Midjourney", "Prompt Engineering"],
  },
  {
    title: "Brand Identity – Student Club",
    category: "Graphic Design",
    description:
      "Created a complete brand identity system including logo, colour palette, and social templates for a campus student organization.",
    tags: ["Canva", "Branding", "Visual Identity"],
  },
  {
    title: "Internshala Campus Outreach",
    category: "Marketing",
    description:
      "Led campus-level outreach campaigns through email and WhatsApp, ranking among the top 4,000 ambassadors out of 21,000+ nationwide.",
    tags: ["Email Marketing", "WhatsApp", "Analytics"],
  },
];

const PortfolioSection = () => {
  return (
    <section id="portfolio" className="py-24 scroll-mt-14">
      <div className="container max-w-4xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-serif mb-4">Portfolio</h2>
        <p className="text-muted-foreground mb-16 max-w-xl">
          A selection of projects showcasing my work in digital marketing, graphic design, and AI-driven content creation.
        </p>
        <div className="grid sm:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <div
              key={i}
              className="group border border-border rounded-lg p-6 hover:border-foreground/20 transition-colors"
            >
              <p className="text-xs font-medium tracking-widest uppercase text-muted-foreground mb-3">
                {project.category}
              </p>
              <h3 className="text-lg font-semibold font-sans mb-2 group-hover:text-foreground transition-colors">
                {project.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag, j) => (
                  <span
                    key={j}
                    className="text-xs px-2.5 py-1 rounded-full bg-secondary text-secondary-foreground"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PortfolioSection;
