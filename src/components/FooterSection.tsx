import {
  imgGroup16,
  imgGroup17,
  imgLocationOutline,
  imgRectangle29,
} from '../assets/figma';
import {
  FacebookIcon,
  InstagramIcon,
  ThreadsIcon,
  TiktokIcon,
  YoutubeIcon,
} from './SocialIcons';

const SOCIAL_ITEMS = [
  { name: 'Instagram', Icon: InstagramIcon },
  { name: 'YouTube', Icon: YoutubeIcon },
  { name: 'Facebook', Icon: FacebookIcon },
  { name: 'Threads', Icon: ThreadsIcon },
  { name: 'TikTok', Icon: TiktokIcon },
];

type FooterSectionProps = {
  onNavigate: (sectionId: string) => void;
};

export default function FooterSection({ onNavigate }: FooterSectionProps) {
  return (
    <footer id="contact" className="footer-section" aria-label="Origami Production Footer">
      <div className="section-container">
        <div className="footer-grid">
          <div className="footer-logo">
            <img src={imgRectangle29} alt="Origami Production Logo" />
          </div>

          {/* Column 1: Connect With Us */}
          <div>
            <h3 className="footer-col-heading">Connect With us</h3>

            <div className="footer-contact-list">
              <div className="footer-contact-row">
                <div className="footer-icon-box" aria-hidden="true">
                  <div
                    style={{
                      position: 'absolute',
                      top: 0,
                      bottom: 0,
                      left: '11.66%',
                      right: '11.66%',
                    }}
                  >
                    <img src={imgGroup16} alt="" className="mascot-layer-img" />
                  </div>
                </div>
                <div className="footer-contact-text">
                  <p>081234567890</p>
                  <p>081234567890</p>
                </div>
              </div>

              <div className="footer-contact-row">
                <div className="footer-icon-box" aria-hidden="true">
                  <div
                    style={{
                      position: 'absolute',
                      left: 0,
                      right: 0,
                      top: '13.44%',
                      bottom: '13.44%',
                    }}
                  >
                    <img src={imgGroup17} alt="" className="mascot-layer-img" />
                  </div>
                </div>
                <a
                  href="mailto:origamigamings@co.id"
                  className="footer-email-link"
                >
                  origamigamings@co.id
                </a>
              </div>

              <div className="footer-contact-row">
                <div className="footer-icon-box" aria-hidden="true">
                  <div
                    style={{
                      position: 'absolute',
                      top: '8.33%',
                      bottom: '4.17%',
                      left: '20.83%',
                      right: '20.83%',
                    }}
                  >
                    <img
                      src={imgLocationOutline}
                      alt=""
                      className="mascot-layer-img"
                    />
                  </div>
                </div>
                <div className="footer-contact-text">
                  <p>Origami Production</p>
                  <p>
                    Jl. Ngagel Dadi I No.46, Ngagelrejo, Kec. Wonokromo,
                    Surabaya, Jawa Timur 60245
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Column 3: Follow Our Social Media */}
          <div>
            <h3 className="footer-col-heading">follow Our Social Media</h3>
            <div className="footer-social-list" aria-label="Social media">
              {SOCIAL_ITEMS.map(({ name, Icon }) => (
                <button
                  key={name}
                  type="button"
                  className="footer-social-btn"
                  aria-label={`${name} Origami Production`}
                  title={name}
                >
                  <Icon className="footer-social-icon" strokeWidth={1.85} />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Tagline */}
        <div className="footer-tagline-row">
          <p className="footer-tagline-item">DREAM</p>
          <p className="footer-tagline-item">CREATE</p>
          <p className="footer-tagline-item">EXECUTE</p>
        </div>

        {/* Copyright */}
        <p className="footer-copyright">
          origami Production | © 2026 CV Satria Komunika Pratama
        </p>
      </div>
    </footer>
  );
}
