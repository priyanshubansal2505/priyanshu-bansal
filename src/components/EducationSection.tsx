const education = [
  {
    degree: "Bachelor of Business Administration (BBA)",
    field: "Business Administration & Management",
    school: "Geeta University, Panipat",
    period: "Aug 2024 – Jul 2027",
  },
  {
    degree: "Bachelor of Computer Applications (BCA)",
    field: "Computer Applications",
    school: "Panipat Institute of Engineering & Technology",
    period: "Aug 2019 – Jul 2022",
  },
];

const awards = [
  "GUVI — Guinness World Record Event Participant",
  "Canva Design Milestone — 10 Designs",
  "Agile Adoption Report Contributor (2021 & 2022)",
  "Lifelong Learning Achiever",
];

const EducationSection = () => {
  return (
    <section id="education" className="py-24 scroll-mt-14">
      <div className="container max-w-4xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-serif mb-16">Education & Awards</h2>

        <div className="space-y-10 mb-16">
          {education.map((edu, i) => (
            <div key={i} className="grid md:grid-cols-[200px_1fr] gap-4 md:gap-8">
              <p className="text-sm text-muted-foreground">{edu.period}</p>
              <div>
                <h3 className="text-lg font-semibold font-sans">{edu.degree}</h3>
                <p className="text-sm text-muted-foreground mt-1">{edu.field}</p>
                <p className="text-sm text-muted-foreground">{edu.school}</p>
              </div>
            </div>
          ))}
        </div>

        <h3 className="text-sm font-semibold uppercase tracking-widest text-muted-foreground mb-4 font-sans">
          Honors & Awards
        </h3>
        <ul className="space-y-2">
          {awards.map((award, i) => (
            <li key={i} className="text-sm text-muted-foreground pl-4 relative before:content-[''] before:absolute before:left-0 before:top-2 before:w-1.5 before:h-1.5 before:rounded-full before:bg-border">
              {award}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default EducationSection;
