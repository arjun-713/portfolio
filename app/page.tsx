import { AboutSection } from "@/components/portfolio/about-section";
import { ContactSection } from "@/components/portfolio/contact-section";
import { ExperienceSection } from "@/components/portfolio/experience-section";
import { Hero } from "@/components/portfolio/hero";
import { PortfolioFooter } from "@/components/portfolio/portfolio-footer";
import { ProjectsSection } from "@/components/portfolio/projects-section";
import { ProofMarquee } from "@/components/portfolio/proof-marquee";
import { SkillsSection } from "@/components/portfolio/skills-section";
import { SiteHeader } from "@/components/site-header";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <ProofMarquee />
        <ProjectsSection />
        <ExperienceSection />
        <SkillsSection />
        <AboutSection />
        <ContactSection />
      </main>
      <PortfolioFooter />
    </>
  );
}
