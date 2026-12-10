import { useCallback, useEffect, useState } from "react";
import Navigation from "./components/navigation/Navigation";
import JourneyPreviewSection from "./components/navigation/JourneyPreviewSection";
import HeroSection from "./components/hero/HeroSection";
import AboutSection from "./components/about/AboutSection";
import ExpertiseSection from "./components/expertise/ExpertiseSection";
import ExploringSection from "./components/expertise/ExploringSection";
import ProjectsSection from "./components/projects/ProjectsSection";
import ProjectCaseStudy from "./components/projects/ProjectCaseStudy";
import ExperienceSection from "./components/experience/ExperienceSection";
import JourneySection from "./components/experience/JourneySection";
import AchievementsSection from "./components/achievements/AchievementsSection";
import CertificatesSection from "./components/certificates/CertificatesSection";
import EducationSection from "./components/education/EducationSection";
import BeyondCodeSection from "./components/beyond/BeyondCodeSection";
import ContactSection from "./components/contact/ContactSection";
import Footer from "./components/layout/Footer";
import DeveloperTerminal from "./components/shared/DeveloperTerminal";
import { navItems } from "./data/navigation";
import { useActiveSection } from "./hooks/useActiveSection";
import "./styles/App.css";

function App() {
  const [activeProject, setActiveProject] = useState(null);
  const [dark, setDark] = useState(() => {
    const saved = localStorage.getItem("theme");
    if (saved) return saved === "dark";
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  });
  const activeSection = useActiveSection(navItems);

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
    localStorage.setItem("theme", dark ? "dark" : "light");
  }, [dark]);

  const closeProject = useCallback(() => setActiveProject(null), []);

  return (
    <>
      <Navigation
        items={navItems}
        activeSection={activeSection}
        dark={dark}
        onToggleTheme={() => setDark((value) => !value)}
      />
      <main id="top">
        <HeroSection />
        <AboutSection />
        <JourneyPreviewSection />
        <ExpertiseSection />
        <ExploringSection />
        <ProjectsSection onOpenCaseStudy={setActiveProject} />
        <ExperienceSection />
        <JourneySection />
        <AchievementsSection />
        <CertificatesSection />
        <EducationSection />
        <BeyondCodeSection />
        <DeveloperTerminal />
        <ContactSection />
      </main>
      <Footer />
      {activeProject && (
        <ProjectCaseStudy project={activeProject} onClose={closeProject} />
      )}
    </>
  );
}

export default App;
