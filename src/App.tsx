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

function getSectionAnchorElement(sectionId: string): HTMLElement | null {
  switch (sectionId) {
    case 'why-origami':
      return document.getElementById('why-origami-heading');
    case 'capabilities':
      return document.getElementById('capabilities-heading');
    case 'portfolio':
      return document.getElementById('selected-portfolio-heading');
    case 'contact':
      return document.querySelector('#contact .footer-bg');
    default:
      return document.getElementById(sectionId);
  }
}

export default function App() {
  const [navVisible, setNavVisible] = useState(false);
  const [activeSection, setActiveSection] = useState<NavSection>('home');
  const [highlightedCapability, setHighlightedCapability] = useState<
    number | null
  >(null);

  useEffect(() => {
    const updateScrollState = () => {
      const y = window.scrollY;
      const scale = Math.min(1, window.innerWidth / 1440);
      setNavVisible(y >= 180 * scale);

      const portfolioEl = getSectionAnchorElement('portfolio');
      const capabilitiesEl = getSectionAnchorElement('capabilities');
      const whyEl = getSectionAnchorElement('why-origami');

      const offset = 220 * scale;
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

      const target = getSectionAnchorElement(sectionId);
      if (target) {
        const scale = Math.min(1, window.innerWidth / 1440);
        const navHeight = window.innerWidth < 768 ? 64 : 97 * scale;
        const padding = sectionId === 'contact' ? 0 : 28 * scale;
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
          <div className="sheet-canvas">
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
        </div>
      </main>
    </div>
  );
}
