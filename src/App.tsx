import { AppProvider, useApp } from './context/AppContext';
import { useScrollSpy } from './hooks/useScrollSpy';
import { useScrollReveal } from './hooks/useScrollReveal';
import { Preloader } from './components/Preloader';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { About } from './components/About';
import { Experience } from './components/Experience';
import { CaseStudies } from './components/CaseStudies';
import { SkillsAndProjects } from './components/SkillsAndProjects';
import { Awards } from './components/Awards';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { Lightbox } from './components/Lightbox';
import { BackToTop } from './components/BackToTop';
import { Toast } from './components/Toast';
import { CommandPalette } from './components/CommandPalette';
import { CvModal } from './components/CvModal';
import { ErrorBoundary } from './components/ErrorBoundary';

function PortfolioShell() {
  const { appReady, lang } = useApp();
  const { scrolled, progress, showBackToTop, activeSection } = useScrollSpy();

  useScrollReveal(appReady, lang);

  return (
    <>
      <a href="#main" className="skip-link">
        {lang === 'id' ? 'Lewati ke konten' : 'Skip to content'}
      </a>

      <Preloader />
      <CustomCursor />

      <Navbar scrolled={scrolled} progress={progress} activeSection={activeSection} />

      <main id="main">
        <About />
        <Experience />
        <CaseStudies />
        <SkillsAndProjects />
        <Awards />
        <Contact />
      </main>

      <Footer />

      <Lightbox />
      <BackToTop visible={showBackToTop} />
      <Toast />
      <CommandPalette />
      <CvModal />
    </>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <AppProvider>
        <PortfolioShell />
      </AppProvider>
    </ErrorBoundary>
  );
}
