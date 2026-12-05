export default function SelectedPortfolioSection() {
  return (
    <section
      id="portfolio"
      className="section-container portfolio-section"
      aria-labelledby="selected-portfolio-heading"
    >
      <div className="portfolio-layout">
        <h2 id="selected-portfolio-heading" className="section-heading">
          Selected portofolio
        </h2>

        <div
          className="portfolio-showcase-box"
          aria-label="Selected portfolio showcase"
        />
      </div>
    </section>
  );
}
