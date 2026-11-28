import { Container } from "@/components/molecules/container";
import { BlogsSection } from "@/components/sections/blogs-section";
import { ExperienceSection } from "@/components/sections/experience-section";
import { GithubSection } from "@/components/sections/github-section";
import { HeroSection } from "@/components/sections/hero-section";
import { SocialsSection } from "@/components/sections/socials-section";
import * as Fade from "@/components/motion/fade";
import { SkillsSection } from "@/components/sections/skills-section";
import { HighlightsSection } from "@/components/sections/highlights-section";
import { OpenSourceSection } from "@/components/sections/open-source-section";
import { EducationSection } from "@/components/sections/education-section";

export const Homepage = () => {
  return (
    <Container className="pb-32">
      <Fade.Container className="space-y-16 md:space-y-24">
        <div className="space-y-4">
          <HeroSection />
          <GithubSection />
        </div>
        <HighlightsSection />
        <ExperienceSection />
        <OpenSourceSection />
        <SkillsSection />
        <BlogsSection />
        <EducationSection />
        <SocialsSection />
      </Fade.Container>
    </Container>
  );
};

export default Homepage;
