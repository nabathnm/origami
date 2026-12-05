import {
  imgGroup16,
  imgGroup17,
  imgImage25,
  imgLocationOutline,
  imgRectangle29,
  imgRectangle30,
} from '../assets/figma';

type FooterSectionProps = {
  onNavigate: (sectionId: string) => void;
};

export default function FooterSection({ onNavigate }: FooterSectionProps) {
  return (
    <footer id="contact" aria-label="Origami Production Footer">
      <div className="footer-bg" aria-hidden="true">
        <img src={imgRectangle30} alt="" />
      </div>

      <div className="footer-content">
        <div className="footer-logo">
          <img src={imgRectangle29} alt="Origami Production Logo" />
        </div>

        {/* Column 1: Connect With Us */}
        <h3 className="footer-col-heading footer-connect-heading">
          Connect With us
        </h3>

        <div className="footer-icon-phone" aria-hidden="true">
          <div className="footer-icon-phone-inner">
            <img src={imgGroup16} alt="" className="mascot-layer-img" />
          </div>
        </div>
        <div className="footer-phone-text">
          <p>081234567890</p>
          <p>081234567890</p>
        </div>

        <div className="footer-icon-mail" aria-hidden="true">
          <div className="footer-icon-mail-inner">
            <img src={imgGroup17} alt="" className="mascot-layer-img" />
          </div>
        </div>
        <a
          href="mailto:origamigamings@co.id"
          className="footer-email-link"
        >
          origamigamings@co.id
        </a>

        <div className="footer-icon-location" aria-hidden="true">
          <div className="footer-icon-location-inner">
            <img src={imgLocationOutline} alt="" className="mascot-layer-img" />
          </div>
        </div>
        <div className="footer-address-text">
          <p>Origami Production</p>
          <p>
            Jl. Ngagel Dadi I No.46, Ngagelrejo, Kec. Wonokromo, Surabaya, Jawa
            Timur 60245
          </p>
        </div>

        {/* Column 2: Overview */}
        <h3 className="footer-col-heading footer-overview-heading">Overview</h3>
        <button
          type="button"
          className="footer-overview-link"
          style={{ top: 3797, width: 72, height: 25 }}
          onClick={() => onNavigate('home')}
        >
          HOME
        </button>
        <button
          type="button"
          className="footer-overview-link"
          style={{ top: 3861, width: 110, height: 25 }}
          onClick={() => onNavigate('why-origami')}
        >
          ABOUT US
        </button>
        <button
          type="button"
          className="footer-overview-link"
          style={{ top: 3925, width: 183, height: 25 }}
          onClick={() => onNavigate('capabilities')}
        >
          OUR SERVICES
        </button>
        <button
          type="button"
          className="footer-overview-link"
          style={{ top: 3989, width: 169, height: 25 }}
          onClick={() => onNavigate('portfolio')}
        >
          PORTOFOLIO
        </button>

        {/* Column 3: Follow Our Social Media */}
        <h3 className="footer-col-heading footer-social-heading">
          follow Our Social Media
        </h3>
        <div className="footer-social-strip">
          <img src={imgImage25} alt="Social media icons" />
        </div>

        {/* Bottom Tagline */}
        <p className="footer-tagline-item" style={{ left: 157 }}>
          DREAM
        </p>
        <p className="footer-tagline-item" style={{ left: 649 }}>
          CREATE
        </p>
        <p className="footer-tagline-item" style={{ left: 1141 }}>
          EXECUTE
        </p>

        {/* Copyright */}
        <p className="footer-copyright">
          origami Production | © 2026 CV Satria Komunika Pratama
        </p>
      </div>
    </footer>
  );
}
