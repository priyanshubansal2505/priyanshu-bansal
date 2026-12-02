import { useEffect } from "react";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import ExperienceSection from "@/components/ExperienceSection";
import PortfolioSection from "@/components/PortfolioSection";
import SkillsSection from "@/components/SkillsSection";
import EducationSection from "@/components/EducationSection";
import FooterSection from "@/components/FooterSection";
import { recordPortfolioPageView } from "@/lib/portfolio-data";

const Index = () => {
  useEffect(() => {
    void recordPortfolioPageView();
  }, []);

  return (
    <main className="min-h-screen bg-background">
      <Header />
      <HeroSection />
      <ExperienceSection />
      <PortfolioSection />
      <SkillsSection />
      <EducationSection />
      <FooterSection />
    </main>
  );
};

export default Index;
