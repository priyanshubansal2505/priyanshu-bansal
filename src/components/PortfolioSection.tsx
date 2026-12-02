import { useQuery } from "@tanstack/react-query";
import { fallbackProjects, fetchPortfolioProjects } from "@/lib/portfolio-data";

const PortfolioSection = () => {
  const { data: projects = fallbackProjects } = useQuery({
    queryKey: ["portfolio-projects"],
    queryFn: fetchPortfolioProjects,
    initialData: fallbackProjects,
  });

  return (
    <section id="portfolio" className="py-24 scroll-mt-14">
      <div className="container max-w-4xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-serif mb-4">Portfolio</h2>
        <p className="text-muted-foreground mb-16 max-w-xl">
          A selection of projects showcasing my work in digital marketing, graphic design, and AI-driven content creation.
        </p>
        <div className="grid sm:grid-cols-2 gap-6">
          {projects.map((project) => (
            <div
              key={project.title}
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
