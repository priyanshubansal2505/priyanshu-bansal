import { useQuery } from "@tanstack/react-query";
import { fallbackSkills, fetchPortfolioSkills } from "@/lib/portfolio-data";

const SkillsSection = () => {
  const { data: portfolioSkills = fallbackSkills } = useQuery({
    queryKey: ["portfolio-skills"],
    queryFn: fetchPortfolioSkills,
    initialData: fallbackSkills,
  });

  return (
    <section id="skills" className="py-24 bg-secondary scroll-mt-14">
      <div className="container max-w-4xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-serif mb-16">Skills & Certifications</h2>

        <div className="grid sm:grid-cols-2 gap-10 mb-16">
          {portfolioSkills.skillCategories.map((cat) => (
            <div key={cat.title}>
              <h3 className="text-sm font-semibold uppercase tracking-widest text-muted-foreground mb-4 font-sans">
                {cat.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {cat.skills.map((skill, j) => (
                  <span
                    key={j}
                    className="text-sm px-3 py-1.5 rounded-full bg-background text-foreground border border-border"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-widest text-muted-foreground mb-4 font-sans">
            Certifications
          </h3>
          <div className="flex flex-wrap gap-2">
            {portfolioSkills.certifications.map((cert) => (
              <span
                key={cert}
                className="text-sm px-3 py-1.5 rounded-full bg-background text-foreground border border-border"
              >
                {cert}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
