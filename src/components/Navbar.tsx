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
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
        setMobileMenuOpen(false);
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

  const handleLinkClick = (sectionId: string, capabilityIndex?: number) => {
    setDropdownOpen(false);
    setMobileMenuOpen(false);
    onNavigate(sectionId, capabilityIndex);
  };

  return (
    <div ref={navRef}>
      <header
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

          <nav className="navbar-links" aria-label="Main Navigation">
            <button
              type="button"
              className={`navbar-link ${activeSection === 'home' ? 'is-active' : ''}`}
              onClick={() => handleLinkClick('home')}
            >
              HOME
            </button>

            <button
              type="button"
              className={`navbar-link ${activeSection === 'about' ? 'is-active' : ''}`}
              onClick={() => handleLinkClick('why-origami')}
            >
              ABOUT US
            </button>

            <div className="navbar-service-wrap">
              <button
                type="button"
                className={`navbar-service-trigger ${
                  dropdownOpen || activeSection === 'services' ? 'is-active' : ''
                }`}
                aria-expanded={dropdownOpen}
                onClick={() => setDropdownOpen((prev) => !prev)}
              >
                <span>OUR SERVICE</span>
                <span className="navbar-service-arrow">
                  <span
                    className={`navbar-service-arrow-inner ${dropdownOpen ? 'is-open' : ''}`}
                  >
                    <img src={arrowIcon} alt="" />
                  </span>
                </span>
              </button>

              {dropdownOpen && (
                <div className="navbar-dropdown" role="menu" aria-label="Our Services">
                  {SERVICE_LINKS.map((label, idx) => (
                    <button
                      key={label}
                      type="button"
                      role="menuitem"
                      className="navbar-dropdown-item"
                      onClick={() => handleLinkClick('capabilities', idx)}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button
              type="button"
              className={`navbar-link ${activeSection === 'portfolio' ? 'is-active' : ''}`}
              onClick={() => handleLinkClick('portfolio')}
            >
              PORTOFOLIO
            </button>
          </nav>

          <button
            type="button"
            className={`navbar-mobile-toggle ${mobileMenuOpen ? 'is-open' : ''}`}
            aria-label={mobileMenuOpen ? 'Tutup menu' : 'Buka menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </header>

      {visible && mobileMenuOpen && (
        <div className="navbar-mobile-drawer" role="dialog" aria-label="Mobile Navigation">
          <button
            type="button"
            className={`navbar-mobile-item ${activeSection === 'home' ? 'is-active' : ''}`}
            onClick={() => handleLinkClick('home')}
          >
            HOME
          </button>
          <button
            type="button"
            className={`navbar-mobile-item ${activeSection === 'about' ? 'is-active' : ''}`}
            onClick={() => handleLinkClick('why-origami')}
          >
            ABOUT US
          </button>
          <button
            type="button"
            className={`navbar-mobile-item ${activeSection === 'services' ? 'is-active' : ''}`}
            aria-expanded={mobileServicesOpen}
            onClick={() => setMobileServicesOpen((prev) => !prev)}
          >
            <span>OUR SERVICE</span>
            <span>{mobileServicesOpen ? '−' : '+'}</span>
          </button>
          {mobileServicesOpen && (
            <div className="navbar-mobile-sublist">
              {SERVICE_LINKS.map((label, idx) => (
                <button
                  key={label}
                  type="button"
                  className="navbar-mobile-subitem"
                  onClick={() => handleLinkClick('capabilities', idx)}
                >
                  {label}
                </button>
              ))}
            </div>
          )}
          <button
            type="button"
            className={`navbar-mobile-item ${activeSection === 'portfolio' ? 'is-active' : ''}`}
            onClick={() => handleLinkClick('portfolio')}
          >
            PORTOFOLIO
          </button>
        </div>
      )}
    </div>
  );
}
