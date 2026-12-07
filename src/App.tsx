import { useCallback, useEffect, useState } from 'react';
import { InquiryServiceOption, StudioProject } from './data/studioData';
import { shouldUseLightweight3D } from './utils/studioLogic';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ServicesSection } from './components/ServicesSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ProjectDetailModal } from './components/ProjectDetailModal';
import { StudioInquirySection } from './components/StudioInquirySection';
import { AboutFounderSection } from './components/AboutFounderSection';
import { Footer } from './components/Footer';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<StudioProject | null>(null);
  const [inquiryService, setInquiryService] =
    useState<InquiryServiceOption>('AI Agent Development');
  const [inquiryNote, setInquiryNote] = useState('');

  const [webglSupported, setWebglSupported] = useState(true);
  const [contextLost, setContextLost] = useState(false);
  const [manualLightweight, setManualLightweight] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const updateViewport = () => {
      setIsMobile(window.innerWidth < 768);
    };
    updateViewport();
    window.addEventListener('resize', updateViewport, { passive: true });

    const motionQuery = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    if (motionQuery) {
      setPrefersReducedMotion(motionQuery.matches);
      const onChange = (e: MediaQueryListEvent) =>
        setPrefersReducedMotion(e.matches);
      motionQuery.addEventListener('change', onChange);
      return () => {
        window.removeEventListener('resize', updateViewport);
        motionQuery.removeEventListener('change', onChange);
      };
    }

    return () => window.removeEventListener('resize', updateViewport);
  }, []);

  const lightweight3D = shouldUseLightweight3D({
    webglSupported,
    prefersReducedMotion,
    manualLightweight,
    contextLost,
  });

  const scrollToSection = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    }
  }, [prefersReducedMotion]);

  const handleSelectService = useCallback(
    (service: InquiryServiceOption) => {
      setInquiryService(service);
      setInquiryNote('');
      scrollToSection('studio');
    },
    [scrollToSection],
  );

  const handleInquireSimilar = useCallback(
    (service: InquiryServiceOption, projectTitle: string) => {
      setSelectedProject(null);
      setInquiryService(service);
      setInquiryNote(
        `Interested in a solution similar to "${projectTitle}". Here is what I need:`,
      );
      scrollToSection('studio');
    },
    [scrollToSection],
  );

  return (
    <div className="min-h-screen bg-[#050711] text-slate-100">
      <Header onStartProject={() => scrollToSection('studio')} />

      <main>
        <HeroSection
          lightweight3D={lightweight3D}
          webglSupported={webglSupported}
          onToggle3DMode={() => setManualLightweight((prev) => !prev)}
          onWebGLContextLost={() => setContextLost(true)}
          onWebGLCapabilityChecked={(supported) => setWebglSupported(supported)}
          isMobile={isMobile}
          onExploreWork={() => scrollToSection('projects')}
          onStartProject={() => scrollToSection('studio')}
        />

        <ServicesSection onSelectService={handleSelectService} />

        <ProjectsSection onSelectProject={(project) => setSelectedProject(project)} />

        <StudioInquirySection
          preselectedService={inquiryService}
          preselectedNote={inquiryNote}
        />

        <AboutFounderSection />
      </main>

      <Footer />

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onInquireSimilar={handleInquireSimilar}
      />
    </div>
  );
}
