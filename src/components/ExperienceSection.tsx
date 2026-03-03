const experiences = [
  {
    role: "Digital Marketing Trainee",
    subtitle: "Graphic Designing & AI Marketing",
    company: "Geeta University",
    location: "Panipat, Haryana",
    period: "Jan 2025 – Present",
    points: [
      "Designed marketing materials including banners, social media posts, and promotional creatives using Canva",
      "Created brand-aligned visual assets and ad creatives using AI Marketing tools",
      "Applied prompt engineering techniques with generative AI to streamline content creation",
      "Earned certification after completing 10 original design projects",
    ],
  },
  {
    role: "Accounting & Taxation Intern",
    company: "Garg Piyush & Associates",
    location: "Shamli",
    period: "Jun 2025 – Jul 2025",
    points: [
      "Used Tally Prime 6.1 for bookkeeping and financial accounting",
      "Assisted with ITR filing and E-Way Bill generation under GST",
      "Worked on real-life business scenarios under a Chartered Accountant",
    ],
  },
  {
    role: "Campus Ambassador Intern",
    company: "Internshala (ISP 20–22)",
    location: "Shamli, Uttar Pradesh",
    period: "Nov 2020 – Jun 2021",
    points: [
      "Promoted training programs through email campaigns, WhatsApp groups, and campus events",
      "Ranked among the top 4,000 ambassadors nationwide out of 21,000+ participants",
    ],
  },
  {
    role: "Campus Marketing Officer",
    company: "Coding Ninjas",
    location: "Shamli, Uttar Pradesh",
    period: "Nov 2020 – Feb 2021",
    points: [
      "Led social media campaigns to drive student engagement",
      "Analyzed performance analytics to optimize outreach strategies",
    ],
  },
];

const ExperienceSection = () => {
  return (
    <section id="experience" className="py-24 scroll-mt-14">
      <div className="container max-w-4xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-serif mb-16">Experience</h2>
        <div className="space-y-14">
          {experiences.map((exp, i) => (
            <div key={i} className="grid md:grid-cols-[200px_1fr] gap-4 md:gap-8">
              <div className="text-sm text-muted-foreground">
                <p>{exp.period}</p>
                <p className="mt-1">{exp.location}</p>
              </div>
              <div>
                <h3 className="text-lg font-semibold font-sans">{exp.role}</h3>
                {exp.subtitle && (
                  <p className="text-sm text-muted-foreground mt-0.5">{exp.subtitle}</p>
                )}
                <p className="text-sm font-medium text-muted-foreground mt-1">{exp.company}</p>
                <ul className="mt-4 space-y-2">
                  {exp.points.map((point, j) => (
                    <li key={j} className="text-sm text-muted-foreground leading-relaxed pl-4 relative before:content-[''] before:absolute before:left-0 before:top-2 before:w-1.5 before:h-1.5 before:rounded-full before:bg-border">
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
