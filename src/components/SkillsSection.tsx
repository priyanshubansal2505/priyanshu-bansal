const skillCategories = [
  {
    title: "Marketing & Strategy",
    skills: ["Digital Marketing", "Content Strategy", "Campaign Execution", "Brand Communication", "Social Media Marketing"],
  },
  {
    title: "Design & Creative",
    skills: ["Graphic Design", "Canva", "Visual Hierarchy", "Layout Planning", "Brand Identity"],
  },
  {
    title: "Technology & AI",
    skills: ["Generative AI", "Prompt Engineering", "AI Marketing", "HTML", "MS Excel"],
  },
  {
    title: "Business & Finance",
    skills: ["Tally Prime", "GST Compliance", "ITR Filing", "Financial Accounting", "Bookkeeping"],
  },
];

const certifications = [
  "Fundamentals of Digital Marketing",
  "Advanced Excel",
  "Machine Learning",
  "Growth Hacks for LinkedIn",
  "Android Basics & SDLC",
];

const SkillsSection = () => {
  return (
    <section id="skills" className="py-24 bg-secondary scroll-mt-14">
      <div className="container max-w-4xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-serif mb-16">Skills & Certifications</h2>

        <div className="grid sm:grid-cols-2 gap-10 mb-16">
          {skillCategories.map((cat, i) => (
            <div key={i}>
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
            {certifications.map((cert, i) => (
              <span
                key={i}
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
