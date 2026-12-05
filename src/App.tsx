import { useCallback, useEffect, useState } from 'react';
import CapabilitiesSection from './components/CapabilitiesSection';
import FooterSection from './components/FooterSection';
import HeroSection from './components/HeroSection';
import MascotArtwork from './components/MascotArtwork';
import Navbar, { type NavSection } from './components/Navbar';
import SelectedPortfolioSection from './components/SelectedPortfolioSection';
import TrustedBrandsSection from './components/TrustedBrandsSection';
import WhatWeDoSection from './components/WhatWeDoSection';
import WhyOrigamiSection from './components/WhyOrigamiSection';
import './styles/home.css';

export default function App() {
  const [navVisible, setNavVisible] = useState(false);
  const [activeSection, setActiveSection] = useState<NavSection>('home');
  const [highlightedCapability, setHighlightedCapability] = useState<
    number | null
  >(null);

  useEffect(() => {
    const updateScrollState = () => {
      const y = window.scrollY;
      setNavVisible(y >= 160);

      const portfolioEl = document.getElementById('portfolio');
      const capabilitiesEl = document.getElementById('capabilities');
      const whyEl = document.getElementById('why-origami');

      const offset = 220;
      if (portfolioEl && portfolioEl.getBoundingClientRect().top <= offset) {
        setActiveSection('portfolio');
      } else if (
        capabilitiesEl &&
        capabilitiesEl.getBoundingClientRect().top <= offset
      ) {
        setActiveSection('services');
      } else if (whyEl && whyEl.getBoundingClientRect().top <= offset) {
        setActiveSection('about');
      } else {
        setActiveSection('home');
      }
    };

    updateScrollState();
    window.addEventListener('scroll', updateScrollState, { passive: true });
    window.addEventListener('resize', updateScrollState, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateScrollState);
      window.removeEventListener('resize', updateScrollState);
    };
  }, []);

  const handleNavigate = useCallback(
    (sectionId: string, capabilityIndex?: number) => {
      if (sectionId === 'home') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      const target = document.getElementById(sectionId);
      if (target) {
        const navEl = document.querySelector<HTMLElement>('.navbar-wrapper');
        const navHeight = navEl ? navEl.offsetHeight : 97;
        const padding = sectionId === 'contact' ? 0 : 20;
        const y =
          target.getBoundingClientRect().top +
          window.scrollY -
          navHeight -
          padding;
        window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
      }

      if (typeof capabilityIndex === 'number') {
        setHighlightedCapability(capabilityIndex);
      }
    },
    [],
  );

  return (
    <div className="origami-page">
      <Navbar
        visible={navVisible}
        activeSection={activeSection}
        onNavigate={handleNavigate}
      />

      <main>
        <HeroSection
          onContactClick={() => handleNavigate('contact')}
          onExploreWorksClick={() => handleNavigate('portfolio')}
        />

        <div className="sheet-outer">
          <WhyOrigamiSection />
          <WhatWeDoSection />
          <CapabilitiesSection
            highlightedIndex={highlightedCapability}
            onSelectCapability={setHighlightedCapability}
          />
          <TrustedBrandsSection />
          <SelectedPortfolioSection />
          <MascotArtwork />
          <FooterSection onNavigate={handleNavigate} />
        </div>
      </main>
    </div>
  );
}
