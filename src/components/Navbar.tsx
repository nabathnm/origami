import { useEffect, useRef, useState } from 'react';
import {
  imgLogoPutih1,
  imgPesawatOnly2,
  imgPolygon1,
  imgPolygon2,
  imgPolygon3,
} from '../assets/figma';

export type NavSection = 'home' | 'about' | 'services' | 'portfolio';

type NavbarProps = {
  visible: boolean;
  activeSection: NavSection;
  onNavigate: (sectionId: string, capabilityIndex?: number) => void;
};

const SERVICE_LINKS = [
  'Event Management',
  'Venue Aragement',
  'Talent & Support',
  'Technical Production',
  'Content Documentation',
  'Visual Concept & Decoration',
  'Event Consultant',
];

export default function Navbar({
  visible,
  activeSection,
  onNavigate,
}: NavbarProps) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const arrowIcon = dropdownOpen
    ? imgPolygon3
    : activeSection === 'services'
      ? imgPolygon2
      : imgPolygon1;

  const handleLinkClick = (sectionId: string) => {
    setDropdownOpen(false);
    onNavigate(sectionId);
  };

  return (
    <header
      ref={navRef}
      className={`navbar-wrapper ${visible ? 'is-visible' : 'is-hidden'}`}
      aria-hidden={!visible}
    >
      <div className="navbar-inner">
        <button
          type="button"
          className="navbar-logo-btn"
          aria-label="Origami Production Home"
          onClick={() => handleLinkClick('home')}
        >
          <img
            src={imgLogoPutih1}
            alt="Origami Production"
            className="navbar-logo-base"
          />
          <img
            src={imgPesawatOnly2}
            alt=""
            className="navbar-logo-plane"
          />
        </button>

        <button
          type="button"
          className={`navbar-link navbar-link-home ${activeSection === 'home' ? 'is-active' : ''}`}
          onClick={() => handleLinkClick('home')}
        >
          HOME
        </button>

        <button
          type="button"
          className={`navbar-link navbar-link-about ${activeSection === 'about' ? 'is-active' : ''}`}
          onClick={() => handleLinkClick('why-origami')}
        >
          ABOUT US
        </button>

        <button
          type="button"
          className={`navbar-service-trigger ${
            dropdownOpen || activeSection === 'services' ? 'is-active' : ''
          }`}
          aria-expanded={dropdownOpen}
          onClick={() => setDropdownOpen((prev) => !prev)}
        >
          <span className="navbar-service-label">OUR SERVICE</span>
          <span className="navbar-service-arrow">
            <span
              className={`navbar-service-arrow-inner ${dropdownOpen ? 'is-open' : ''}`}
            >
              <img src={arrowIcon} alt="" />
            </span>
          </span>
        </button>

        <button
          type="button"
          className={`navbar-link navbar-link-portfolio ${activeSection === 'portfolio' ? 'is-active' : ''}`}
          onClick={() => handleLinkClick('portfolio')}
        >
          PORTOFOLIO
        </button>

        {dropdownOpen && (
          <div className="navbar-dropdown" role="menu" aria-label="Our Services">
            {SERVICE_LINKS.map((label, idx) => (
              <button
                key={label}
                type="button"
                role="menuitem"
                className="navbar-dropdown-item"
                onClick={() => {
                  setDropdownOpen(false);
                  onNavigate('capabilities', idx);
                }}
              >
                {label}
              </button>
            ))}
          </div>
        )}
      </div>
    </header>
  );
}
