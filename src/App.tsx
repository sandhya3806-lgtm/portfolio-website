import { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { DEFAULT_PORTFOLIO } from './data/defaultPortfolio';
import type { PortfolioData } from './types/portfolio';
import { triggerResumeDownload } from './utils/pdfGenerator';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { EducationSection } from './components/EducationSection';
import { SkillsSection } from './components/SkillsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ResumeSection } from './components/ResumeSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

const STORAGE_KEY = 'cs_student_portfolio_v1';
const SECTION_IDS = ['home', 'about', 'education', 'skills', 'projects', 'resume', 'contact'];

function loadSavedPortfolio(): PortfolioData {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PORTFOLIO;
    const parsed = JSON.parse(raw) as Partial<PortfolioData>;
    return {
      ...DEFAULT_PORTFOLIO,
      ...parsed,
      profile: { ...DEFAULT_PORTFOLIO.profile, ...parsed.profile },
      about: { ...DEFAULT_PORTFOLIO.about, ...parsed.about },
      education: { ...DEFAULT_PORTFOLIO.education, ...parsed.education },
      resume: { ...DEFAULT_PORTFOLIO.resume, ...parsed.resume },
      contact: { ...DEFAULT_PORTFOLIO.contact, ...parsed.contact },
      skills: Array.isArray(parsed.skills) ? parsed.skills : DEFAULT_PORTFOLIO.skills,
      projects: Array.isArray(parsed.projects) ? parsed.projects : DEFAULT_PORTFOLIO.projects,
    };
  } catch {
    return DEFAULT_PORTFOLIO;
  }
}

export default function App() {
  const [portfolio, setPortfolio] = useState<PortfolioData>(loadSavedPortfolio);
  const [isEditMode, setIsEditMode] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(portfolio));
    } catch {
      // Ignore storage quota errors if user uploads large files
    }
  }, [portfolio]);

  useEffect(() => {
    document.title = `${portfolio.profile.fullName} — Computer Science Student & Software Developer`;
  }, [portfolio.profile.fullName]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
    );

    for (const id of SECTION_IDS) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  const handleResetDefaults = () => {
    setPortfolio(DEFAULT_PORTFOLIO);
    setIsEditMode(false);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage error
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen portfolio-backdrop text-slate-100 flex flex-col">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-indigo-600 focus:text-white focus:text-sm focus:font-medium"
        >
          Skip to main content
        </a>

        <Navbar brandTitle={portfolio.profile.brandTitle} activeSection={activeSection} />

        <main id="main-content" className="flex-1 subtle-grid">
          <HeroSection
            profile={portfolio.profile}
            education={portfolio.education}
            projectCount={portfolio.projects.length}
            isEditMode={isEditMode}
            onToggleEditMode={() => setIsEditMode((prev) => !prev)}
            onUpdateProfile={(profile) => setPortfolio((prev) => ({ ...prev, profile }))}
            onDownloadResume={() => triggerResumeDownload(portfolio)}
          />

          <AboutSection
            about={portfolio.about}
            isEditMode={isEditMode}
            onUpdateAbout={(about) => setPortfolio((prev) => ({ ...prev, about }))}
          />

          <EducationSection
            education={portfolio.education}
            isEditMode={isEditMode}
            onUpdateEducation={(education) => setPortfolio((prev) => ({ ...prev, education }))}
          />

          <SkillsSection
            skills={portfolio.skills}
            isEditMode={isEditMode}
            onUpdateSkills={(skills) => setPortfolio((prev) => ({ ...prev, skills }))}
          />

          <ProjectsSection
            projects={portfolio.projects}
            isEditMode={isEditMode}
            onUpdateProjects={(projects) => setPortfolio((prev) => ({ ...prev, projects }))}
          />

          <ResumeSection
            data={portfolio}
            isEditMode={isEditMode}
            onDownloadResume={() => triggerResumeDownload(portfolio)}
            onUpdateResume={(resume) => setPortfolio((prev) => ({ ...prev, resume }))}
          />

          <ContactSection
            contact={portfolio.contact}
            ownerName={portfolio.profile.fullName}
            isEditMode={isEditMode}
            onUpdateContact={(contact) => setPortfolio((prev) => ({ ...prev, contact }))}
          />
        </main>

        <Footer
          ownerName={portfolio.profile.fullName}
          contact={portfolio.contact}
          onResetDefaults={handleResetDefaults}
        />
      </div>
    </MotionConfig>
  );
}
