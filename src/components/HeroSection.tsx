import { imgImage2 } from '../assets/figma';

type HeroSectionProps = {
  onContactClick: () => void;
  onExploreWorksClick: () => void;
};

export default function HeroSection({
  onContactClick,
  onExploreWorksClick,
}: HeroSectionProps) {
  return (
    <section
      id="home"
      className="hero-sticky-outer"
      aria-label="Origami Production Hero"
    >
      <div className="hero-bg-wrap">
        <img
          src={imgImage2}
          alt="Origami Production event atmosphere"
          className="hero-bg-img"
        />
      </div>

      <div className="hero-inner">
        <div className="hero-content-stack">
          <h1 className="hero-title">
            <span>Siap Menjadi Partner </span>
            <span className="hero-title-highlight">Event </span>
            <span>anda </span>
          </h1>

          <p className="hero-description">
            Origami Production membantu mewujudkan berbagai kebutuhan acara, mulai
            dari pengembangan konsep, produksi, exhibition, hingga show management.
            Berbasis di Surabaya dengan jangkauan di seluruh Indonesia, kami
            menggabungkan kreativitas, kolaborasi, dan eksekusi profesional untuk
            menciptakan event yang terencana dan berkesan.
          </p>

          <div className="hero-actions">
            <button
              type="button"
              className="hero-cta-contact"
              onClick={onContactClick}
            >
              <span>Contact us</span>
            </button>

            <button
              type="button"
              className="hero-cta-works"
              onClick={onExploreWorksClick}
            >
              <span>explore our works</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
